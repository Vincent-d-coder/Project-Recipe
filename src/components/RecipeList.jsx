import RecipeCard from "./RecipeCard";

//props{an array of all recipes and a function passed down from the parent to delete a recipe}
//this is just to display all recipes
function RecipeList({ recipes, deleteRecipe }) {
    //check if recipes array is empty.
    //!recipes.length is True when recipes.length is 0
    //so if there are not recipes it returns that message
  if (!recipes.length) {
    return <p>No recipes yet. Add one above.</p>;
  }

  return (
    //css grid layout
    <div className="grid">
    
      {recipes.map(recipe => (
        <RecipeCard key={recipe.id} recipe={recipe} deleteRecipe={deleteRecipe} />
      ))}
    </div>
  );
}

export default RecipeList;
//recipe={recipe}
//Pass the entire recipe object
//So the RecipeCard can display title etc.
/*RecipeList receives the list of recipes and 
the delete function from its parent component.
If the list is empty, it shows a message.
If the list has items, it loops over the recipes 
using .map() and generates a RecipeCard for each one.
Each RecipeCard gets its recipe data and the 
delete function as props so it can display the recipe and allow the user to delete it.*/
//.map loops over the recipes array.
        //For each recipe in the list, it returns a RecipeCard component.