import { Link } from "react-router";
import { recipes } from "../data/recipes";

export default function Gallery() {
  return (
    <div>
      <h1>Recipe Gallery</h1>

      <div className="grid">
        {recipes.map((recipe) => (
          <Link
            key={recipe.id}
            className="card"
            to={`/recipe/${recipe.id}`}
          >
            <img src={recipe.image} alt={recipe.title} />

            <h3>{recipe.title}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
}