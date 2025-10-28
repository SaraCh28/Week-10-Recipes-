import MyCard from '@/components/MyCard'
import { getRecipes } from '@/data/data'


import React from 'react'

export default async function Page() {
  const recipes = await getRecipes()

  return (
    <div className='bg-white grid grid-cols-3 px-[15px] p-4 min-h-screen'>
      {recipes.map((recipe) => (
        <MyCard
          key={recipe.id}
          id={recipe.id}
          image={recipe.image}
          title={recipe.name}
        />
      ))}
    </div>
  )
}
