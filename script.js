let recipes = [
  {
    id: crypto.randomUUID(),
    name: "Omelett",
    category: "Desayuno",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1200&q=85",
    time: "10 min",
    difficulty: "Fácil",
    icon: "🍳",
    ingredients: [
      ["🥚", "2 Huevos"],
      ["🫒", "1 cucharada de aceite"],
      ["🧀", "Queso cremoso opcional"]
    ],
    procedure: [
      "Batir los huevos con una pizca de sal hasta integrar claras y yemas, sin espumar demasiado.",
      "Calentar una sartén antiadherente a fuego medio-bajo con el aceite.",
      "Verter los huevos, mover suavemente la mezcla y dejar que cuaje manteniendo el centro tierno.",
      "Agregar el queso, doblar el omelett y retirar antes de que se seque."
    ]
  },
  {
    id: crypto.randomUUID(),
    name: "Bowl Mediterráneo",
    category: "Almuerzo",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=85",
    time: "22 min",
    difficulty: "Fácil",
    icon: "🥗",
    ingredients: [
      ["🥬", "Hojas verdes frescas"],
      ["🍅", "Tomates cherry"],
      ["🧆", "Garbanzos especiados"],
      ["🫒", "Aceitunas y oliva"]
    ],
    procedure: [
      "Dorar o tostar los garbanzos con oliva, sal, orégano y ralladura de limón.",
      "Lavar y secar bien las hojas verdes para que el bowl quede fresco.",
      "Cortar los tomates y mezclar con aceitunas y un hilo de aceite de oliva.",
      "Armar el bowl por capas y terminar con limón, hierbas y los garbanzos tibios."
    ]
  },
  {
    id: crypto.randomUUID(),
    name: "Pasta Cremosa",
    category: "Cena",
    image: "https://images.unsplash.com/photo-1556761223-4c4282c73f77?auto=format&fit=crop&w=1200&q=85",
    time: "28 min",
    difficulty: "Media",
    icon: "🍝",
    ingredients: [
      ["🍝", "Pasta al dente"],
      ["🥛", "Crema suave"],
      ["🧄", "Ajo dorado"],
      ["🌿", "Albahaca fresca"]
    ],
    procedure: [
      "Cocer la pasta en abundante agua con sal hasta que quede al dente.",
      "Dorar el ajo suavemente en una sartén amplia para perfumar la grasa sin quemarlo.",
      "Agregar crema y un poco de agua de cocción para formar una salsa sedosa.",
      "Incorporar la pasta, mezclar hasta cubrir y terminar con albahaca fresca."
    ]
  },
  {
    id: crypto.randomUUID(),
    name: "Tostadas de Palta",
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?auto=format&fit=crop&w=1200&q=85",
    time: "12 min",
    difficulty: "Fácil",
    icon: "🥑",
    ingredients: [
      ["🍞", "Pan de masa madre"],
      ["🥑", "Palta madura"],
      ["🍋", "Limón fresco"],
      ["🌶️", "Chile suave"]
    ],
    procedure: [
      "Tostar el pan hasta que quede crujiente por fuera y apenas tierno por dentro.",
      "Pisar la palta con limón, sal y una pequeña cantidad de oliva.",
      "Untar la palta sobre el pan caliente para que se adhiera bien.",
      "Terminar con chile suave, pimienta y unas gotas extra de limón."
    ]
  },
  {
    id: crypto.randomUUID(),
    name: "Salmón Dorado",
    category: "Cena",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1200&q=85",
    time: "35 min",
    difficulty: "Media",
    icon: "🐟",
    ingredients: [
      ["🐟", "Filet de salmón"],
      ["🧈", "Manteca clarificada"],
      ["🍋", "Ralladura de limón"],
      ["🥦", "Vegetales al vapor"]
    ],
    procedure: [
      "Secar muy bien el salmón y sazonar con sal, pimienta y ralladura de limón.",
      "Calentar la sartén, añadir manteca clarificada y apoyar el salmón del lado de la piel.",
      "Presionar suavemente al inicio para que la piel quede pareja y crocante.",
      "Cocinar casi todo del lado de la piel, girar brevemente y servir con vegetales al vapor."
    ]
  },
  {
    id: crypto.randomUUID(),
    name: "Tarta de Frutillas",
    category: "Postres",
    image: "https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?auto=format&fit=crop&w=1200&q=85",
    time: "50 min",
    difficulty: "Difícil",
    icon: "🍓",
    ingredients: [
      ["🍓", "Frutillas brillantes"],
      ["🥚", "Crema pastelera"],
      ["🧈", "Masa sablée"],
      ["🍯", "Glaseado de miel"]
    ],
    procedure: [
      "Hornear la masa sablée en un molde de tarta hasta que esté dorada y dejar enfriar por completo.",
      "Rellenar con crema pastelera fría y alisar la superficie con una espátula.",
      "Cortar las frutillas y acomodarlas en círculos o filas prolijas.",
      "Pincelar con miel apenas tibia para dar brillo y refrigerar antes de servir."
    ]
  }
];

