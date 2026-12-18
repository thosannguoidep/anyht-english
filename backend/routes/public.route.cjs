"use strict";

const express = require("express");
const publicController = require("../controllers/public.controller.cjs");

const router = express.Router();

router.get("/health", publicController.getHealth);
router.get("/public-config", publicController.getPublicConfig);
router.get("/units/:id", publicController.getUnitById);

module.exports = router;
