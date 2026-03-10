import axiosInstance from "../../../shared/lib/api/axiosInstance"

class CategoriesApi {
    
    static async getCategories() {
        const { data } = await axiosInstance.get('/categories')
        return data
    }

    static async deleteCategories(id) {
        const { data } = await axiosInstance.delete('/categories/' + id)
        return data
    }

    static async addCategories(category) {
        const { data } = await axiosInstance.post('/categories', category)
        return data
    }

    static async updCategories(id, category) {
        const { data } = await axiosInstance.put('/categories/' + id, category)
        return data
    }
    
}

export default CategoriesApi