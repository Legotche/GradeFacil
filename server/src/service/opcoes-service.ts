import { prisma } from "../lib/prisma"

export type Opcoes = {
  campus: string[]
  cursos: { codigo: string; nome: string }[]
  estruturas: string[]
}

async function calcularOpcoes(): Promise<Opcoes> {
  const [campus, cursos, estruturas] = await prisma.$transaction([
    prisma.curso.findMany({ select: { campus: true }, distinct: ['campus'], orderBy: { campus: 'asc' } }),
    prisma.curso.findMany({
      select: { codigo: true, nome: true },
      where: { materias: { some: {} } },
      orderBy: { nome: 'asc' },
    }),
    prisma.materia.findMany({ select: { estrutura: true }, distinct: ['estrutura'], orderBy: { estrutura: 'desc' } }),
  ])

  return {
    campus: campus.map((c) => c.campus),
    cursos,
    estruturas: estruturas.map((e) => e.estrutura),
  }
}

export async function recalcularOpcoes() {
  const opcoes = await calcularOpcoes()
  await prisma.$transaction([
    prisma.opcoesCache.upsert({
      where: { chave: 'campus' },
      update: { valor: opcoes.campus },
      create: { chave: 'campus', valor: opcoes.campus },
    }),
    prisma.opcoesCache.upsert({
      where: { chave: 'cursos' },
      update: { valor: opcoes.cursos },
      create: { chave: 'cursos', valor: opcoes.cursos },
    }),
    prisma.opcoesCache.upsert({
      where: { chave: 'estruturas' },
      update: { valor: opcoes.estruturas },
      create: { chave: 'estruturas', valor: opcoes.estruturas },
    }),
  ])
  return opcoes
}

export async function getOpcoes(): Promise<Opcoes> {
  const cache = await prisma.opcoesCache.findMany()
  if (cache.length === 3) {
    const porChave = new Map(cache.map((c) => [c.chave, c.valor]))
    return {
      campus: porChave.get('campus') as string[],
      cursos: porChave.get('cursos') as Opcoes['cursos'],
      estruturas: porChave.get('estruturas') as string[],
    }
  }
  return recalcularOpcoes()
}

export async function recalcularOpcoesFiltradas(campus?: string, cursoCodigo?: string): Promise<Opcoes> {
  const campusFiltro = campus && campus !== "AMBOS" ? { contains: campus } : undefined
  const cursoFiltro = cursoCodigo || undefined

  const [cursos, estruturas] = await prisma.$transaction([
    prisma.curso.findMany({
      select: { codigo: true, nome: true },
      where: { campus: campusFiltro, codigo: cursoFiltro, materias: { some: {} } },
      orderBy: { nome: 'asc' },
    }),
    prisma.materia.findMany({
      select: { estrutura: true },
      distinct: ['estrutura'],
      where: {
        cursoCodigo: cursoFiltro,
        curso: { campus: campusFiltro },
      },
      orderBy: { estrutura: 'desc' },
    }),
  ])

  return {
    campus: [],
    cursos,
    estruturas: estruturas.map((e) => e.estrutura),
  }
}
