import { createHash } from "crypto"
import { FastifyInstance, FastifyRequest } from "fastify"
import { prisma } from "../lib/prisma"

export type Auth = {
  id: number
  apelido: string
  role: "ADMIN" | "MODERATOR"
}

declare module "fastify" {
  interface FastifyRequest {
    auth?: Auth | null
  }
}

export async function authenticate(request: FastifyRequest): Promise<Auth | null> {
  const header = request.headers.authorization
  if (!header?.startsWith("Bearer ")) return null
  const tokenHash = createHash("sha256").update(header.slice(7)).digest("hex")
  const apiToken = await prisma.apiToken.findUnique({ where: { tokenHash } })
  if (!apiToken || !apiToken.ativo) return null
  return { id: apiToken.id, apelido: apiToken.apelido, role: apiToken.role as Auth["role"] }
}

export function registerAuth(app: FastifyInstance) {
  app.addHook("onRequest", async (request) => {
    request.auth = await authenticate(request)
  })
}

export function requireAuth(request: FastifyRequest, reply: any, done: () => void) {
  if (!request.auth) return reply.code(401).send({ message: "Token ausente ou inválido." })
  done()
}

export function requireAdmin(request: FastifyRequest, reply: any, done: () => void) {
  if (!request.auth) return reply.code(401).send({ message: "Token ausente ou inválido." })
  if (request.auth.role !== "ADMIN") return reply.code(403).send({ message: "Apenas administradores." })
  done()
}
