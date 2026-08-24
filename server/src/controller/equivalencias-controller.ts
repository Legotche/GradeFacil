import { FastifyPluginAsyncZod } from "fastify-type-provider-zod"
import z from "zod"
import { createEquivalenciaSchema, deleteEquivalenciaParamsSchema, equivalenciaResponseSchema } from "shared"
import { requireAuth } from "../plugins/auth"
import { prisma } from "../lib/prisma"
import { registrarOperacao } from "../service/operacao-service"

const equivalenciaSelect = {
  materiaBaseId: true,
  materiaEquivalenteId: true,
  materiaBase: { select: { id: true, nome: true, codigo: true, cursoCodigo: true } },
  materiaEquivalente: { select: { id: true, nome: true, codigo: true, cursoCodigo: true } },
}

export const equivalenciasController: FastifyPluginAsyncZod = async (app) => {

  app.get('/materias', {
    preHandler: [requireAuth],
    schema: {
      querystring: z.object({
        nome: z.string().optional(),
        campus: z.string().optional(),
        estrutura: z.string().optional(),
        cursoCodigo: z.string().optional(),
      }),
      response: { 200: z.array(z.object({ id: z.number(), nome: z.string(), codigo: z.string(), cursoCodigo: z.string() })) }
    }
  }, async (request, reply) => {
    const { nome, campus, estrutura, cursoCodigo } = request.query
    const materias = await prisma.materia.findMany({
      where: {
        nome: nome ? { contains: nome } : undefined,
        estrutura: estrutura ? { contains: estrutura } : undefined,
        cursoCodigo: cursoCodigo || undefined,
        curso: campus && campus !== "AMBOS" ? { campus: { contains: campus } } : undefined,
      },
      select: { id: true, nome: true, codigo: true, cursoCodigo: true },
      orderBy: { nome: 'asc' },
      take: 200,
    })
    reply.send(materias)
  })

  app.get('/equivalencias', {
    preHandler: [requireAuth],
    schema: {
      querystring: z.object({
        q: z.string().optional(),
        page: z.coerce.number().int().min(0).default(0),
        pageSize: z.coerce.number().int().min(1).max(100).default(10),
      }),
      response: {
        200: z.object({
          result: z.array(equivalenciaResponseSchema),
          page: z.number(),
          pageSize: z.number(),
          count: z.number(),
        })
      }
    }
  }, async (request, reply) => {
    const { q, page, pageSize } = request.query

    const termo = q?.trim()
    const buscaMateria = termo ? {
      OR: [
        { nome: { contains: termo, mode: 'insensitive' as const } },
        { codigo: { contains: termo } },
        { cursoCodigo: { contains: termo } },
      ]
    } : undefined

    const where = buscaMateria ? {
      OR: [
        { materiaBase: buscaMateria },
        { materiaEquivalente: buscaMateria },
      ]
    } : undefined

    const [equivalentes, count] = await prisma.$transaction([
      prisma.equivalente.findMany({
        where,
        select: equivalenciaSelect,
        orderBy: [{ materiaBaseId: 'asc' }, { materiaEquivalenteId: 'asc' }],
        skip: page * pageSize,
        take: pageSize,
      }),
      prisma.equivalente.count({ where }),
    ])

    reply.send({ result: equivalentes, page, pageSize, count })
  })

  app.post('/equivalencias', {
    preHandler: [requireAuth],
    schema: { body: createEquivalenciaSchema, response: { 201: equivalenciaResponseSchema, 404: z.object({ message: z.string() }), 409: z.object({ message: z.string() }) } }
  }, async (request, reply) => {
    const { materiaBaseId, materiaEquivalenteId } = request.body

    const [base, equivalente] = await Promise.all([
      prisma.materia.findUnique({ where: { id: materiaBaseId } }),
      prisma.materia.findUnique({ where: { id: materiaEquivalenteId } }),
    ])
    if (!base || !equivalente) return reply.code(404).send({ message: "Matéria não encontrada." })

    let criada
    try {
      criada = await prisma.$transaction(async (tx) => {
        const created = await tx.equivalente.create({
          data: { materiaBaseId, materiaEquivalenteId },
          select: equivalenciaSelect,
        })
        await registrarOperacao(request.auth!, "EQUIVALENCIA_CRIADA", { materiaBaseId, materiaEquivalenteId }, tx)
        return created
      })
    } catch (e: any) {
      if (e?.code === "P2002") return reply.code(409).send({ message: "Equivalência já existe nesta direção." })
      throw e
    }

    reply.code(201).send(criada)
  })

  app.delete('/equivalencias/:materiaBaseId/:materiaEquivalenteId', {
    preHandler: [requireAuth],
    schema: { params: deleteEquivalenciaParamsSchema }
  }, async (request, reply) => {
    const { materiaBaseId, materiaEquivalenteId } = request.params

    const existente = await prisma.equivalente.findUnique({
      where: { materiaBaseId_materiaEquivalenteId: { materiaBaseId, materiaEquivalenteId } },
    })
    if (!existente) return reply.code(404).send({ message: "Equivalência não encontrada." })

    await prisma.$transaction(async (tx) => {
      await tx.equivalente.delete({
        where: { materiaBaseId_materiaEquivalenteId: { materiaBaseId, materiaEquivalenteId } },
      })
      await registrarOperacao(request.auth!, "EQUIVALENCIA_REMOVIDA", { materiaBaseId, materiaEquivalenteId }, tx)
    })

    reply.code(204).send()
  })
}

