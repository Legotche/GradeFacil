import { FastifyPluginAsyncZod } from "fastify-type-provider-zod"
import z from "zod"
import { getOpcoes, recalcularOpcoesFiltradas } from "../service/opcoes-service"

export const opcoesController: FastifyPluginAsyncZod = async (app) => {

  app.get('/opcoes', {
    schema: {
      querystring: z.object({
        campus: z.string().optional(),
        cursoCodigo: z.string().optional(),
      }),
      response: {
        200: z.object({
          campus: z.array(z.string()),
          cursos: z.array(z.object({ codigo: z.string(), nome: z.string() })),
          estruturas: z.array(z.string()),
        })
      }
    }
  }, async (request, reply) => {
    const { campus, cursoCodigo } = request.query

    if (!campus && !cursoCodigo) {
      return reply.send(await getOpcoes())
    }

    reply.send(await recalcularOpcoesFiltradas(campus, cursoCodigo))
  })
}
