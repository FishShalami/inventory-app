console.log("indexRouter loaded");

const { Router } = require("express");
const indexRouter = Router();
const indexController = require("../controllers/indexController");

indexRouter.get("/", indexController.getIndexPage);

indexRouter.post("/items/:id/delete", indexController.postDeleteItem);

indexRouter.get("/items/:id/update", indexController.getUpdateItem);
indexRouter.post("/items/:id/update", indexController.postUpdateItem);

indexRouter.get("/items/new", indexController.getAddItem);
indexRouter.post("/items", indexController.postAddItem);

indexRouter.get("/categories/new", indexController.getAddCat);
indexRouter.post("/categories", indexController.postAddCat);
indexRouter.post("/categories/:id/delete", indexController.postDeleteCat);

indexRouter.get("/manufacturers/new", indexController.getAddMfg);
indexRouter.post("/manufacturers", indexController.postAddMfg);

module.exports = indexRouter;
