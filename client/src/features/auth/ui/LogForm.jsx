import { yupResolver } from '@hookform/resolvers/yup'
import { useForm } from 'react-hook-form'
import { useLogin } from '../models/useAuthMutation'
import { useNavigate } from 'react-router'
import Loader from '../../../widgets/loader/Loader'
import { loginSchema } from '../models/loginSschema'

function LogForm() {

    const { mutateAsync, isPending } = useLogin()

    const navigate = useNavigate()

    const registerHandler = (data) => {
        mutateAsync(data, {
            onSuccess: () => {
                alert('Вы вошли')
                navigate('/')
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
        resolver: yupResolver(loginSchema)
    })
    
    if(isPending) return <Loader />

  return (
    <form className="form" onSubmit={handleSubmit(registerHandler)}>

        <label className='form__input'>
            Email
            <input type="text" {...register('email')} />
            {errors.email && (<span className='error'>{errors.email.message}</span>)}
        </label>
        <label className='form__input'>
            Password
            <input type="password" {...register('password')} />
            {errors.password && (<span className='error'>{errors.password.message}</span>)}
        </label>

        <button>Зарегестрироваться</button>
    </form>
  )
}

export default LogForm