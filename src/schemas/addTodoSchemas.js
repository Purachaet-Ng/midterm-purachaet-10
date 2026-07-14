import {z} from 'zod'


export const addTodoSchemas = z.object(
    {
        content : z.string().min(1,'Please enter something'),

    }
)