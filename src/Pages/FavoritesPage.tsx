import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";
import { Link } from "react-router-dom";
import RecipeCard from "../components/RecipeCard";

function FavoritesPage() {
  const { favoriteRecipes } = useContext(FavoritesContext);
 
  return (
    <main>
      <h2 className="text-3xl font-bold text-center mb-5">Favorites</h2>
      {favoriteRecipes && favoriteRecipes.length > 0 ? (
        <div className="grid grid-cols-2 text-center gap-12 w-9/10 mx-auto p-3">
          {favoriteRecipes.map((recipe) => (
            <Link
              className="shadow-xl my-3"
              key={recipe.id}
              to={`/recipe/${recipe.id}`}
            >
              <RecipeCard title={recipe.title} image={recipe.image} />
            </Link>
          ))}
        </div>
      ) : (
        <h2 className="text-center text-2xl font-bold">
          Please add some favorite recipes!
        </h2>
      )}
    </main>
  );
}

export default FavoritesPage;
