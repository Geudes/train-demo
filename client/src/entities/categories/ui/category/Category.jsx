import { useState } from "react"
import { AuthService } from "../../../../features/auth/models/useAuthMutation"
import { useDeleteCategories } from "../../models/useCategoriesMutation"
import CategoryForm from "../category-form/CategoryForm"


function Category({ category }) {
    const [show, setShow] = useState(false)

    const [userRole, _] = useState(AuthService.getCachedAuthData().user.role)

    const { mutateAsync, isPending } = useDeleteCategories()

    const deleteHandler = () => {
        mutateAsync(category.id, {
            onSuccess: () => {
                alert('Категория удалена')
            },
            onError: () => {
                alert('Что-то пошло не так')
            }
        })
    }



    return (
        <div className="categories-list__category category">
            <div className="category__title">
                <h3>{isPending ? 'Удаляем...' : category.name}</h3>
            </div>
            {
                userRole === 'admin' && (
                    <>
                        <button onClick={deleteHandler}>Delete</button>
                        <button onClick={() => setShow(p => !p)}>Update</button>
                    </>
                )
            }
            {
                show && (
                    <CategoryForm category={category} formClose={() => setShow(false)} />
                )
            }
        </div>
    )
}

export default Category