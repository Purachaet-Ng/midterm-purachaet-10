import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useTodoStore = create(
    persist(
        (set)=>({
            todoId:[],
            
            setTodoId:(todoId)=> set({todoId}),
         
        }),
        {
            name:'todo-store'
        }

    )
)