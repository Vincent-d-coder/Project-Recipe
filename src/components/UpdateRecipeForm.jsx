import { useState } from "react";

function UpdateRecipeForm({ recipe, updateRecipe }) {
  // Copy the recipe into form state ONCE (no useEffect needed)
  const [form, setForm] = useState({ ...recipe });

  // Update text fields
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Handle image upload
  const handleImage = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setForm((prev) => ({ ...prev, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  // Submit changes
  const handleSubmit = (e) => {
    e.preventDefault();
    updateRecipe(form);
  };

  return (
    <form onSubmit={handleSubmit} className="card">
      <h3>Edit Recipe</h3>

      <label>Title</label>
      <input
        name="title"
        value={form.title}
        onChange={handleChange}
      />

      <label>Category</label>
      <input
        name="category"
        value={form.category}
        onChange={handleChange}
      />

      <label>Difficulty</label>
      <select
        name="difficulty"
        value={form.difficulty}
        onChange={handleChange}
      >
        <option>Very Easy</option>
        <option>Easy</option>
        <option>Medium</option>
        <option>Hard</option>
      </select>

      <label>Change Image</label>
      <input type="file" accept="image/*" onChange={handleImage} />

      {form.image && (
        <img
          src={form.image}
          width="150"
          style={{ marginTop: 10, borderRadius: 8 }}
        />
      )}

      <label>Ingredients</label>
      <textarea
        name="ingredients"
        value={form.ingredients}
        onChange={handleChange}
      />

      <label>Instructions</label>
      <textarea
        name="instructions"
        value={form.instructions}
        onChange={handleChange}
      />

      <button className="btn-edit" style={{ marginTop: 10 }}>
        Save Changes
      </button>
    </form>
  );
}

export default UpdateRecipeForm;
