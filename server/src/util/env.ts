import dotenv from 'dotenv'
import z from 'zod'
dotenv.config({ quiet: true })

export const env = z.object({
    DATABASE_URL: z.url("Defina a DATABASE_URL em suas variaveis de ambiente."),
    UPDATE_CRON: z.string().default("0 3 * * *"),
    PORT: z.coerce.number().default(3000),
    LOG_LEVEL: z.enum(["fatal", "error", "warn", "info", "debug", "trace"]).default("warn"),
    ADMIN_TOKEN: z.string().min(16, "ADMIN_TOKEN deve ter ao menos 16 caracteres.")
})
    .parse(process.env)