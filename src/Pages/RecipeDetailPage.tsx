import { useNavigate, useParams } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import Spinner from "../components/Spinner";
import useFetch from "../custom_hooks/useFetch";
import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";

interface Meal {
  [key: string]: string | null;
}

interface DataType {
  meals: Meal[];
}

function RecipeDetailPage() {
    const navigate = useNavigate()
  const params = useParams();
  const {hasRecipe, addFavorites, removeFavorites} = useContext(FavoritesContext)

  const { data, isLoading, error } = useFetch<DataType>(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${params.recipeId}`
  );

  if (error) {
    return <ErrorMessage errorMessage={error.message} />;
  }

  if (isLoading) {
    return <Spinner />;
  }

  const meal = data?.meals[0];
  if (!meal) return null;

  const ingridients: string[] = [];
  const measurements: string[] = [];
  for (let i = 1; i <= 20; i++) {
    const index = "strIngredient" + i;
    if (meal[index]) {
      ingridients.push(meal[index]);
    }

    const measurement = "strMeasure" + i;
    if (meal[measurement]) {
      measurements.push(meal[measurement]);
    }
  }

  let image = "";

  if (meal.strMealThumb) {
    image = meal.strMealThumb;
  }

  return (
    <main className="m-2">
      {meal.strMeal && (
        <header className="text-center">
            <button className='float-left px-3 bg-blue-200 hover:bg-blue-300' onClick={() => {
                navigate(-1)
            }}>⏮️</button>
          <h2 className="text-2xl font-semibold inline-block">
            {meal.strMeal}
          </h2>
          {(meal.idMeal && !hasRecipe(meal.idMeal)) && <button className="float-right bg-green-400 hover:bg-green-500 p-2 rounded-xl inline" onClick={() => {
            if (meal.idMeal) {
                addFavorites({
                    id: meal.idMeal,
                    title: meal.strMeal,
                    image
                })
            }
          }}>
            Add to Favorites
          </button>}
          {(meal.idMeal && hasRecipe(meal.idMeal)) && <button className="float-right bg-red-300 hover:bg-red-400 p-2 rounded-xl inline" onClick={() => {
            if (meal.idMeal) {
                removeFavorites(meal.idMeal)
            }
          }}>
            Remove from Favorites
          </button> }
        </header>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 sm:gap-8 p-5 mt-8 min-w-80 max-w-[1000px] mx-auto">
        <img className="rounded-3xl" src={image} alt="An image of the meal" />
        <div className="grid mt-8 sm:mt-0 grid-cols-2 px-2">
          <h3 className="col-span-2 mb-0 font-semibold text-lg gap-2">Ingredients:</h3>
          <ul className="list-decimal">
            {ingridients.map((ingridient, index) => (
              <li key={index}>{ingridient}</li>
            ))}
          </ul>
          <ul>
            {measurements.map((measurement, index) => (
              <li key={index}>{measurement}</li>
            ))}
          </ul>
        </div>
      </div>
      {meal.strInstructions && (
        <div className="w-9/10 mx-auto">
          <h3 className="text-center font-semibold text-lg">Instructions</h3>
          <p>{meal.strInstructions}</p>
        </div>
      )}
    </main>
  );
}

export default RecipeDetailPage;
