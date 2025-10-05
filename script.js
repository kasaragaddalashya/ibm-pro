let currentView = 'input';
let ingredients = [];
let recipes = [];
let selectedRecipeId = null;

// DOM elements
const inputView = document.getElementById('inputView');
const searchView = document.getElementById('searchView');
const detailView = document.getElementById('detailView');
const logo = document.getElementById('logo');
const newSearchBtn = document.getElementById('newSearchBtn');
const newSearchBtn2 = document.getElementById('newSearchBtn2');
const ingredientForm = document.getElementById('ingredientForm');
const ingredientField = document.getElementById('ingredientField');
const ingredientTags = document.getElementById('ingredientTags');
const findRecipesBtn = document.getElementById('findRecipesBtn');
const refreshBtn = document.getElementById('refreshBtn');
const backBtn = document.getElementById('backBtn');
const searchDescription = document.getElementById('searchDescription');
const selectedIngredients = document.getElementById('selectedIngredients');
const loadingSearch = document.getElementById('loadingSearch');
const loadingDetail = document.getElementById('loadingDetail');
const recipeGrid = document.getElementById('recipeGrid');
const recipeDetail = document.getElementById('recipeDetail');

// Mock recipe data
const mockRecipes = [
    {
        id: 1,
        title: "Mediterranean Chicken Bowl",
        image: "images/img1.jpeg",
        readyInMinutes: 25,
        servings: 4,
        summary: "A fresh and healthy Mediterranean-inspired chicken bowl with vibrant vegetables and herbs.",
        instructions: `1. Season chicken breast with Mediterranean herbs and olive oil.
2. Heat a large skillet over medium-high heat and cook chicken until golden brown.
3. Prepare vegetables by chopping tomatoes, cucumbers, and red onion.
4. Cook quinoa according to package instructions.
5. Assemble bowls with quinoa, chicken, vegetables, and feta cheese.
6. Drizzle with olive oil and lemon juice before serving.`,
        extendedIngredients: [
            { id: 1, name: "chicken breast", amount: 1, unit: "lb" },
            { id: 2, name: "quinoa", amount: 1, unit: "cup" },
            { id: 3, name: "cherry tomatoes", amount: 1, unit: "cup" },
            { id: 4, name: "cucumber", amount: 1, unit: "large" },
            { id: 5, name: "feta cheese", amount: 0.5, unit: "cup" },
            { id: 6, name: "olive oil", amount: 3, unit: "tbsp" },
            { id: 7, name: "lemon juice", amount: 2, unit: "tbsp" }
        ]
    },
    {
        id: 2,
        title: "Fresh Garden Pasta",
        image: "images/img2.jpeg",
        readyInMinutes: 20,
        servings: 3,
        summary: "Light and fresh pasta dish loaded with seasonal garden vegetables and herbs.",
        instructions: `1. Cook pasta according to package directions until al dente.
2. Heat olive oil in a large pan over medium heat.
3. Add garlic and cook until fragrant, about 1 minute.
4. Add zucchini, bell peppers, and cherry tomatoes to the pan.
5. Cook vegetables until tender, about 5-7 minutes.
6. Toss cooked pasta with vegetables and fresh basil.
7. Season with salt, pepper, and parmesan cheese.`,
        extendedIngredients: [
            { id: 1, name: "pasta", amount: 12, unit: "oz" },
            { id: 2, name: "zucchini", amount: 2, unit: "medium" },
            { id: 3, name: "bell peppers", amount: 2, unit: "large" },
            { id: 4, name: "cherry tomatoes", amount: 1, unit: "cup" },
            { id: 5, name: "garlic", amount: 3, unit: "cloves" },
            { id: 6, name: "olive oil", amount: 3, unit: "tbsp" },
            { id: 7, name: "fresh basil", amount: 0.25, unit: "cup" }
        ] 
    },
    {
        id: 3,
        title: "Hearty Vegetable Stir Fry",
        image: "images/img3.jpeg",
        readyInMinutes: 15,
        servings: 2,
        summary: "Quick and nutritious stir fry packed with colorful vegetables and Asian flavors.",
        instructions: `1. Heat oil in a large wok or skillet over high heat.
2. Add garlic and ginger, stir-fry for 30 seconds.
3. Add harder vegetables like carrots and broccoli first.
4. Stir-fry for 3-4 minutes until vegetables start to soften.
5. Add softer vegetables like bell peppers and snap peas.
6. Mix soy sauce, sesame oil, and honey in a small bowl.
7. Pour sauce over vegetables and toss to coat.
8. Serve immediately over rice.`,
        extendedIngredients: [
            { id: 1, name: "mixed vegetables", amount: 4, unit: "cups" },
            { id: 2, name: "garlic", amount: 2, unit: "cloves" },
            { id: 3, name: "ginger", amount: 1, unit: "tbsp" },
            { id: 4, name: "soy sauce", amount: 3, unit: "tbsp" },
            { id: 5, name: "sesame oil", amount: 1, unit: "tbsp" },
            { id: 6, name: "vegetable oil", amount: 2, unit: "tbsp" },
            { id: 7, name: "honey", amount: 1, unit: "tbsp" }
        ]
    },
    {
        id: 4,
        title: "Tomato Sandwich",
        image: "images/img4.jpeg",
        readyInMinutes: 10,
        servings: 1,
        summary: "A quick and easy sandwich with fresh tomatoes.",
        instructions: `1. Slice fresh tomatoes.
2. Spread butter on bread.
3. Add tomato slices, sprinkle with salt and pepper.
4. Close sandwich and enjoy.`,
        extendedIngredients: [
            { id: 1, name: "bread slices", amount: 2, unit: "" },
            { id: 2, name: "tomato", amount: 1, unit: "medium" },
            { id: 3, name: "butter", amount: 1, unit: "tbsp" },
            { id: 4, name: "salt & pepper", amount: 1, unit: "pinch" }
        ]
    },
    {
        id: 5,
        title: "Simple Fried Rice",
        image: "images/img5.jpeg",
        readyInMinutes: 15,
        servings: 2,
        summary: "Quick fried rice with basic vegetables.",
        instructions: `1. Heat oil in a pan.
2. Add chopped onion and vegetables.
3. Stir-fry for 3 minutes.
4. Add cooked rice, soy sauce, and mix well.
5. Serve hot.`,
        extendedIngredients: [
            { id: 1, name: "cooked rice", amount: 2, unit: "cups" },
            { id: 2, name: "onion", amount: 1, unit: "small" },
            { id: 3, name: "mixed vegetables", amount: 1, unit: "cup" },
            { id: 4, name: "soy sauce", amount: 2, unit: "tbsp" },
            { id: 5, name: "oil", amount: 1, unit: "tbsp" }
        ]
    },
    {
        id: 6,
        title: "Masala Omelette",
        image: "images/img6.jpeg",
        readyInMinutes: 10,
        servings: 1,
        summary: "An Indian-style spiced omelette.",
        instructions: `1. Beat eggs with salt, onion, tomato, and chili.
2. Heat oil in a pan.
3. Pour the mixture and cook both sides.
4. Serve with bread or rice.`,
        extendedIngredients: [
            { id: 1, name: "eggs", amount: 2, unit: "" },
            { id: 2, name: "onion", amount: 2, unit: "tbsp (chopped)" },
            { id: 3, name: "tomato", amount: 2, unit: "tbsp (chopped)" },
            { id: 4, name: "green chili", amount: 1, unit: "small" },
            { id: 5, name: "oil", amount: 1, unit: "tsp" },
            { id: 6, name: "salt", amount: 1, unit: "pinch" }
        ]
    }
];

