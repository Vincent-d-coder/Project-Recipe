import { useState } from 'react';

function CreateRecipeForm({ addRecipe }) {
  const [form, setForm] = useState({
    title: "",
    category: "",
    difficulty: "Easy",
    image: "",
    ingredients: "",
    instructions: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleImage = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();

    reader.onloadend = () => {
      setForm(prev => ({ ...prev, image: reader.result }));
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addRecipe(form);
    setForm({
      title: "",
      category: "",
      difficulty: "Easy",
      image: "",
      ingredients: "",
      instructions: ""
    });
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h3>Add a Recipe</h3>

      <label>Title</label>
      <input name="title" value={form.title} onChange={handleChange} required />

      <label>Category</label>
      <input name="category" value={form.category} onChange={handleChange} />

      <label>Difficulty</label>
      <select name="difficulty" value={form.difficulty} onChange={handleChange}>
        <option>Very Easy</option>
        <option>Easy</option>
        <option>Medium</option>
        <option>Hard</option>
      </select>

      <label>Image</label>
      <input type="file" accept="image/*" onChange={handleImage} />

      {form.image && (
        <img
          src={form.image}
          style={{ width: "100%", marginTop: "10px", borderRadius: "8px" }}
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

      <button className="btn-primary" style={{ marginTop: "10px" }}>
        Add Recipe
      </button>
    </form>
  );
}

export default CreateRecipeForm;
