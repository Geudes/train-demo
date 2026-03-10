import { useMutation, useQueryClient } from "@tanstack/react-query"
import AuthApi from "../api/AuthApi"
import { authStorage } from "./authStorage"
import queryClient from "../../../shared/lib/api/queryClient"


export const AuthService = {

  getCachedAuthData: () => {
    return queryClient.getQueryData(['auth'])
  },
  
  clearAuthCache: () => {
    queryClient.removeQueries({ queryKey: ['auth'] })
  }
}

export const useRegister = () => {
    const client  = useQueryClient()
    return useMutation({
        mutationFn: async (userData) => {
            const response = await AuthApi.register(userData)

            if(response?.error) {
                throw response.error
            }

            return response
        },
        onSuccess: (data) => {
            authStorage.setAccess(data.accessToken)
            authStorage.setRefresh(data.refreshToken)
            authStorage.setUser(data.user)
            client.setQueryData(['auth'], data)
        }
    })
}

export const useLogin = () => {
    const client  = useQueryClient()
    return useMutation({
        mutationFn: async (userData) => {
            const response = await AuthApi.login(userData)

            if(response?.error) {
                throw response.error
            }

            return response
        },
        onSuccess: (data) => {
            authStorage.setAccess(data.accessToken)
            authStorage.setRefresh(data.refreshToken)
            authStorage.setUser(data.user)
            client.setQueryData(['auth'], data)
        }
    })
}