// Utility functions
function showView(viewName) {
    inputView.classList.add('hidden');
    searchView.classList.add('hidden');
    detailView.classList.add('hidden');
    
    switch(viewName) {
        case 'input':
            inputView.classList.remove('hidden');
            newSearchBtn.classList.add('hidden');
            break;
        case 'search':
            searchView.classList.remove('hidden');
            newSearchBtn.classList.remove('hidden');
            break;
        case 'detail':
            detailView.classList.remove('hidden');
            newSearchBtn.classList.remove('hidden');
            break;
    }
    currentView = viewName;
}

function updateIngredientTags() {
    if (ingredients.length === 0) {
        ingredientTags.classList.add('hidden');
        findRecipesBtn.classList.add('hidden');
        return;
    }
    
    ingredientTags.classList.remove('hidden');
    findRecipesBtn.classList.remove('hidden');
    
    ingredientTags.innerHTML = ingredients.map(ingredient => `
        <span class="ingredient-tag">
            ${ingredient}
            <button class="remove-btn" onclick="removeIngredient('${ingredient}')">×</button>
        </span>
    `).join('');
    
    const count = ingredients.length;
    findRecipesBtn.textContent = `Find Recipes (${count} ingredient${count !== 1 ? 's' : ''})`;
}

function addIngredient(ingredient) {
    const trimmed = ingredient.trim().toLowerCase();
    if (trimmed && !ingredients.includes(trimmed)) {
        ingredients.push(trimmed);
        updateIngredientTags();
        ingredientField.value = '';
    }
}

function removeIngredient(ingredient) {
    ingredients = ingredients.filter(i => i !== ingredient);
    updateIngredientTags();
}
function calculateRecipeMatches(recipe) {
    const recipeIngredients = recipe.extendedIngredients.map(i => i.name.toLowerCase().trim());
    let usedCount = 0;

    ingredients.forEach(userIng => {
        const input = userIng.toLowerCase().trim();
        if (recipeIngredients.some(ing => ing.includes(input) || input.includes(ing))) {
            usedCount++;
        }
    });

    const missedCount = recipeIngredients.length - usedCount;
    return { usedCount, missedCount };
}



