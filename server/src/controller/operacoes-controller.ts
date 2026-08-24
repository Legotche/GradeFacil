import { FastifyPluginAsyncZod } from "fastify-type-provider-zod"
import z from "zod"
import { operacaoQuerySchema, operacaoResponseSchema } from "shared"
import { requireAdmin } from "../plugins/auth"
import { prisma } from "../lib/prisma"

export const operacoesController: FastifyPluginAsyncZod = async (app) => {

  app.get('/operacoes', {
    preHandler: [requireAdmin],
    schema: {
      querystring: operacaoQuerySchema,
      response: { 200: z.object({ result: z.array(operacaoResponseSchema), page: z.number(), pageSize: z.number(), count: z.number() }) }
    }
  }, async (request, reply) => {
    const { acao, q, page, pageSize } = request.query
    const termo = q?.trim() || null
    const offset = page * pageSize

    const [operacoes, countResult] = await prisma.$transaction([
      prisma.$queryRaw<Array<{ id: number, acao: string, detalhe: unknown, autorApelido: string, criadoEm: Date }>>`
        SELECT o."id", o."acao", o."detalhe", a."apelido" AS "autorApelido", o."criadoEm"
        FROM "Operacao" o
        JOIN "ApiToken" a ON a."id" = o."autorId"
        WHERE (${acao ?? null}::text IS NULL OR o."acao" = ${acao ?? null}::text)
          AND (${termo}::text IS NULL OR (
            o."acao" ILIKE ${'%' + termo + '%'}
            OR a."apelido" ILIKE ${'%' + termo + '%'}
            OR o."detalhe"::text ILIKE ${'%' + termo + '%'}
          ))
        ORDER BY o."criadoEm" DESC
        LIMIT ${pageSize} OFFSET ${offset}
      `,
      prisma.$queryRaw<Array<{ count: bigint }>>`
        SELECT COUNT(*) AS count
        FROM "Operacao" o
        JOIN "ApiToken" a ON a."id" = o."autorId"
        WHERE (${acao ?? null}::text IS NULL OR o."acao" = ${acao ?? null}::text)
          AND (${termo}::text IS NULL OR (
            o."acao" ILIKE ${'%' + termo + '%'}
            OR a."apelido" ILIKE ${'%' + termo + '%'}
            OR o."detalhe"::text ILIKE ${'%' + termo + '%'}
          ))
      `,
    ])

    reply.send({
      result: operacoes.map(({ id, acao, detalhe, autorApelido, criadoEm }) => ({
        id, acao: acao as any, detalhe, autorApelido, criadoEm,
      })),
      page, pageSize,
      count: Number(countResult[0]?.count ?? 0),
    })
  })
}
