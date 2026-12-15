"use strict";

const express = require("express");
const aiController = require("../controllers/ai.controller.cjs");

const router = express.Router();

router.all("*", aiController.handleAiRoute);

module.exports = router;
