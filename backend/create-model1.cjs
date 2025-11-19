/**
 * create-model.cjs
 * Generates:
 *  - Sequelize Model
 *  - Express Controller (CRUD)
 *  - Express Route
 *  - Auto-inserts route into server.js safely
 *
 * Usage:
 * node create-model.cjs User users id:int name:string email:string
 */

const fs = require("fs");
const path = require("path");

// --------------------- CLI Arguments ------------------------
const args = process.argv.slice(2);
const [modelName, tableName, ...fieldArgs] = args;

if (!modelName || !tableName || fieldArgs.length === 0) {
  console.log("Usage: node create-model.cjs User users id:int name:string email:string");
  process.exit(1);
}

// Capitalize
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// Parse fields
const fields = fieldArgs.map(f => {
  const [name, type] = f.split(":");
  return { name, type };
});

// Sequelize type mapping
const typeMap = {
  string: "Sequelize.STRING",
  int: "Sequelize.INTEGER",
  boolean: "Sequelize.BOOLEAN",
  date: "Sequelize.DATE",
  float: "Sequelize.FLOAT",
};

// ------------------ Paths ---------------------
const modelDir = path.join(process.cwd(), "models");
const controllerDir = path.join(process.cwd(), "controllers");
const routeDir = path.join(process.cwd(), "routes");

[modelDir, controllerDir, routeDir].forEach(p => {
  if (!fs.existsSync(p)) fs.mkdirSync(p);
});

// ------------------ Sequelize MODEL -------------------------
const modelTemplate = `
module.exports = (sequelize, Sequelize) => {
  const ${cap(modelName)} = sequelize.define("${tableName}", {
    ${fields.map(f =>
      `${f.name}: { type: ${typeMap[f.type] || "Sequelize.STRING"} }`
    ).join(",\n    ")}
  });

  return ${cap(modelName)};
};
`;

fs.writeFileSync(path.join(modelDir, `${cap(modelName)}.js`), modelTemplate);
console.log("✔ Model created");

// ------------------ CONTROLLER ------------------------------
const controllerTemplate = `
const db = require("../models");
const ${cap(modelName)} = db.${cap(modelName)};

module.exports = {
  async getAll(req, res) {
    try {
      const data = await ${cap(modelName)}.findAll();
      res.json(data);
    } catch (e) { res.status(500).json({ error: e.message }); }
  },

  async getOne(req, res) {
    try {
      const data = await ${cap(modelName)}.findByPk(req.params.id);
      if (!data) return res.status(404).json({ error: "Not found" });
      res.json(data);
    } catch (e) { res.status(500).json({ error: e.message }); }
  },

  async create(req, res) {
    try {
      const data = await ${cap(modelName)}.create(req.body);
      res.json(data);
    } catch (e) { res.status(500).json({ error: e.message }); }
  },

  async update(req, res) {
    try {
      const data = await ${cap(modelName)}.update(req.body, { where: { id: req.params.id }});
      res.json(data);
    } catch (e) { res.status(500).json({ error: e.message }); }
  },

  async delete(req, res) {
    try {
      await ${cap(modelName)}.destroy({ where: { id: req.params.id }});
      res.json({ success: true });
    } catch (e) { res.status(500).json({ error: e.message }); }
  }
};
`;

fs.writeFileSync(path.join(controllerDir, `${cap(modelName)}Controller.js`), controllerTemplate);
console.log("✔ Controller created");

// ------------------ ROUTES ------------------------------
const routesTemplate = `
const express = require("express");
const router = express.Router();
const controller = require("../controllers/${cap(modelName)}Controller");

router.get("/", controller.getAll);
router.get("/:id", controller.getOne);
router.post("/", controller.create);
router.put("/:id", controller.update);
router.delete("/:id", controller.delete);

module.exports = router;
`;

const routeFileName = `${modelName.toLowerCase()}Routes.js`;
fs.writeFileSync(path.join(routeDir, routeFileName), routesTemplate);
console.log("✔ Routes created");

// ------------------ UPDATE server.js ------------------------------

const serverPath = path.join(process.cwd(), "server.js");

if (!fs.existsSync(serverPath)) {
  console.log("⚠ server.js not found. Skipping route injection.");
  process.exit(0);
}

let serverContent = fs.readFileSync(serverPath, "utf8");

// Prevent duplicate insertion
if (!serverContent.includes(`${modelName}Routes`)) {

  // Import line
  const importLine = `const ${modelName}Routes = require('./routes/${routeFileName}');\n`;

  // Insert after last require() line
  serverContent = serverContent.replace(
    /(^.*require\(.*\);[\r\n]+)/m,
    `$&${importLine}`
  );

  // Insert app.use before app.listen
  const useLine = `app.use("/api/${modelName.toLowerCase()}", ${modelName}Routes);\n`;

  serverContent = serverContent.replace(
    /app.listen/gi,
    `${useLine}\napp.listen`
  );

  fs.writeFileSync(serverPath, serverContent);
  console.log("✔ server.js updated with route");
} else {
  console.log("⚠ Route already exists in server.js, skipping.");
}

console.log(`🎉 Successfully created backend CRUD for ${modelName}!`);