const grid = document.querySelector("#recipeGrid");
const template = document.querySelector("#recipeCardTemplate");
const count = document.querySelector("#recipeCount");
const search = document.querySelector("#recipeSearch");
const chips = [...document.querySelectorAll(".chip")];
const detailDialog = document.querySelector("#recipeDetail");
const addRecipeDialog = document.querySelector("#addRecipeDialog");
const rulesDialog = document.querySelector("#rulesDialog");
const addRecipeForm = document.querySelector("#addRecipeForm");
const accountStep = document.querySelector("#accountStep");
const recipeStep = document.querySelector("#recipeStep");
const createdAccount = document.querySelector("#createdAccount");
const photoPreview = document.querySelector("#photoPreview");
const formTitle = document.querySelector("#recipeFormTitle");

let activeCategory = "Todas";
let userAccount = loadAccount();
let selectedPhotoUrl = "";
let editingRecipeId = null;

const moderationTerms = [
  "sexo",
  "sexual",
  "porno",
  "pornografia",
  "desnudo",
  "desnuda",
  "erotico",
  "erotica",
  "xxx",
  "nude",
  "nsfw",
  "escort"
];

const baseRecipes = recipes.map((recipe) => ({ ...recipe, source: "base" }));
let sharedRecipes = [];
recipes = [...sharedRecipes, ...baseRecipes];

function normalize(value) {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function loadAccount() {
  try {
    return JSON.parse(localStorage.getItem("rvAccount")) || null;
  } catch {
    return null;
  }
}

function saveAccount() {
  if (userAccount) localStorage.setItem("rvAccount", JSON.stringify(userAccount));
}

function difficultyClass(value) {
  return normalize(value).replace("facil", "").trim() || normalize(value);
}

function moderationText(recipe) {
  return normalize([
    recipe.name,
    recipe.category,
    recipe.time,
    recipe.difficulty,
    recipe.ingredients.map((item) => item.join(" ")).join(" "),
    recipe.procedure.join(" ")
  ].join(" "));
}

function isRecipeFlagged(recipe) {
  const text = moderationText(recipe);
  return moderationTerms.some((term) => text.includes(term));
}

function runAiModeration(showNotice = false) {
  const before = recipes.length;
  recipes = recipes.filter((recipe) => !recipe.ownerEmail || !isRecipeFlagged(recipe));
  const removed = before - recipes.length;
  if (removed && showNotice) {
    alert(`IA moderadora: se eliminó ${removed} receta por incumplir las reglas.`);
  }
}

async function requestApi(path, options = {}) {
  const response = await fetch(path, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: "Error inesperado" }));
    throw new Error(error.error || "Error inesperado");
  }
  return response.json();
}

function setSharedRecipes(nextRecipes) {
  sharedRecipes = nextRecipes.map((recipe) => ({ ...recipe, source: "shared" }));
  recipes = [...sharedRecipes, ...baseRecipes];
}

async function loadSharedRecipes() {
  try {
    setSharedRecipes(await requestApi("/api/recipes"));
  } catch {
    setSharedRecipes([]);
    alert("No se pudieron cargar las recetas compartidas. Revisá que el servidor de Render esté activo.");
  }
  renderRecipes();
}

function recipeMatches(recipe) {
  const query = normalize(search.value.trim());
  const inCategory = activeCategory === "Todas" || recipe.category === activeCategory;
  const searchable = normalize(`${recipe.name} ${recipe.category} ${recipe.ingredients.map((item) => item[1]).join(" ")}`);
  return inCategory && (!query || searchable.includes(query));
}

