console.log("indexRouter loaded");

const { Router } = require("express");
const indexRouter = Router();
const indexController = require("../controllers/indexController");

indexRouter.get("/", indexController.getIndexPage);
indexRouter.post("/items/:id/delete", indexController.postDeleteItem);

module.exports = indexRouter;
