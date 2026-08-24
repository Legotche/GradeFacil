import z from "zod";
import searchService from "../service/search-service";
import { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { SearchParams, searchParamsSchemaBack } from "shared";
import { FastifyRequest } from "fastify";

const horarioSchema = z.object({ diaDaSemana: z.string(), inicio: z.string(), fim: z.string() })

export const searchController: FastifyPluginAsyncZod = async (app) => {
    app.get('/', {
        schema: {
            querystring: searchParamsSchemaBack,
        }
    }, async (request: FastifyRequest<{Querystring:z.infer<typeof searchParamsSchemaBack>}>, reply) => {
        reply.send(await searchService(request.query)).code(200)
    })
}
