export const authStorage = {
    setAccess: (token) => token ? localStorage.setItem('accessToken', token) : null,
    getAccess: () => localStorage.getItem('accessToken'),
    setRefresh: (token) => token ? localStorage.setItem('refreshToken', token) : null,
    getRefresh: () => localStorage.getItem('refreshToken'),
    setUser: (user) => user ? localStorage.setItem('user', JSON.stringify(user)) : null,
    getUser: () => {
        const user = localStorage.getItem('user')
        return JSON.parse(user) ?? null
    },
    clear: () => {
        localStorage.removeItem('accessToken')
        localStorage.removeItem('refreshToken')
        localStorage.removeItem('user')
    }
}