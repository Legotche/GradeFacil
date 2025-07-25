import { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";


export default function get_options(app:FastifyInstance) {
    app.get('/options', async (request: FastifyRequest, reply:FastifyReply) => {
        reply.send(
            "This is the options endpoint. You can use this to get various options for your application."
        )
    });
}