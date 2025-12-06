import { useParams, Link, useNavigate } from 'react-router-dom';
import UpdateRecipeForm from '../components/UpdateRecipeForm';

function RecipeDetails({ recipes, updateRecipe, deleteRecipe }) {
  const { recipeId } = useParams();
  const navigate = useNavigate();

  const recipe = recipes.find(r => r.id === recipeId);

  if (!recipe) return <h2>Recipe not found</h2>;

  const handleDelete = () => {
    deleteRecipe(recipe.id);
    navigate("/");
  };

  return (
    <div>
      <h2>{recipe.title}</h2>

      {recipe.image && (
        <img
          src={recipe.image}
          style={{ width: "100%", maxWidth: "500px", margin: "10px 0" }}
        />
      )}

      <p><strong>Category:</strong> {recipe.category}</p>
      <p><strong>Difficulty:</strong> {recipe.difficulty}</p>

      <h3>Ingredients</h3>
      <p>{recipe.ingredients}</p>

      <h3>Instructions</h3>
      <p>{recipe.instructions}</p>

      <button className="btn-danger" onClick={handleDelete}>
        Delete
      </button>

      <hr style={{ margin: "20px 0" }} />

      <UpdateRecipeForm recipe={recipe} updateRecipe={updateRecipe} />

      <Link to="/" style={{ display: "inline-block", marginTop: "20px" }}>
        ← Back to Recipes
      </Link>
    </div>
  );
}

export default RecipeDetails;
