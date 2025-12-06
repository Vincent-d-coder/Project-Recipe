import { Link } from 'react-router-dom';
//Link is used instead of <a> because it changes pages without refreshing the website.
//It allows me to navigate to /recipe/:id.


//this function gets 2 props
//recipe is an object containing title category difficulty id and image
function RecipeCard({ recipe, deleteRecipe }) {
  const isEasy = recipe.difficulty === "Easy" || recipe.difficulty === "Very Easy";
  //conditional rendering above
  //if difficulty is easy - if yes return true, if no return false and same condition
  //for very easy

  return (
    <div className="card">
      {recipe.image && (
        <img
          src={recipe.image}
          alt={recipe.title}
          style={{ width: "100%", borderRadius: "8px", marginBottom: "8px" }}
        />
      )}

      <h3>{recipe.title}</h3>
      <p><strong>Category:</strong> {recipe.category}</p>
      <p><strong>Difficulty:</strong> {recipe.difficulty}</p>

      <p>
        {isEasy ? "✔️ Easy recipe" : "🔥 Hard recipe"}
      </p>

      <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
        <Link className="btn-primary" to={`/recipe/${recipe.id}`}>see details</Link>
        <button className="btn-danger" onClick={() => deleteRecipe(recipe.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default RecipeCard;
