import { z } from "zod";


export const horarioSchema = z.object({
    diaDaSemana: z.string(),
    inicio: z.string(),
    fim: z.string(),
});

export const searchParamsSchema = z.object({
    codigoCurso: z.string().length(3).optional(),
    periodo: z.string().optional(),
    campus: z.string().optional(),
    equivalencias: z.boolean().optional(),         
    professor: z.string().optional(),
    nomeMateria: z.string().optional(),
    estruturaMateria: z.string().optional(),
    vagasRestantes: z.array(z.number()).length(2).optional(),
    vagasOfertadas:  z.array(z.number()).length(2).optional(),
    schedulesBlackList: z.array(horarioSchema).optional(),
    schedulesWhiteList: z.array(horarioSchema).optional(),
    strictSchedulesBlackList: z.array(horarioSchema).optional(),
    strictSchedulesWhiteList: z.array(horarioSchema).optional(),
    page: z.number().default(0),
    pageSize: z.number().default(10),
})

export const searchParamsSchemaBack = searchParamsSchema
    .omit({ equivalencias: true, page: true, pageSize: true, vagasOfertadas: true, vagasRestantes: true })
    .extend({
        equivalencias: z.enum(['true', 'false']).optional().transform(v => v === 'true'),
        page: z.coerce.number().default(0),
        pageSize: z.coerce.number().default(10),
        vagasOfertadas: z.array(z.coerce.number()).length(2).optional(),
        vagasRestantes: z.array(z.coerce.number()).length(2).optional(),
    })

export const searchResponseSchema = z.object({
    result: z.array(z.object({
        materia: z.object({
            id: z.number(),
            nome: z.string(),
            codigo: z.string(),
            estrutura: z.string(),
            cursoCodigo: z.string(),
        }),
        horarios: z.array(horarioSchema.extend({
            id: z.number(),
        })),
        periodo: z.string(),
        professor: z.string(),
        id: z.number(),
        turma: z.string(),
        salas: z.string(),
        semestre: z.number().nullable(),
        vagasRestantes: z.number(),
        vagasOfertadas: z.number(),
        materiaId: z.number(),
    })),
    page: z.number(),
    pageSize: z.number(),
    count: z.number(),
})

export type SearchResponse = z.infer<typeof searchResponseSchema>;
export type SearchParams = z.infer<typeof searchParamsSchema>;
export type SearchParamsInput = z.input<typeof searchParamsSchema>;
export type Horario = z.infer<typeof horarioSchema>;

export const ROLES = ["ADMIN", "MODERATOR"] as const

export const createEquivalenciaSchema = z.object({
    materiaBaseId: z.number().int().positive(),
    materiaEquivalenteId: z.number().int().positive(),
}).refine((v) => v.materiaBaseId !== v.materiaEquivalenteId, { message: "Base e equivalente devem ser distintas." })

export const deleteEquivalenciaParamsSchema = z.object({
    materiaBaseId: z.coerce.number().int().positive(),
    materiaEquivalenteId: z.coerce.number().int().positive(),
})

export const equivalenciaResponseSchema = z.object({
    materiaBaseId: z.number(),
    materiaEquivalenteId: z.number(),
    materiaBase: z.object({ id: z.number(), nome: z.string(), codigo: z.string(), cursoCodigo: z.string() }),
    materiaEquivalente: z.object({ id: z.number(), nome: z.string(), codigo: z.string(), cursoCodigo: z.string() }),
})

export const createTokenSchema = z.object({
    apelido: z.string().min(1).max(60),
    role: z.enum(ROLES),
})

export const tokenResponseSchema = z.object({
    id: z.number(),
    apelido: z.string(),
    role: z.enum(ROLES),
    ativo: z.boolean(),
    criadoEm: z.date().or(z.string()),
    revogadoEm: z.date().nullable().or(z.string()).optional(),
})

export const createTokenResponseSchema = tokenResponseSchema.extend({ token: z.string() })

export const operacaoAcaoSchema = z.enum([
    "EQUIVALENCIA_CRIADA",
    "EQUIVALENCIA_REMOVIDA",
    "TOKEN_GERADO",
    "TOKEN_REVOGADO",
])

export const operacaoResponseSchema = z.object({
    id: z.number(),
    acao: operacaoAcaoSchema,
    detalhe: z.unknown(),
    autorApelido: z.string(),
    criadoEm: z.date().or(z.string()),
})

export const operacaoQuerySchema = z.object({
    acao: operacaoAcaoSchema.optional(),
    q: z.string().optional(),
    page: z.coerce.number().int().min(0).default(0),
    pageSize: z.coerce.number().int().min(1).max(100).default(20),
})

export type CreateEquivalenciaInput = z.input<typeof createEquivalenciaSchema>
export type EquivalenciaResponse = z.infer<typeof equivalenciaResponseSchema>
export type TokenResponse = z.infer<typeof tokenResponseSchema>
export type OperacaoResponse = z.infer<typeof operacaoResponseSchema>