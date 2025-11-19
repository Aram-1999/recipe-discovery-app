import { Routes, Route } from "react-router-dom";
import HomePage from "../Pages/HomePage";
import CategoryPage from "../Pages/CategoryPage";
import RecipeDetailPage from "../Pages/RecipeDetailPage";
import FavoritesPage from "../Pages/FavoritesPage";
import SearchResultPage from "../Pages/SearchResultPage";
import PageNotFound from "../Pages/PageNotFound";

function RoutesComponent() {


    return (
        <Routes>
            <Route path='/' element={<HomePage />}/>
            <Route path='/category/:categoryName' element={<CategoryPage />} />
            <Route path='/recipe/:recipeId' element={<RecipeDetailPage />}/>
            <Route path='/favorites' element={<FavoritesPage />} />
            <Route path='/search' element={<SearchResultPage />} />
            <Route path='*' element={<PageNotFound />} />
        </Routes>
    )
}

export default RoutesComponent