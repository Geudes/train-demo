import { useForm } from 'react-hook-form'
import categoriesSchema from '../../models/categoriesScherma'
import { yupResolver } from '@hookform/resolvers/yup'
import { useAddCategories, useUpdCategories } from '../../models/useCategoriesMutation'

function CategoryForm({ category, formClose }) {

  const { mutateAsync: create, isPending: isAddPending } = useAddCategories()
  const { mutateAsync: update, isPending: isUpdPending } = useUpdCategories()

  const createHandle = (data) => {
    create(data, {
      onSuccess: () => {
        alert('Категория добавлена')
        reset()
      }
    })
  }

  const updateHandle = async (data) => {
    console.log(data)
    await update({category: data, id: category.id}, {
      onSuccess: () => {
        alert('Категория добавлена')
        formClose()
      }
    })
  }

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({
    resolver: yupResolver(categoriesSchema),
    defaultValues: {
      ...category
    }
  })

  return (
    <form onSubmit={handleSubmit(category ? updateHandle : createHandle)} className="form">
      {(isAddPending || isUpdPending) && (<span>Добавляем</span>)}
      <label>
        Name
        <input type="text" {...register('name')} />
        {errors.name && (<span className='error'>{errors.name.message}</span>)}
      </label>

      <button>Добавить</button>
    </form>
  )
}

export default CategoryForm