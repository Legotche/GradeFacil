-- AlterTable
ALTER TABLE "ApiToken" ADD COLUMN     "criadoPorId" INTEGER;

-- CreateIndex
CREATE UNIQUE INDEX "ApiToken_apelido_key" ON "ApiToken"("apelido");

-- AddForeignKey
ALTER TABLE "ApiToken" ADD CONSTRAINT "ApiToken_criadoPorId_fkey" FOREIGN KEY ("criadoPorId") REFERENCES "ApiToken"("id") ON DELETE SET NULL ON UPDATE CASCADE;

