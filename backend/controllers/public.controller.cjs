"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const mongoDbManager = require("../mongoDbManager.cjs");
const { getAuthenticatedAdmin } = require("../middlewares/auth.middleware.cjs");

const FRONTEND_DIR = fs.existsSync(path.join(__dirname, "..", "..", "frontend"))
  ? path.join(__dirname, "..", "..", "frontend")
  : path.join(__dirname, "..", ".vercel_public");

function loadEspUnitsFromFiles() {
  const sandbox = { window: {} };
  vm.createContext(sandbox);

  const files = [
    "unit01/vocab.js", "unit01/practice.js", "unit01/translation.js", "unit01/index.js",
    "unit02/vocab.js", "unit02/practice.js", "unit02/translation.js", "unit02/index.js",
    "unit03/vocab.js", "unit03/practice.js", "unit03/translation.js", "unit03/index.js",
    "unit04/vocab.js", "unit04/practice.js", "unit04/translation.js", "unit04/index.js",
    "unit05/vocab.js", "unit05/practice.js", "unit05/translation.js", "unit05/index.js",
    "unit06/vocab.js", "unit06/practice.js", "unit06/translation.js", "unit06/index.js",
    "unit07/vocab.js", "unit07/practice.js", "unit07/translation.js", "unit07/index.js",
    "unit08/vocab.js", "unit08/practice.js", "unit08/translation.js", "unit08/index.js",
    "revision/vocab.js", "revision/practice.js", "revision/translation.js", "revision/index.js"
  ];

  files.forEach(function (rel) {
    const fullPath = path.join(FRONTEND_DIR, "src", "data", "itEsp", rel);
    if (fs.existsSync(fullPath)) {
      try {
        vm.runInContext(fs.readFileSync(fullPath, "utf8"), sandbox);
      } catch (e) {}
    }
  });

  return {
    unit1: sandbox.window.Unit1Data || { id: "unit1", title: "Unit 1: Working in IT", vocabulary: [], mcqs: [], matching: [], translations: [] },
    unit2: sandbox.window.Unit2Data || { id: "unit2", title: "Unit 2: IT Systems", vocabulary: [], mcqs: [], matching: [], translations: [] },
    unit3: sandbox.window.Unit3Data || { id: "unit3", title: "Unit 3: Data Communication", vocabulary: [], mcqs: [], matching: [], translations: [] },
    unit4: sandbox.window.Unit4Data || { id: "unit4", title: "Unit 4: Databases & Spreadsheets", vocabulary: [], mcqs: [], matching: [], translations: [] },
    unit5: sandbox.window.Unit5Data || { id: "unit5", title: "Unit 5: Choice", vocabulary: [], mcqs: [], matching: [], translations: [] },
    unit6: sandbox.window.Unit6Data || { id: "unit6", title: "Unit 6: Interactions", vocabulary: [], mcqs: [], matching: [], translations: [] },
    unit7: sandbox.window.Unit7Data || { id: "unit7", title: "Unit 7: Development", vocabulary: [], mcqs: [], matching: [], translations: [] },
    unit8: sandbox.window.Unit8Data || { id: "unit8", title: "Unit 8: IT Solutions", vocabulary: [], mcqs: [], matching: [], translations: [] },
    revision: sandbox.window.RevisionData || { id: "revision", title: "End-of-Course Revision", vocabulary: [], mcqs: [], matching: [], translations: [] }
  };
}

function getHealth(req, res) {
  return res.status(200).json({
    status: "OK",
    architecture: "Express.js + MVC + Mongoose + JWT + BCryptJS + Joi",
    port: Number(process.env.PORT) || 5000
  });
}

function getUnitById(req, res) {
  const id = String(req.params.id || "");
  const units = loadEspUnitsFromFiles();
  if (!units[id]) {
    return res.status(404).json({ success: false, message: "Không tìm thấy học phần yêu cầu." });
  }
  return res.status(200).json({ success: true, unit: units[id] });
}

function getPublicConfig(req, res) {
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate");
  const admin = getAuthenticatedAdmin(req);
  return res.status(200).json({
    success: true,
    config: Object.assign({}, mongoDbManager.getPublicSettings(), {
      isAdminViewer: Boolean(admin)
    })
  });
}

module.exports = {
  FRONTEND_DIR,
  loadEspUnitsFromFiles,
  getHealth,
  getUnitById,
  getPublicConfig
};
