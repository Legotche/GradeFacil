import { createHash } from "crypto"
import { prisma } from "../lib/prisma"
import { env } from "./env"

export async function ensureAdminToken() {
  const tokenHash = createHash("sha256").update(env.ADMIN_TOKEN).digest("hex")
  await prisma.apiToken.upsert({
    where: { apelido: "admin" },
    update: { tokenHash, ativo: true, role: "ADMIN", revogadoEm: null, criadoPorId: null },
    create: { apelido: "admin", tokenHash, role: "ADMIN" },
  })
}
