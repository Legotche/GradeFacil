import fastify from 'fastify';
import get_options from './controller/get_options';

const app= fastify()

app.register(get_options)

app.listen(
    { port:3000},
    ()=>{console.log('Server is running on port 3000')}
)