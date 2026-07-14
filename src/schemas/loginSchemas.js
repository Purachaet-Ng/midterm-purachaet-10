import {z} from 'zod'


export const loginSchemas = z.object(
    {
        username : z.string().min(1,'Please enter username'),
        password: z.string().min(1,'Please enter your password')

    }
)