function renderRecipes() {
  runAiModeration();
  const visibleRecipes = recipes.filter(recipeMatches);
  grid.innerHTML = "";
  count.textContent = `${visibleRecipes.length} ${visibleRecipes.length === 1 ? "receta" : "recetas"}`;

  if (!visibleRecipes.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No encontramos recetas con ese filtro. Probá otra categoría o ingrediente.";
    grid.append(empty);
    return;
  }

  visibleRecipes.forEach((recipe, index) => {
    const card = template.content.firstElementChild.cloneNode(true);
    card.classList.toggle("featured", index === 0);

    const image = card.querySelector("img");
    image.src = recipe.image;
    image.alt = `Imagen de ${recipe.name}`;

    card.querySelector(".badge-icon").textContent = recipe.icon;
    card.querySelector(".badge-time").textContent = recipe.time;
    card.querySelector(".category-label").textContent = recipe.category;
    card.querySelector("h3").textContent = recipe.name;
    card.querySelector(".ingredient-total").textContent = `${recipe.ingredients.length} ingredientes`;
    card.querySelector(".prep-time").textContent = `Tiempo: ${recipe.time}`;

    const difficulty = card.querySelector(".difficulty");
    difficulty.textContent = recipe.difficulty;
    difficulty.classList.add(difficultyClass(recipe.difficulty));

    const ingredientList = card.querySelector(".ingredient-list");
    recipe.ingredients.forEach(([icon, label]) => {
      const item = document.createElement("li");
      const iconNode = document.createElement("span");
      iconNode.setAttribute("aria-hidden", "true");
      iconNode.textContent = icon;
      item.append(iconNode, label);
      ingredientList.append(item);
    });

    card.querySelector(".view-button").addEventListener("click", () => {
      card.animate(
        [
          { transform: "scale(1)" },
          { transform: "scale(0.985)" },
          { transform: "scale(1)" }
        ],
        { duration: 230, easing: "ease-out" }
      );
      openRecipeDetail(recipe);
    });

    const ownerActions = card.querySelector(".owner-actions");
    if (isOwnRecipe(recipe)) {
      ownerActions.hidden = false;
      card.classList.add("mine");
      card.querySelector(".edit-recipe").addEventListener("click", () => openEditRecipe(recipe));
      card.querySelector(".delete-recipe").addEventListener("click", () => deleteOwnRecipe(recipe.id));
    }

    grid.append(card);
  });
}

function openRecipeDetail(recipe) {
  detailDialog.querySelector(".detail-image").src = recipe.image;
  detailDialog.querySelector(".detail-image").alt = `Imagen de ${recipe.name}`;
  detailDialog.querySelector(".detail-category").textContent = recipe.category;
  detailDialog.querySelector(".detail-title").textContent = recipe.name;
  detailDialog.querySelector(".detail-meta").innerHTML = `
    <span>${recipe.ingredients.length} ingredientes</span>
    <span>${recipe.time}</span>
    <span>${recipe.difficulty}</span>
  `;
  const procedureList = detailDialog.querySelector(".procedure-list");
  procedureList.innerHTML = "";
  recipe.procedure.forEach((step) => {
    const item = document.createElement("li");
    item.textContent = step;
    procedureList.append(item);
  });
  detailDialog.showModal();
}

function isOwnRecipe(recipe) {
  return Boolean(userAccount?.email && recipe.ownerEmail === userAccount.email);
}

function syncAccountState(message = "Cuenta activa") {
  const email = addRecipeForm.elements.email;
  const password = addRecipeForm.elements.password;

  if (userAccount?.email) {
    email.value = userAccount.email;
    email.disabled = true;
    password.disabled = true;
    accountStep.classList.add("complete");
    recipeStep.classList.remove("locked");
    recipeStep.removeAttribute("aria-disabled");
    createdAccount.textContent = `${message}: ${userAccount.email}`;
    return;
  }

  email.disabled = false;
  password.disabled = false;
  accountStep.classList.remove("complete");
  recipeStep.classList.add("locked");
  recipeStep.setAttribute("aria-disabled", "true");
  createdAccount.textContent = "";
}

function resetRecipeForm() {
  editingRecipeId = null;
  formTitle.textContent = "Añadir receta";
  addRecipeForm.reset();
  photoPreview.textContent = "Vista previa";
  selectedPhotoUrl = "";
  syncAccountState();
}

function openCreateRecipe() {
  resetRecipeForm();
  addRecipeDialog.showModal();
}

function openEditRecipe(recipe) {
  if (!isOwnRecipe(recipe)) return;
  editingRecipeId = recipe.id;
  formTitle.textContent = "Editar receta";
  syncAccountState();

  const form = addRecipeForm.elements;
  form.recipeName.value = recipe.name;
  form.category.value = recipe.category;
  form.cookTime.value = recipe.time;
  form.difficulty.value = recipe.difficulty;
  form.ingredients.value = recipe.ingredients.map(([icon, label]) => `${icon} ${label}`).join("\n");
  form.procedure.value = recipe.procedure.join("\n");
  selectedPhotoUrl = recipe.image;
  form.photoUrl.value = recipe.image.startsWith("data:") ? "" : recipe.image;
  photoPreview.innerHTML = `<img src="${recipe.image}" alt="Vista previa de la receta" />`;
  addRecipeDialog.showModal();
}

