import * as yup from 'yup'

export const loginSchema = yup
.object()
.shape({
    email: yup.string().email('Неккоректный адрес'),
    password: yup.string().min(4, 'Пароль слишком слабый'),
})