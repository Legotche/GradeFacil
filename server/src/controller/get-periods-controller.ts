import { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { prisma } from "../lib/prisma";

export const getPeriodsController: FastifyPluginAsyncZod = async (app) => {
    app.get('/periodos', async () => {
        const rows = await prisma.instancia.findMany({
            distinct: ['periodo'],
            select: { periodo: true },
            orderBy: { periodo: 'desc' },
        })

        return rows.map(r => r.periodo)
    })
}