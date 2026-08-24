import cron from 'node-cron'
import { env } from './util/env'
import update from './service/patch-instances-service'
import { getLastPeriod, getLastPeriods } from './util/period'
import { prisma } from './lib/prisma'
import { recalcularOpcoes } from './service/opcoes-service'

async function runUpdate(periodo: string) {
    console.log(`Atualizando dados do periodo ${periodo}`)
    await update(periodo)
    await recalcularOpcoes()
    console.log(`Atualizacao do periodo ${periodo} concluida`)
}

export async function startScheduler() {
    const instanciaCount = await prisma.instancia.count()

    if (instanciaCount === 0) {
        console.log('Banco sem registros, executando atualizacao inicial')
        const periodos = getLastPeriods(4)
        console.log(`Períodos a buscar: ${periodos.join(', ')}`)
        for (const periodo of periodos) {
            await runUpdate(periodo)
        }
    }

    cron.schedule(env.UPDATE_CRON, () => {
        runUpdate(getLastPeriod()).catch((error) => console.error('Falha na atualizacao agendada:', error))
    })

    console.log(`Scheduler agendado com cron "${env.UPDATE_CRON}"`)
}