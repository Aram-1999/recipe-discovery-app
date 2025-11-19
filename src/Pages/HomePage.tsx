import { Link } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage"
import Spinner from "../components/Spinner"
import useFetch from "../custom_hooks/useFetch"

interface Category {
  idCategory: string;
  strCategory: string;
  strCategoryThumb: string;
  strCategoryDescription: string;
}

interface CategoriesResponse {
  categories: Category[];
}

function HomePage() {
    const {data, isLoading, error} = useFetch<CategoriesResponse>('https://www.themealdb.com/api/json/v1/1/categories.php')

    if (error) {
        return <ErrorMessage errorMessage={error.message}/>
    }

    if (isLoading) {
        return <Spinner />
    }

    const categories = data?.categories ?? []
    return (
        <main>
            <h2 className='text-center text-3xl font-bold'>Categories</h2>
            <div className='grid grid-cols-2 w-[300px] mt-8 mx-auto'>
                {categories.map(category => (
                <div className='mt-3 text-blue-800 text-center hover:text-blue-950' key={category.idCategory}>
                    <Link to={`category/${category.strCategory}`}>{category.strCategory}</Link>
                </div>
                ))}
            </div>
            
        </main>
    )
}

export default HomePage