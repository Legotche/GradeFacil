-- CreateTable
CREATE TABLE "OpcoesCache" (
    "chave" TEXT NOT NULL,
    "valor" JSONB NOT NULL,
    "atualizadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "OpcoesCache_pkey" PRIMARY KEY ("chave")
);
