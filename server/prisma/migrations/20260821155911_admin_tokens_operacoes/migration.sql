-- CreateTable
CREATE TABLE "ApiToken" (
    "id" SERIAL NOT NULL,
    "apelido" TEXT NOT NULL,
    "tokenHash" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "revogadoEm" TIMESTAMP(3),

    CONSTRAINT "ApiToken_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Operacao" (
    "id" SERIAL NOT NULL,
    "acao" TEXT NOT NULL,
    "detalhe" JSONB NOT NULL,
    "autorId" INTEGER NOT NULL,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Operacao_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ApiToken_tokenHash_key" ON "ApiToken"("tokenHash");

-- AddForeignKey
ALTER TABLE "Operacao" ADD CONSTRAINT "Operacao_autorId_fkey" FOREIGN KEY ("autorId") REFERENCES "ApiToken"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- Imutabilidade do histórico de operações
CREATE OR REPLACE FUNCTION prevent_operacao_mutation() RETURNS trigger AS $$
BEGIN
  RAISE EXCEPTION 'Operacao é imutável';
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER operacao_immutable
BEFORE UPDATE OR DELETE ON "Operacao"
FOR EACH ROW EXECUTE FUNCTION prevent_operacao_mutation();
