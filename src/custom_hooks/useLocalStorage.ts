import { useState, useEffect } from "react";

export interface FavoriteRecipes {
  id: string | null;
  title: string | null;
  image: string | null;
}

function useLocalStorage() {
  const [favoriteRecipes, setFavoriteRecipes] = useState<FavoriteRecipes[]>(() => {
    try {
      const recipes = localStorage.getItem("favoriteRecipeIDs");
      if (recipes) {
        return JSON.parse(recipes);
      } else {
        return [];
      }
    } catch (error) {
      console.log(error);
      return []
    }
  });

  useEffect(() => {
    localStorage.setItem("favoriteRecipeIDs", JSON.stringify(favoriteRecipes));
  }, [favoriteRecipes]);

  return {favoriteRecipes, setFavoriteRecipes}
}

export default useLocalStorage;
