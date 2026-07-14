import { toast } from "react-toastify";
import api from "./mainApi";

export const getAllTodos = async()=>{

    try{
        const res = await api.get('/todosv2')
        console.log('getAlltodos',res.data)
        return res.data
    } catch(error){
        console.log('getTodo error',error)
        toast.error('cannot get todolist')
    }

}