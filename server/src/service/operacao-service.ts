import { Prisma } from "../../generated/prisma"
import { prisma } from "../lib/prisma"
import { Auth } from "../plugins/auth"

export type Acao = "EQUIVALENCIA_CRIADA" | "EQUIVALENCIA_REMOVIDA" | "TOKEN_GERADO" | "TOKEN_REVOGADO"

export async function registrarOperacao(autor: Auth, acao: Acao, detalhe: Prisma.InputJsonValue, tx?: Prisma.TransactionClient) {
  const client = tx ?? prisma
  await client.operacao.create({
    data: { acao, detalhe, autorId: autor.id },
  })
}
