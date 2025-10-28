
async function getRecipes() {
  let res = await fetch('https://dummyjson.com/recipes')
  let data = await res.json()
  return data.recipes
}
export { getRecipes }

async function getRecipeById(id) {
    const res = await fetch(`https://dummyjson.com/recipes/${id}`)
    const data = await res.json()
    return data
}
export { getRecipeById }
