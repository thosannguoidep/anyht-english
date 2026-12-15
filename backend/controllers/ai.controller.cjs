"use strict";

const aiSpeakingService = require("../aiSpeakingService.cjs");

async function handleAiRoute(req, res, next) {
  try {
    const fullPath = req.baseUrl + req.path;
    return await aiSpeakingService.handleRequest(req, res, fullPath);
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  handleAiRoute
};