async function deleteOwnRecipe(recipeId) {
  const recipe = recipes.find((item) => item.id === recipeId);
  if (!recipe || !isOwnRecipe(recipe)) return;
  try {
    setSharedRecipes(await requestApi(`/api/recipes/${recipeId}`, {
      method: "DELETE",
      body: JSON.stringify({ ownerEmail: userAccount.email })
    }));
    renderRecipes();
  } catch (error) {
    alert(error.message);
  }
}

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    activeCategory = chip.dataset.category;
    chips.forEach((item) => item.classList.toggle("active", item === chip));
    renderRecipes();
  });
});

search.addEventListener("input", renderRecipes);
document.querySelector("#openAddRecipe").addEventListener("click", openCreateRecipe);
document.querySelector("#openRules").addEventListener("click", () => rulesDialog.showModal());
document.querySelector(".close-detail").addEventListener("click", () => detailDialog.close());
document.querySelector(".close-add").addEventListener("click", () => addRecipeDialog.close());
document.querySelector(".close-rules").addEventListener("click", () => rulesDialog.close());

document.querySelector("#createAccount").addEventListener("click", () => {
  const email = addRecipeForm.elements.email;
  const password = addRecipeForm.elements.password;
  if (!email.reportValidity() || !password.reportValidity()) return;

  userAccount = { email: email.value.trim() };
  saveAccount();
  syncAccountState("Cuenta creada");
});

addRecipeForm.elements.photo.addEventListener("change", (event) => {
  const [file] = event.target.files;
  if (!file) return;
  if (file.size > 2_000_000) {
    event.target.value = "";
    alert("La foto debe pesar menos de 2 MB para poder compartirla.");
    return;
  }

  const reader = new FileReader();
  reader.addEventListener("load", () => {
    selectedPhotoUrl = reader.result;
    photoPreview.innerHTML = `<img src="${selectedPhotoUrl}" alt="Vista previa de la receta" />`;
  });
  reader.readAsDataURL(file);
});

addRecipeForm.elements.photoUrl.addEventListener("input", (event) => {
  const url = event.target.value.trim();
  if (!url) {
    if (!selectedPhotoUrl.startsWith("blob:")) selectedPhotoUrl = "";
    photoPreview.textContent = "Vista previa";
    return;
  }
  selectedPhotoUrl = url;
  photoPreview.innerHTML = `<img src="${url}" alt="Vista previa de la receta" />`;
});

addRecipeForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!userAccount) {
    accountStep.scrollIntoView({ behavior: "smooth", block: "center" });
    alert("Primero creá una cuenta para subir recetas.");
    return;
  }

  const form = addRecipeForm.elements;
  const missingField = ["recipeName", "cookTime", "ingredients", "procedure"].find((name) => !form[name].value.trim());
  if (missingField) {
    form[missingField].focus();
    alert("Completá nombre, tiempo, ingredientes y procedimiento para publicar la receta.");
    return;
  }

  const photoUrl = form.photoUrl.value.trim();
  if (photoUrl) {
    try {
      const parsed = new URL(photoUrl);
      if (!["http:", "https:", "blob:"].includes(parsed.protocol)) throw new Error("Invalid protocol");
    } catch {
      form.photoUrl.focus();
      alert("La URL de foto debe ser un enlace válido que empiece con http o https.");
      return;
    }
  }

  const ingredients = form.ingredients.value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const match = line.match(/^(\p{Emoji_Presentation}|\p{Extended_Pictographic})\s*(.+)$/u);
      return match ? [match[1], match[2]] : ["•", line];
    });

  const nextRecipe = {
      id: editingRecipeId || crypto.randomUUID(),
      name: form.recipeName.value.trim(),
      category: form.category.value,
      image: selectedPhotoUrl || photoUrl,
      time: form.cookTime.value.trim(),
      difficulty: form.difficulty.value,
      icon: "✨",
      ownerEmail: userAccount.email,
      ingredients,
      procedure: form.procedure.value.split("\n").map((line) => line.trim()).filter(Boolean)
    };

  if (isRecipeFlagged(nextRecipe)) {
    alert("IA moderadora: esta receta incumple las reglas y no puede publicarse.");
    return;
  }

  if (!nextRecipe.image) {
    alert("Agregá una foto de referencia para publicar la receta.");
    return;
  }

  try {
    const nextSharedRecipes = await requestApi(editingRecipeId ? `/api/recipes/${editingRecipeId}` : "/api/recipes", {
      method: editingRecipeId ? "PUT" : "POST",
      body: JSON.stringify(nextRecipe)
    });

    setSharedRecipes(nextSharedRecipes);
    activeCategory = "Todas";
    chips.forEach((item) => item.classList.toggle("active", item.dataset.category === "Todas"));
    search.value = "";
    runAiModeration(true);
    renderRecipes();
    addRecipeDialog.close();
    resetRecipeForm();
  } catch (error) {
    alert(error.message);
  }
});

syncAccountState();
loadSharedRecipes();
