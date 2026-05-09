import { Link, useParams } from "react-router";
import { recipes } from "../data/recipes";

export default function RecipeDetail() {
  const { id } = useParams();

  const recipe = recipes.find((item) => item.id === id);

  if (!recipe) {
    return (
      <div>
        <h1>Recipe Not Found</h1>

        <Link className="button" to="/gallery">
          Back to Gallery
        </Link>
      </div>
    );
  }

  return (
    <div className="details">
      <img src={recipe.image} alt={recipe.title} />

      <h1>{recipe.title}</h1>

      <h2>Cooking Instructions</h2>

      <p>This is a placeholder for cooking instructions.</p>

      <Link className="button" to="/gallery">
        Back to Gallery
      </Link>
    </div>
  );
}