import axiosInstance from "../../../shared/lib/api/axiosInstance"

class AuthApi {

    static async register(userData) {
        const { data } = await axiosInstance.post('/auth/register', userData)
        return data
    }

    static async login(userData) {
        const { data } = await axiosInstance.post('/auth/login', userData)
        return data
    }

    static async logout() {
        const { data } = await axiosInstance.post('/auth/logout')
        return data
    }

}

export default AuthApi