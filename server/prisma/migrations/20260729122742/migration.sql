-- CreateTable
CREATE TABLE "Materia" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "estrutura" TEXT NOT NULL,
    "cursoCodigo" TEXT NOT NULL,

    CONSTRAINT "Materia_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Equivalente" (
    "materiaBaseId" INTEGER NOT NULL,
    "materiaEquivalenteId" INTEGER NOT NULL,

    CONSTRAINT "Equivalente_pkey" PRIMARY KEY ("materiaBaseId","materiaEquivalenteId")
);

-- CreateTable
CREATE TABLE "Curso" (
    "nome" TEXT NOT NULL,
    "campus" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,

    CONSTRAINT "Curso_pkey" PRIMARY KEY ("codigo")
);

-- CreateTable
CREATE TABLE "Instancia" (
    "id" SERIAL NOT NULL,
    "periodo" TEXT NOT NULL,
    "turma" TEXT NOT NULL,
    "professor" TEXT NOT NULL,
    "salas" TEXT NOT NULL,
    "semestre" INTEGER,
    "vagasRestantes" INTEGER NOT NULL,
    "vagasOfertadas" INTEGER NOT NULL,
    "materiaId" INTEGER NOT NULL,

    CONSTRAINT "Instancia_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Horario" (
    "id" SERIAL NOT NULL,
    "diaDaSemana" TEXT NOT NULL,
    "inicio" TEXT NOT NULL,
    "fim" TEXT NOT NULL,

    CONSTRAINT "Horario_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_InstanciasHorarios" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_InstanciasHorarios_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "Materia_nome_estrutura_cursoCodigo_key" ON "Materia"("nome", "estrutura", "cursoCodigo");

-- CreateIndex
CREATE UNIQUE INDEX "Instancia_periodo_turma_materiaId_key" ON "Instancia"("periodo", "turma", "materiaId");

-- CreateIndex
CREATE UNIQUE INDEX "Horario_diaDaSemana_inicio_fim_key" ON "Horario"("diaDaSemana", "inicio", "fim");

-- CreateIndex
CREATE INDEX "_InstanciasHorarios_B_index" ON "_InstanciasHorarios"("B");

-- AddForeignKey
ALTER TABLE "Materia" ADD CONSTRAINT "Materia_cursoCodigo_fkey" FOREIGN KEY ("cursoCodigo") REFERENCES "Curso"("codigo") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Equivalente" ADD CONSTRAINT "Equivalente_materiaBaseId_fkey" FOREIGN KEY ("materiaBaseId") REFERENCES "Materia"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Equivalente" ADD CONSTRAINT "Equivalente_materiaEquivalenteId_fkey" FOREIGN KEY ("materiaEquivalenteId") REFERENCES "Materia"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Instancia" ADD CONSTRAINT "Instancia_materiaId_fkey" FOREIGN KEY ("materiaId") REFERENCES "Materia"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_InstanciasHorarios" ADD CONSTRAINT "_InstanciasHorarios_A_fkey" FOREIGN KEY ("A") REFERENCES "Horario"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_InstanciasHorarios" ADD CONSTRAINT "_InstanciasHorarios_B_fkey" FOREIGN KEY ("B") REFERENCES "Instancia"("id") ON DELETE CASCADE ON UPDATE CASCADE;
