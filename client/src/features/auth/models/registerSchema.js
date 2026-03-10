import * as yup from 'yup'

export const registerSchema = yup
.object()
.shape({
    name: yup.string().nullable(),
    email: yup.string().email('Неккоректный адрес'),
    password: yup.string().min(4, 'Пароль слишком слабый'),
    confirmPassword: yup.string().oneOf([yup.ref('password')], 'Пароли не совпадают').required(),
    phone: yup.string().nullable(),
})