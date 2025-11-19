import { Link, useParams } from "react-router-dom";
import useFetch from "../custom_hooks/useFetch";
import ErrorMessage from "../components/ErrorMessage";
import Spinner from "../components/Spinner";
import RecipeCard from "../components/RecipeCard";

interface Meals {
  strMeal: string;
  strMealThumb: string;
  idMeal: string;
}

export interface DataType {
  meals: Meals[];
}

function CategoryPage() {
  const params = useParams();
  const { data, isLoading, error } = useFetch<DataType>(
    `https://www.themealdb.com/api/json/v1/1/filter.php?c=${params.categoryName}`
  );

  if (error) {
    return <ErrorMessage errorMessage={error.message} />;
  }

  if (isLoading) {
    return <Spinner />;
  }

  const meals = data?.meals ?? [];

  return (
    <main>
        <h2 className='text-center font-bold text-3xl'>{params.categoryName}</h2>
      <div className='grid grid-cols-2 text-center gap-12 w-9/10 mx-auto p-3'>
        {meals.map((meal) => (
          <div className='shadow-xl my-3' key={meal.idMeal}>
            <Link to={`/recipe/${meal.idMeal}`}>
            <RecipeCard title={meal.strMeal} image={meal.strMealThumb} />
            </Link>
            
          </div>
        ))}
      </div>
    </main>
  );
}

export default CategoryPage;
