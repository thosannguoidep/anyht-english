"use strict";

const userAuthService = require("../userAuthService.cjs");

async function handleAuthRoute(req, res, next) {
  try {
    const fullPath = req.baseUrl + req.path;
    return await userAuthService.handleRequest(req, res, fullPath);
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  handleAuthRoute
};
