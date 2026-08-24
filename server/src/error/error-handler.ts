import { FastifyInstance } from "fastify";
import { PrismaClientKnownRequestError } from "../../generated/prisma/runtime/library";
import { AppError } from "./AppError";

type Handler = Parameters<Parameters<FastifyInstance["setErrorHandler"]>[0]>[0] & Error;

export default function ErrorHandler(app:FastifyInstance) {

    app.setErrorHandler( (err: Handler,req,rep)=>{

        console.log("\n-----\n"+err+"\n-----\n");
        

        if ( err instanceof AppError ) {
            return rep.send({
                name: err.name,
                message: err.message
            }).code(err.httpStatus)
        }

        if ( err instanceof PrismaClientKnownRequestError){
            rep.code( 500 )
                .send({
                    name: err.code,
                    message: err.message
                })
        }

        rep.code(500)
            .send({
                name: err.name || 'Erro Interno',
                message: err.message
            })

    })
}