function searchRecipes() {
    loadingSearch.classList.remove('hidden');
    recipeGrid.innerHTML = '';

    setTimeout(() => {
        recipes = mockRecipes
            .map(recipe => {
                const { usedCount, missedCount } = calculateRecipeMatches(recipe);
                return { ...recipe, usedIngredientCount: usedCount, missedIngredientCount: missedCount };
            })
            .filter(r => r.usedIngredientCount > 0)   // ✅ only matching recipes
            .sort((a, b) => b.usedIngredientCount - a.usedIngredientCount);

        if (recipes.length === 0) {
            recipeGrid.innerHTML = `<p style="text-align:center; color:#666;">❌ No matching recipes found.</p>`;
        } else {
            displayRecipes();
        }

        loadingSearch.classList.add('hidden');
    }, 800);
}


function displayRecipes() {
    recipeGrid.innerHTML = recipes.map(recipe => `
        <div class="recipe-card" onclick="selectRecipe(${recipe.id})">
            <img src="${recipe.image}" alt="${recipe.title}" class="recipe-image">
            <div class="recipe-content">
                <h3 class="recipe-title">${recipe.title}</h3>
                <div class="recipe-meta">
                    <div class="recipe-stats">
                        <span class="stat">🕐 ${recipe.readyInMinutes} min</span>
                        <span class="stat">👥 ${recipe.servings}</span>
                    </div>
                    <div class="match-info">
                        ${recipe.usedIngredientCount}/${recipe.usedIngredientCount + recipe.missedIngredientCount} ingredients
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function selectRecipe(recipeId) {
    selectedRecipeId = recipeId;
    loadRecipeDetail();
    showView('detail');
}

function loadRecipeDetail() {
    loadingDetail.classList.remove('hidden');
    recipeDetail.innerHTML = '';
    
    // Simulate API delay
    setTimeout(() => {
        const recipe = mockRecipes.find(r => r.id === selectedRecipeId);
        if (recipe) {
            displayRecipeDetail(recipe);
        }
        loadingDetail.classList.add('hidden');
    }, 500);
}

function displayRecipeDetail(recipe) {
    recipeDetail.innerHTML = `
        <img src="${recipe.image}" alt="${recipe.title}" class="detail-image">
        <div class="detail-content">
            <h1 class="detail-title">${recipe.title}</h1>
            <div class="detail-meta">
                <span>🕐 ${recipe.readyInMinutes} minutes</span>
                <span>👥 ${recipe.servings} servings</span>
            </div>
            <p class="detail-summary">${recipe.summary}</p>
            
            <div class="detail-section">
                <h3>Ingredients</h3>
                <div class="ingredients-list">
                    ${recipe.extendedIngredients.map(ingredient => `
                        <div class="ingredient-item">
                            <span class="ingredient-name">${ingredient.name}</span>
                            <span class="ingredient-amount">${ingredient.amount} ${ingredient.unit}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="section-divider"></div>
            
            <div class="detail-section">
                <h3>Instructions</h3>
                <div class="instructions">
                    ${recipe.instructions.split('\n').map(step => `<p>${step}</p>`).join('')}
                </div>
            </div>
            
            <div class="section-divider"></div>
            
            <div class="text-center">
                <a href="https://example.com/recipe/${recipe.id}" target="_blank" rel="noopener noreferrer" class="external-link">
                    🔗 View Original Recipe
                </a>
            </div>
        </div>
    `;
}

function updateSearchView() {
    searchDescription.textContent = `Based on your ${ingredients.length} ingredient${ingredients.length !== 1 ? 's' : ''}`;
    selectedIngredients.innerHTML = ingredients.map(ingredient => `
        <span class="selected-ingredient">${ingredient}</span>
    `).join('');
}

function handleNewSearch() {
    ingredients = [];
    recipes = [];
    selectedRecipeId = null;
    updateIngredientTags();
    showView('input');
}

function handleFindRecipes() {
    if (ingredients.length > 0) {
        updateSearchView();
        showView('search');
        searchRecipes();
    }
}

function handleBackToSearch() {
    showView('search');
}

// Event listeners
ingredientForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const ingredient = ingredientField.value.trim();
    if (ingredient) {
        addIngredient(ingredient);
    }
});

findRecipesBtn.addEventListener('click', handleFindRecipes);
logo.addEventListener('click', handleNewSearch);
newSearchBtn.addEventListener('click', handleNewSearch);
newSearchBtn2.addEventListener('click', handleNewSearch);
refreshBtn.addEventListener('click', searchRecipes);
backBtn.addEventListener('click', handleBackToSearch);

// Initialize app
showView('input');
