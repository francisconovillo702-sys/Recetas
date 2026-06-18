const http = require("http");
const fs = require("fs/promises");
const path = require("path");
const crypto = require("crypto");

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = __dirname;
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, "data");
const RECIPES_FILE = path.join(DATA_DIR, "recipes.json");

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp"
};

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

function normalize(value) {
  return String(value || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function isRecipeFlagged(recipe) {
  const text = normalize([
    recipe.name,
    recipe.category,
    recipe.time,
    recipe.difficulty,
    (recipe.ingredients || []).map((item) => item.join(" ")).join(" "),
    (recipe.procedure || []).join(" ")
  ].join(" "));
  return moderationTerms.some((term) => text.includes(term));
}

async function ensureDataFile() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(RECIPES_FILE);
  } catch {
    await fs.writeFile(RECIPES_FILE, "[]", "utf8");
  }
}

async function readRecipes() {
  await ensureDataFile();
  const content = await fs.readFile(RECIPES_FILE, "utf8");
  return JSON.parse(content || "[]");
}

async function writeRecipes(recipes) {
  await ensureDataFile();
  await fs.writeFile(RECIPES_FILE, JSON.stringify(recipes, null, 2), "utf8");
}

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 3_000_000) {
        req.destroy();
        reject(new Error("La receta es demasiado grande."));
      }
    });
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject(new Error("JSON inválido."));
      }
    });
  });
}

function cleanRecipe(input) {
  const recipe = {
    id: input.id || crypto.randomUUID(),
    name: String(input.name || "").trim(),
    category: String(input.category || "Snacks").trim(),
    image: String(input.image || "").trim(),
    time: String(input.time || "").trim(),
    difficulty: String(input.difficulty || "Fácil").trim(),
    icon: String(input.icon || "✨").trim(),
    ownerEmail: String(input.ownerEmail || "").trim().toLowerCase(),
    ingredients: Array.isArray(input.ingredients) ? input.ingredients : [],
    procedure: Array.isArray(input.procedure) ? input.procedure.map((step) => String(step).trim()).filter(Boolean) : []
  };

  recipe.ingredients = recipe.ingredients
    .map((item) => Array.isArray(item) ? [String(item[0] || "•"), String(item[1] || "").trim()] : ["•", String(item || "").trim()])
    .filter((item) => item[1]);

  return recipe;
}

function validateRecipe(recipe) {
  if (!recipe.ownerEmail || !recipe.ownerEmail.includes("@")) return "Necesitás una cuenta válida para publicar.";
  if (!recipe.name || !recipe.time || !recipe.image) return "Completá nombre, tiempo y foto.";
  if (!recipe.image.startsWith("data:image/") && !/^https?:\/\//i.test(recipe.image)) return "La foto debe ser una imagen subida o una URL http/https.";
  if (!recipe.ingredients.length) return "Agregá al menos un ingrediente.";
  if (!recipe.procedure.length) return "Agregá al menos un paso del procedimiento.";
  if (isRecipeFlagged(recipe)) return "IA moderadora: esta receta incumple las reglas y no puede publicarse.";
  return "";
}

async function handleApi(req, res, url) {
  if (url.pathname === "/api/health") {
    sendJson(res, 200, { ok: true });
    return;
  }

  if (url.pathname === "/api/recipes" && req.method === "GET") {
    sendJson(res, 200, await readRecipes());
    return;
  }

  if (url.pathname === "/api/recipes" && req.method === "POST") {
    const recipe = cleanRecipe(await readBody(req));
    const error = validateRecipe(recipe);
    if (error) return sendJson(res, 400, { error });

    const recipes = await readRecipes();
    recipes.unshift(recipe);
    await writeRecipes(recipes);
    sendJson(res, 201, recipes);
    return;
  }

  const match = url.pathname.match(/^\/api\/recipes\/([^/]+)$/);
  if (match && req.method === "PUT") {
    const recipeId = decodeURIComponent(match[1]);
    const recipe = cleanRecipe({ ...(await readBody(req)), id: recipeId });
    const error = validateRecipe(recipe);
    if (error) return sendJson(res, 400, { error });

    const recipes = await readRecipes();
    const index = recipes.findIndex((item) => item.id === recipeId);
    if (index === -1) return sendJson(res, 404, { error: "Receta no encontrada." });
    if (recipes[index].ownerEmail !== recipe.ownerEmail) return sendJson(res, 403, { error: "Solo podés editar recetas de tu cuenta." });

    recipes[index] = recipe;
    await writeRecipes(recipes);
    sendJson(res, 200, recipes);
    return;
  }

  if (match && req.method === "DELETE") {
    const recipeId = decodeURIComponent(match[1]);
    const { ownerEmail = "" } = await readBody(req);
    const recipes = await readRecipes();
    const recipe = recipes.find((item) => item.id === recipeId);
    if (!recipe) return sendJson(res, 404, { error: "Receta no encontrada." });
    if (recipe.ownerEmail !== String(ownerEmail).trim().toLowerCase()) return sendJson(res, 403, { error: "Solo podés eliminar recetas de tu cuenta." });

    const nextRecipes = recipes.filter((item) => item.id !== recipeId);
    await writeRecipes(nextRecipes);
    sendJson(res, 200, nextRecipes);
    return;
  }

  sendJson(res, 404, { error: "Ruta no encontrada." });
}

async function serveStatic(req, res, url) {
  let filePath = decodeURIComponent(url.pathname);
  if (filePath === "/") filePath = "/index.html";

  const resolved = path.resolve(path.join(PUBLIC_DIR, filePath));
  if (!resolved.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  try {
    const file = await fs.readFile(resolved);
    const ext = path.extname(resolved);
    res.writeHead(200, {
      "Content-Type": mimeTypes[ext] || "application/octet-stream"
    });
    res.end(file);
  } catch {
    const index = await fs.readFile(path.join(PUBLIC_DIR, "index.html"));
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(index);
  }
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host}`);
    if (url.pathname.startsWith("/api/")) {
      await handleApi(req, res, url);
      return;
    }
    await serveStatic(req, res, url);
  } catch (error) {
    sendJson(res, 500, { error: error.message || "Error del servidor." });
  }
});

server.listen(PORT, () => {
  console.log(`Recetario Visual escuchando en puerto ${PORT}`);
});
