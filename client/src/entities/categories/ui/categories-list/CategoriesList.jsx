import Loader from "../../../../widgets/loader/Loader"
import { useCategories } from "../../models/useCategories"
import CategoryForm from "../category-form/CategoryForm"
import Category from "../category/Category"

function CategoriesList() {

  const { data: categories = [], isLoading } = useCategories()

  if (isLoading) return <Loader />

  return (
    <div className="categories">
      <div className="categories-form">
        <CategoryForm />
      </div>
      <div className="categories-list">
        {
          categories.map(category => (
            <Category key={category.id} category={category} />
          ))
        }
      </div>
    </div>
  )
}

export default CategoriesList