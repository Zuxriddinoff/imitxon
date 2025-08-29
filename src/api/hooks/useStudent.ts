import {useQuery, useMutation, useQueryClient} from "@tanstack/react-query"
import { api } from ".."
import type { IUser } from "../../types"

export const user = "user"

export const useUser = () => {
    const client = useQueryClient()

    const getUser = () => useQuery({
        queryKey: [user],
        queryFn: () => api.get("student").then(res => res.data),
        // gcTime: 1000 * 60 * 10, // cache saqlash vaqti
        // staleTime: 1000 * 60 // yangilash vaqti
    }) 

    const createUser = useMutation({
        mutationFn: (data: IUser) => api.post("student", data),
        onSuccess: ()=>{
            client.invalidateQueries({queryKey: [user]})
        }
    })

    const deleteuser = useMutation({
        mutationFn: (id: number) => api.delete(`student/${id}`),
        onSuccess: ()=>{
            client.invalidateQueries({queryKey: [user]})
        }
    })

    const updateUser = useMutation({
        mutationFn: ({id, data}:{id:any | undefined, data:IUser})=> api.put(`student/${id}`, data),
        onSuccess: () => {
            client.invalidateQueries({queryKey: [user]})
        }
    })

    return {getUser, createUser, deleteuser, updateUser}
}