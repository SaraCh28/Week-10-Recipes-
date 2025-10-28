import { getRecipeById } from "@/data/data";
import Link from "next/link";
import React from "react";

export default async function DetailPage({ params }) {
    params = await params;
  let { id } = params;
  const recipe = await getRecipeById(id);


  return (

    <div className="bg-white min-h-screen p-10 m-2 text-black">

      {/* Image */}
      <img
        src={recipe.image}
        alt={recipe.name}
        className="w-[90vw]  h-[400px] object-cover rounded-md shadow-lg mb-8"
      />

      {/* Go Back Button */}
      <div className="flex justify-end mb-6">
        <Link
          href="/"
          className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition"
        >
          Go Back
        </Link>
      </div>

      {/* Recipe Title */}
      <h2 className="text-3xl font-semibold mb-4">{recipe.name}</h2>

      {/* Ingredients */}
      <div className="m-6">
        <h3 className="text-xl font-semibold mb-2">Ingredients</h3>
        <ul className="list-disc  list-inside space-y-1 text-gray-700">
          {recipe.ingredients?.map((ingredient, index) => (
            <li key={index}>{ingredient}</li>
          ))}
        </ul>
      </div>

      {/* Instructions */}
      <div>
        <h3 className="text-xl font-semibold mb-2">Instructions</h3>
        <ul className="list-disc list-inside space-y-1 text-gray-700">
          {recipe.instructions?.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
