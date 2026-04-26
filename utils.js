const url = "./data.json";

// Initial fetch of recipes
const fetchRecipes = async (targetElement) => {
    if(!targetElement) return [];
    // first/initial stage of loading
    targetElement.innerHTML = `<li>Loading...</li>`;
    try {
        // second possible stage SUCCESS, recipes are fetched
        const resp = await fetch(url);
        const recipes = await resp.json();
        return recipes; 
    } catch (error) {
        console.error(error);
        targetElement.innerHTML = `<li>Ooops! There was an error.</li>`;
        return [];
    }
}

const displayRecipes = (list, targetElement) => {
    const recipesList = list.map(recipe => {
        const {id, title, overview, servings, prepMinutes, cookMinutes} = recipe;
        const {large, small} = recipe.image;
        return `<li class="recipes-list-item">
          <article class="recipe-card">
          <picture>
            <source srcset="${large}" media="(min-width: 768px)">
            <img src="${small}" alt="${title}" class="recipe-card-img">
          </picture>
            <div class="recipe-card-content">
              <h3 class="recipe-card-title">${title}</h3>
              <p class="recipe-lead">${overview}</p>
              <ul class="info-grid">
                <li class="info-grid-item">
                  <img src="./assets/images/icon-servings.svg" alt="">
                  <p>Servings: <span>${servings}</span></p>
                </li>
                 <li class="info-grid-item">
                  <img src="./assets/images/icon-prep-time.svg" alt="">
                  <p>Prep: <span>${prepMinutes}</span> min(s)</p>
                </li>
                 <li class="info-grid-item">
                  <img src="./assets/images/icon-cook-time.svg" alt="">
                  <p>Cook: <span>${cookMinutes}</span> min(s)</p>
                </li>
              </ul>
              <a href="recipe.html?id=${id}" class="card-btn-link">View recipe</a>
            </div>
          </article>
        </li>`
    }).join("");
    targetElement.innerHTML = recipesList;
}

// Initial fetch of recipes and finding the one by ID
const fetchRecipeAndFindOne = async (targetElement) => {
    if(!targetElement) return undefined;
    // first/initial stage of loading
    targetElement.innerHTML = `<p>Loading...</p>`;
    try {
         // pull out id of specific object
        const params = new URLSearchParams(window.location.search);
        const id = +params.get("id");
        
        // second possible stage SUCCESS, recipes are fetched
        const resp = await fetch(url);
        const recipes = await resp.json();

        const singleRecipe = recipes.find(function(recipe) {
            return recipe.id === id;
        });

        if(singleRecipe === undefined) {
            targetElement.innerHTML = `<p>Sorry, we could not find recipe!</p>`
            return;
        } 
        return singleRecipe; 
        
    } catch (error) {
        console.error(error);
        if(targetElement) {
          targetElement.innerHTML = `<p>Ooops! There was an error.</p>`;
        }
        return undefined;
    }
}

const displaySingleRecipe = (recipe, targetElement, recipeSpan) => {
    const {title, overview, servings, prepMinutes, cookMinutes, ingredients,instructions} = recipe;
    const {small, large} = recipe.image;
    document.title = title;
    if(recipeSpan) {
        recipeSpan.textContent = title;
    }
    
    const ingredientsListLoop = ingredients.map(ingredient => {
        return `<li class="list-item">
                <div class="exist-icon-wrapper">
                  <img src="./assets/images/icon-bullet-point.svg" alt="bullet point icon">
                </div>
                <p>${ingredient}</p>
              </li>`
    }).join("");

    const instructionsListLoop = instructions.map(instruction => {
        return `<li class="list-item">
                <div class="exist-icon-wrapper">
                  <img src="./assets/images/icon-bullet-point.svg" alt="bullet point icon">
                </div>
                <p>${instruction}</p>
              </li>`
    }).join("");

    targetElement.innerHTML = `
        <picture>
          <source srcset="${large}" media="(min-width: 768px)">
          <img src="${small}" alt="${title}" class="single-recipe-img">
        </picture>
        <div class="recipe-content-wrapper">
            <h1 class="page-title single-recipe-title">
           ${title}
          </h1>
          <p class="lead-text">${overview}</p>
          <ul class="info-grid">
              <li class="single-recipe-info-grid-item">
                <img src="./assets/images/icon-servings.svg" alt="">
                <p>Servings: <span>${servings}</span></p>
              </li>
                <li class="single-recipe-info-grid-item">
                <img src="./assets/images/icon-prep-time.svg" alt="">
                <p>Prep: <span>${prepMinutes}</span> mins</p>
              </li>
                <li class="single-recipe-info-grid-item">
                <img src="./assets/images/icon-cook-time.svg" alt="">
                <p>Cook: <span>${cookMinutes}</span> mins</p>
              </li>
          </ul>
          <div class="ingredients">
            <h3 class="recipe-section-title">Ingredients:</h3>
            <ul class="ingredients-list">
              ${ingredientsListLoop}
            </ul>
          </div>
          <div class="instructions">
            <h3 class="recipe-section-title">Instructions:</h3>
            <ul class="instruction-list">
              ${instructionsListLoop}
            </ul>
          </div>
        </div>
    `
}

export {fetchRecipes, displayRecipes, fetchRecipeAndFindOne, displaySingleRecipe}