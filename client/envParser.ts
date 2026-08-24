
import z from 'zod'

export const envConstants = z.object({
    VITE_SERVER_URL: z.string()

}).parse(import.meta.env)
