import { useQuery } from "@tanstack/react-query";
import CategoriesApi from "../api/CategoriesApi";

export function useCategories() {
    return useQuery({
        queryKey: ['categories'],
        queryFn: async () => {
            const response = await CategoriesApi.getCategories()

            if(response?.error) {
                throw response.error
            }

            return response
        },
    })
}