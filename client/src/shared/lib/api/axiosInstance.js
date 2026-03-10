import axios from 'axios'
import { authStorage } from '../../../features/auth/models/authStorage'

const baseURL = import.meta.env.VITE_BASE_API

const axiosInstance = axios.create({
    baseURL,
    headers: {
        'Content-Type': 'application/json'
    }
})

axiosInstance.interceptors.request.use(config => {
    const accessToken = authStorage.getAccess()
    if(accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`
    }

    return config
}, error => Promise.reject(error))

axiosInstance.interceptors.response.use(
    response => response,
    async (error) => {
        const originalRequest = error.config
        const isRefreshing = originalRequest.url.includes('auth/refresh')

        if(isRefreshing || error.status !== 401) {
            return Promise.reject(error)
        }

        try {

            const refreshToken = authStorage.getRefresh()

            if(refreshToken) {
                const { data } = await axios.post(baseURL + '/auth/refresh', { refreshToken })

                if(!data?.accessToken) {
                    throw data
                }

                authStorage.setAccess(data.accessToken)
                originalRequest.headers.Authorization = `Bearer ${data.accessToken}`
                
                return axiosInstance(originalRequest)
            }

        } catch(refreshError) {
            authStorage.clear()
            return Promise.reject(refreshError)
        }

    }
)

export default axiosInstance