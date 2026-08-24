import { randomBytes } from "crypto"
import { createHash } from "crypto"
import { FastifyPluginAsyncZod } from "fastify-type-provider-zod"
import z from "zod"
import { createTokenResponseSchema, createTokenSchema, tokenResponseSchema } from "shared"
import { requireAdmin } from "../plugins/auth"
import { prisma } from "../lib/prisma"
import { registrarOperacao } from "../service/operacao-service"

export const tokensController: FastifyPluginAsyncZod = async (app) => {

  app.get('/tokens', {
    preHandler: [requireAdmin],
    schema: { response: { 200: z.array(tokenResponseSchema) } }
  }, async (_request, reply) => {
    const tokens = await prisma.apiToken.findMany({ orderBy: { id: 'asc' } })
    reply.send(tokens.map(({ tokenHash, ...t }) => ({ ...t, role: t.role as any })))
  })

  app.post('/tokens', {
    preHandler: [requireAdmin],
    schema: {
      body: createTokenSchema,
      response: { 201: createTokenResponseSchema, 409: z.object({ message: z.string() }) }
    }
  }, async (request, reply) => {
    const { apelido, role } = request.body
    const token = randomBytes(32).toString("base64url")
    const tokenHash = createHash("sha256").update(token).digest("hex")

    let criado
    try {
      criado = await prisma.$transaction(async (tx) => {
        const created = await tx.apiToken.create({
          data: { apelido, role, tokenHash, criadoPorId: request.auth!.id },
        })
        await registrarOperacao(request.auth!, "TOKEN_GERADO", { tokenId: created.id, apelido, role }, tx)
        return created
      })
    } catch (e: any) {
      if (e?.code === "P2002") return reply.code(409).send({ message: "Apelido já existe." })
      throw e
    }

    reply.code(201).send({ ...criado, token, role: criado.role as any })
  })

  app.delete('/tokens/:id', {
    preHandler: [requireAdmin],
    schema: {
      params: z.object({ id: z.coerce.number().int().positive() }),
      response: { 204: z.void(), 404: z.object({ message: z.string() }), 409: z.object({ message: z.string() }), 403: z.object({ message: z.string() }) }
    }
  }, async (request, reply) => {
    const id = request.params.id

    const alvo = await prisma.apiToken.findUnique({ where: { id } })
    if (!alvo) return reply.code(404).send({ message: "Token não encontrado." })
    if (!alvo.ativo) return reply.code(409).send({ message: "Token já revogado." })

    const meuTokenHash = createHash("sha256").update(request.headers.authorization!.slice(7)).digest("hex")
    if (alvo.tokenHash === meuTokenHash) {
      return reply.code(409).send({ message: "Não é possível revogar o próprio token em uso." })
    }

    if (alvo.role === "ADMIN") {
      const adminSistema = alvo.criadoPorId === null
      const crieiEle = alvo.criadoPorId === request.auth!.id
      if (adminSistema || !crieiEle) {
        return reply.code(403).send({
          message: adminSistema
            ? "O administrador do sistema não pode ser revogado."
            : "Você só pode revogar administradores que você criou.",
        })
      }
    }

    await prisma.$transaction(async (tx) => {
      await tx.apiToken.update({ where: { id }, data: { ativo: false, revogadoEm: new Date() } })
      await registrarOperacao(request.auth!, "TOKEN_REVOGADO", { tokenId: id, apelido: alvo.apelido }, tx)
    })

    reply.code(204).send()
  })
}
