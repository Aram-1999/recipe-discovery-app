interface RecipeCardProps {
  title: string | null;
  image: string | null;
}

function RecipeCard({ title, image }: RecipeCardProps) {
  return (
    <div>
      <h3 className="text-2xl font-semibold m-2">{title}</h3>
      {image && (
        <img
          className="w-48 mx-auto p-3"
          src={image}
          alt={`An image of ${image}`}
        />
      )}
    </div>
  );
}

export default RecipeCard;
