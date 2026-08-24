import fastify from 'fastify';
import { searchController } from './controller/get-instances-controller';
import { getPeriodsController } from './controller/get-periods-controller';
import { ZodTypeProvider, validatorCompiler, serializerCompiler } from 'fastify-type-provider-zod';
import ErrorHandler from './error/error-handler';
import fastifyRateLimit from '@fastify/rate-limit';
import { env } from './util/env';
import fastifyCors from '@fastify/cors';
import { startScheduler } from './scheduler';
import { registerAuth } from './plugins/auth';
import { equivalenciasController } from './controller/equivalencias-controller';
import { tokensController } from './controller/tokens-controller';
import { operacoesController } from './controller/operacoes-controller';
import { opcoesController } from './controller/opcoes-controller';
import { ensureAdminToken } from './util/adminSeed';

const app= fastify({logger: { level: env.LOG_LEVEL }})
    .withTypeProvider<ZodTypeProvider>()
    .setValidatorCompiler(validatorCompiler)
    .setSerializerCompiler(serializerCompiler)

app.register(fastifyCors,{origin:true, methods: ['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS']})
app.register(ErrorHandler)
app.register(fastifyRateLimit)

registerAuth(app)
app.register(searchController)
app.register(getPeriodsController)
app.register(equivalenciasController)
app.register(tokensController)
app.register(operacoesController)
app.register(opcoesController)

ensureAdminToken()
    .then(() => startScheduler())
    .then(() => app.listen( { port:env.PORT, } ))
    .then((v)=>{console.log("Rodando na "+v)})
    .catch((r)=>{console.log(r)})