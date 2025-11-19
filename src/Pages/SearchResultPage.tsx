import { Link, useSearchParams } from "react-router-dom";
import useFetch from "../custom_hooks/useFetch";
import ErrorMessage from "../components/ErrorMessage";
import Spinner from "../components/Spinner";
import type { DataType } from "./CategoryPage";
import RecipeCard from "../components/RecipeCard";

function SearchResultPage() {
  const [URLSearchParams] = useSearchParams();
  const mealName=URLSearchParams.get('s')
  const { data, error, isLoading } = useFetch<DataType>(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${mealName}`
  );

  if (error) {
    return <ErrorMessage errorMessage={error.message} />;
  }

  if (isLoading) {
    return <Spinner />;
  }

  if (!data || !data.meals) {
    return (
      <h2 className="text-3xl font-bold text-center">No such recipe exits!</h2>
    );
  }

  const recipe = data.meals[0];
  return (
    <div className='text-center w-fit'>
       <Link
      className="shadow-xl my-3"
      key={recipe.idMeal}
      to={`/recipe/${recipe.idMeal}`}
    >
      <RecipeCard title={recipe.strMeal} image={recipe.strMealThumb} />
    </Link>
    </div>
   
  );
}

export default SearchResultPage;
