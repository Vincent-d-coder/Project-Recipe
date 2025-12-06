import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import recipesData from './data/recipes';

import Dashboard from './pages/Dashboard';
import RecipeDetails from './pages/RecipeDetails';
import About from './pages/About';
import NotFound from './pages/NotFound';

function App() {
  const [recipes, setRecipes] = useState(recipesData);

  const addRecipe = (recipe) => {
    const id = crypto.randomUUID();// generates a unique id  for each recipe
    //addRecipe takes a recipe, gives it an ID, and adds it to the recipe list.”
    setRecipes(prev => [...prev, { ...recipe, id }]);// spread operatortake the prev and
    //copy it into  a new array
  };

  const updateRecipe = (updated) => {
    setRecipes(prev => prev.map(r => (r.id === updated.id ? updated : r))); 
    //if yes update it if no keep it unchanged
  };

  const deleteRecipe = (id) => {
    setRecipes(prev => prev.filter(r => r.id !== id));
    //r.id !== id- means keep this recipe if its id is not the deleted id
    //filter creates a new arry that only includes items that pass the condition above
    //This means:loop through each recipe r:check if its id is 
    // NOT equal to the one we want to delete
    // keep all recipes EXCEPT the deleted one
 
  };

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route
          path="/"
          element={
            <Dashboard recipes={recipes} addRecipe={addRecipe} deleteRecipe={deleteRecipe} />
          }
        />
        <Route
          path="/recipe/:recipeId"
          element={
            <RecipeDetails
              recipes={recipes}
              updateRecipe={updateRecipe}
              deleteRecipe={deleteRecipe}
            />
          }
        />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
