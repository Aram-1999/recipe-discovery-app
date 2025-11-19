import { createContext } from "react";
import type { FavoriteRecipes } from "../custom_hooks/useLocalStorage";
interface ContextType {
  favoriteRecipes: FavoriteRecipes[];
  addFavorites: ({id, title, image}: FavoriteRecipes) => void;
  removeFavorites: (id: string) => void;
  hasRecipe: (id: string) => boolean;
}

export const FavoritesContext = createContext<ContextType>({
  favoriteRecipes: [],
  addFavorites: (recipe) => {
    console.log(recipe);
  },
  removeFavorites: (id) => {
    console.log(`Removed recipe with ${id}`);
  },
  hasRecipe: (id) => {
    console.log(`checking for id: ${id}`);
    return false;
  },
});
