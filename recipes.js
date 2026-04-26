import { fetchRecipes, displayRecipes } from "./utils.js";
const toggleButtons = document.querySelectorAll(".dropdown-toggle-btn");
const dropdownLists = document.querySelectorAll(".dropdown");
const recipesListEl = document.getElementById("recipesList");
const filterFormEl = document.getElementById("recipesForm");
const clearBtns = document.querySelectorAll(".clear-btn");

let recipes = [];
let selectedPrepValue = "";
let selectedCookValue = "";

const init = async () => {
    recipes = await fetchRecipes(recipesListEl);
    displayRecipes(recipes, recipesListEl);
};

if(recipesListEl) {
  init();
}

// General filter function on any select or input
const applyFilter = () => {
    // read values from input and select
    const searchEl = document.getElementById("searchTerm");
    if(!searchEl) return;
    const inputSearchEl = searchEl.value.toLowerCase();

    // filter
        let results = recipes.filter(recipe => {
          
            const timeValue = selectedCookValue;
            const prepValue = selectedPrepValue;
            
            const prepMatches = prepValue === "" || recipe.prepMinutes <= +prepValue;
            const cookMatches = timeValue === "" || recipe.cookMinutes <= +timeValue;

            return (recipe.title.toLowerCase().includes(inputSearchEl) || recipe.ingredients.some(item => item.toLowerCase().includes(inputSearchEl))) && (prepMatches) && (cookMatches); 
        });


    displayRecipes(results, recipesListEl);
}

const closeAllDropdowns = () => {
    toggleButtons.forEach(btn => {
        btn.setAttribute('aria-expanded', String(false));
        btn.nextElementSibling.hidden = true;
    });
};

toggleButtons.forEach(btn => {
    btn.addEventListener("click", () => {
    const isExpanded = btn.getAttribute('aria-expanded') === 'true';
    closeAllDropdowns();
    if(!isExpanded) {
      btn.setAttribute('aria-expanded', String(true));
      btn.nextElementSibling.hidden = false; 
    }
 });
});

dropdownLists.forEach(list => {
  list.addEventListener("click", function(e) {
  const listElement = e.target.closest("li");
 
  if(listElement) {
      const filterName = listElement.parentElement.dataset.filter;
      const filterValue = listElement.dataset.value;
      if(!filterValue) return;
      
      if(filterName === "prepTime") {
        selectedPrepValue = filterValue;
      }
      if(filterName === "cookTime") {
        selectedCookValue = filterValue;
      }

      // update button text
      const button = listElement.parentElement.previousElementSibling;
      button.innerHTML = `<span>${filterValue} minutes</span><span><img src="./assets/images/icon-chevron-down.svg" alt=""></span>`;
    //   closeAllDropdowns();
      applyFilter();
    }
  })
});

if(filterFormEl) {
  filterFormEl.addEventListener("input", applyFilter);
}

clearBtns.forEach(btn => {
  btn.addEventListener("click", function(e) {
      e.stopPropagation();
      const btnId = btn.dataset.id;

      const dropdownBtn = btn.parentElement.parentElement.previousElementSibling;

      dropdownBtn.innerHTML = btnId === "prepTime" ? `<span>Max Prep Time</span><span><img src="./assets/images/icon-chevron-down.svg" alt=""></span>` : `<span>Max Cook Time</span><span><img src="./assets/images/icon-chevron-down.svg" alt=""></span>`;

      btnId === "prepTime" ? selectedPrepValue = "" : selectedCookValue = "";

      applyFilter();
      closeAllDropdowns();
  });
});

window.addEventListener("click", function(e) {
    const customSelects = document.querySelectorAll(".custom-select");
    const isInsideElement = [...customSelects].some(element => {
      return element.contains(e.target);
    })

    if(!isInsideElement) {
      closeAllDropdowns();
    }
});

document.addEventListener("keydown", function(e) {
    if(e.key === "Escape") {
        closeAllDropdowns();
    }

    if(e.key === "Enter") {
        const focusedEl = document.activeElement;
        
        if(focusedEl.tagName === "LI") {
            focusedEl.click();
        }
    }
});