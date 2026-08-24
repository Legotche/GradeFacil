import { SearchParams, SearchResponse } from "shared";
import { Prisma } from "../../generated/prisma";
import { prisma } from "../lib/prisma";


export default async function searchService({ nomeMateria, estruturaMateria, codigoCurso, campus, equivalencias, professor, periodo, vagasRestantes, vagasOfertadas, schedulesBlackList, schedulesWhiteList, strictSchedulesBlackList, strictSchedulesWhiteList, page, pageSize }: SearchParams): Promise<SearchResponse> {


    const whereFilter: Prisma.InstanciaFindManyArgs['where'] = {
        horarios: {
            every: {
                OR: strictSchedulesWhiteList,
                NOT: { OR: strictSchedulesBlackList }
            },
            some: {
                OR: schedulesWhiteList,
                NOT: { OR: schedulesBlackList }
            },

        },
        materia: {
            OR: [
                {
                    nome: { contains: nomeMateria },
                    estrutura: { contains: estruturaMateria },
                    curso: { campus: campus && campus !== "AMBOS" ? { contains: campus } : undefined, codigo: codigoCurso },
                },
                {
                    equivalentes: equivalencias ? {
                        some: {
                            materiaBase: {
                                nome: { contains: nomeMateria },
                                estrutura: { contains: estruturaMateria },
                                curso: { codigo: codigoCurso },
                            }
                        }
                    } : undefined
                }
            ],

        },
        professor: { contains: professor },
        periodo: { contains: periodo },
        vagasRestantes: { gte: vagasRestantes?.[0], lte: vagasRestantes?.[1] },
        vagasOfertadas: { gte: vagasOfertadas?.[0], lte: vagasOfertadas?.[1] },

    }


    const [instanciasIniciais, count] = await prisma.$transaction([
        prisma.instancia.findMany({
            where: whereFilter,
            include: { horarios: true, materia: true },
            skip: page * pageSize,
            take: pageSize,
            orderBy: { id: "asc" }
        }),
        prisma.instancia.count({ where: whereFilter })
    ])

    return { result: instanciasIniciais, pageSize: pageSize, page: page, count: count };
    
}