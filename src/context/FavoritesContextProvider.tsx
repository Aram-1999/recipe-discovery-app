import useLocalStorage from "../custom_hooks/useLocalStorage";
import { FavoritesContext } from "./FavoritesContext";
import type { FavoriteRecipes } from "../custom_hooks/useLocalStorage";

interface ProviderType {
    children: React.ReactNode;
}

function FavoriteContextProvider ({children}: ProviderType) {
    const {favoriteRecipes, setFavoriteRecipes} = useLocalStorage();

    const addFavorites = ({id, title, image}: FavoriteRecipes ) => {
        setFavoriteRecipes(prev => {
            if (prev) {
                return [...prev, {id, title, image}]
            } else {
                return [{id,title,image}]
            }
        })
    }
    const removeFavorites = (id: string) => {
        setFavoriteRecipes(prev => {
            if (prev) {
                return prev.filter(recipe => recipe.id !== id)
            } else {
                return []
            }
            })
    }
    const hasRecipe = (id: string) => {
        if (favoriteRecipes.filter(recipe => recipe.id === id).length > 0) {
            return true;
        } else {
            return false;
        }
    }

    return (
        <FavoritesContext.Provider value={{favoriteRecipes, addFavorites, removeFavorites, hasRecipe}}>
            {children}
        </FavoritesContext.Provider>
    )
}

export default FavoriteContextProvider