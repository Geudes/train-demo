import { yupResolver } from '@hookform/resolvers/yup'
import { useForm } from 'react-hook-form'
import { registerSchema } from '../models/registerSchema'
import { useRegister } from '../models/useAuthMutation'
import { useNavigate } from 'react-router'
import Loader from '../../../widgets/loader/Loader'

function RegForm() {

    const { mutateAsync, isPending } = useRegister()

    const navigate = useNavigate()

    const registerHandler = (data) => {
        mutateAsync(data, {
            onSuccess: () => {
                alert('Регистрация прошла успешно')
                navigate('/auth/login')
            },
            onError: (error) => {
                alert(error.response.data.error)
            }
        })
    }

    
    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver: yupResolver(registerSchema)
    })
    
    if(isPending) return <Loader />

  return (
    <form className="form" onSubmit={handleSubmit(registerHandler)}>
        <label className='form__input'>
            Name
            <input type="text" {...register('name')} />
            {errors.name && (<span className='error'>{errors.name.message}</span>)}
        </label>
        <label className='form__input'>
            Email
            <input type="text" {...register('email')} />
            {errors.email && (<span className='error'>{errors.email.message}</span>)}
        </label>
        <label className='form__input'>
            Phone
            <input type="text" {...register('phone')} />
            {errors.phone && (<span className='error'>{errors.phone.message}</span>)}
        </label>
        <label className='form__input'>
            Password
            <input type="password" {...register('password')} />
            {errors.password && (<span className='error'>{errors.password.message}</span>)}
        </label>
        <label className='form__input'>
            Confirm password
            <input type="password" {...register('confirmPassword')} />
            {errors.confirmPassword && (<span className='error'>{errors.confirmPassword.message}</span>)}
        </label>

        <button>Зарегестрироваться</button>
    </form>
  )
}

export default RegForm