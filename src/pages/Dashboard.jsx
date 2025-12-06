import CreateRecipeForm from '../components/CreateRecipeForm';
import RecipeList from '../components/RecipeList';

function Dashboard({ recipes, addRecipe, deleteRecipe }) {
  return (
    <>
      <CreateRecipeForm addRecipe={addRecipe} />
      <RecipeList recipes={recipes} deleteRecipe={deleteRecipe} />
    </>
  );
}

export default Dashboard;
