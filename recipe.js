import { fetchRecipeAndFindOne, displaySingleRecipe, fetchRecipes, displayRecipes } from "./utils.js";

const recipeDetailsEl = document.getElementById("recipeDetails");
const recipeTitleSpan = document.getElementById("recipeTitle");
const moreRecipesListEl = document.getElementById("moreRecipesList");

const init = async () => {
    const recipe = await fetchRecipeAndFindOne(recipeDetailsEl);
    if(recipe === undefined) {
      return;
    }
    displaySingleRecipe(recipe, recipeDetailsEl, recipeTitleSpan);

    const currentId = recipe.id;
    const allRecipes = await fetchRecipes(moreRecipesListEl);
    let filterRecipes = allRecipes.filter(recipe => recipe.id!==currentId);
    let filterRecipes2 = filterRecipes.sort(() => Math.random() - 0.5).slice(0, 3);

    displayRecipes(filterRecipes2, moreRecipesListEl);
   
    
}

if(recipeDetailsEl) {
  init();
}
