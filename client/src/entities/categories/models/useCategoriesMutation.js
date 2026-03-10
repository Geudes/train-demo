import { useMutation, useQueryClient } from "@tanstack/react-query";
import CategoriesApi from "../api/CategoriesApi";

export function useDeleteCategories() {
    const client = useQueryClient()
    return useMutation({
        mutationFn: async (id) => {
            const response = await CategoriesApi.deleteCategories(id)

            if(response?.error) {
                throw response.error
            }

            return response
        },

        onSuccess: () => {
            client.invalidateQueries({queryKey: ['categories']})
        }
    })
}

export function useAddCategories() {
    const client = useQueryClient()
    return useMutation({
        mutationFn: async (category) => {
            const response = await CategoriesApi.addCategories(category)

            if(response?.error) {
                throw response.error
            }

            return response
        },

        onSuccess: () => {
            client.invalidateQueries({queryKey: ['categories']})
        }
    })
}

export function useUpdCategories() {
    const client = useQueryClient()
    return useMutation({
        mutationFn: async ({id, category}) => {
            const response = await CategoriesApi.updCategories(id, category)

            if(response?.error) {
                throw response.error
            }

            return response
        },

        onSuccess: () => {
            client.invalidateQueries({queryKey: ['categories']})
        }
    })
}