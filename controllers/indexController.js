const db = require("../db/queries");

//getIndexPage

const getIndexPage = async (req, res, next) => {
  try {
    const cats = await db.getAllCat();

    const grouped = [];
    for (const cat of cats) {
      const items = await db.getAllItems(cat.cat_name);
      console.log(
        "cat:",
        cat.cat_name,
        "cat_id: ",
        cat.cat_id,
        "and with items: ",
        items
      );

      grouped.push({
        cat_name: cat.cat_name,
        cat_id: cat.cat_id,
        items,
      });

      console.log("grouped: ", grouped);
    }

    res.render("index", { title: "Home Page", grouped });
  } catch (err) {
    next(err);
  }
};

//postDeleteItem

const postDeleteItem = async (req, res, next) => {
  try {
    const { id } = req.params;
    await db.deleteItemById(id);
    res.redirect("/");
  } catch (err) {
    next(err);
  }
};

// Add Items

const getAddItem = async (req, res, next) => {
  try {
    const [cats, mfgs] = await Promise.all([db.getAllCat(), db.getAllMfg()]);
    res.render("add-item", {
      title: "Add New Item",
      cats,
      mfgs,
    });
  } catch (err) {
    next(err);
  }
};

const postAddItem = async (req, res, next) => {
  try {
    const { item_name, item_desc, item_count, mfg_id, cat_id } = req.body;

    if (!item_name || !cat_id || !mfg_id) {
      return res
        .status(400)
        .send("item name, cat_id, and mfg_id are required!");
    }

    const countNum = Number(item_count) || 0;

    const inserted = await db.insertItem(
      item_name,
      item_desc || "",
      countNum,
      mfg_id,
      cat_id
    );

    console.log("inserted items: ", inserted);

    res.redirect("/");
  } catch (err) {
    next(err);
  }
};

const getUpdateItem = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const [cats, mfgs, item] = await Promise.all([
      db.getAllCat(),
      db.getAllMfg(),
      db.getItem(id),
    ]);

    if (!item) return res.status(404).send("Item not found");
    res.render("update-item", {
      title: "Update Item",
      item,
      cats,
      mfgs,
    });
  } catch (err) {
    next(err);
  }
};

const postUpdateItem = async (req, res, next) => {
  try {
    const item_id = Number(req.params.id);
    const { item_name, item_desc, item_count, mfg_id, cat_id } = req.body;

    console.log("POST body:", req.body);
    if (!item_id) {
      return res.status(400).send("item not found!");
    }

    const countNum = Number(item_count) || 0;

    const updated = await db.updateItem({
      item_id,
      item_name,
      item_desc: item_desc ?? "",
      item_count: countNum,
      mfg_id,
      cat_id,
    });

    console.log("updated item: ", updated);

    res.redirect("/");
  } catch (err) {
    next(err);
  }
};

const getAddCat = async (req, res, next) => {
  try {
    res.render("add-cat", {
      title: "Add New Category",
    });
  } catch (err) {
    next(err);
  }
};

const postAddCat = async (req, res, next) => {
  try {
    const { cat_name } = req.body;

    if (!cat_name) {
      return res.status(400).send("category name is required!");
    }

    const inserted = await db.insertCat(cat_name);

    console.log("inserted category: ", inserted);

    res.redirect("/");
  } catch (err) {
    next(err);
  }
};

const postDeleteCat = async (req, res, next) => {
  try {
    const { id } = req.params;

    const itemCount = await db.countItemsInCat(id);
    if (itemCount > 0) {
      return res.status(400).send(`
      <p>Cannot delete category with items. Delete or move items first.</p>
      <a href="/">Go back to Home Page</a>
    `);
    }

    const deleted = await db.deleteCatById(id);
    if (deleted === 0) {
      return res.status(404).send("Category not found");
    }
    res.redirect("/");
  } catch (err) {
    if (err.code === "23503") {
      return res.status(400).send("Cannot delete while items within");
    }
    next(err);
  }
};

const getAddMfg = async (req, res, next) => {
  try {
    res.render("add-mfg", {
      title: "Add New Manufactuer",
    });
  } catch (err) {
    next(err);
  }
};

const postAddMfg = async (req, res, next) => {
  try {
    const { mfg_name } = req.body;

    if (!mfg_name) {
      return res.status(400).send("manufacturer name is required!");
    }

    const inserted = await db.insertMfg(mfg_name);

    console.log("inserted manufacturer: ", inserted);

    res.redirect("/");
  } catch (err) {
    next(err);
  }
};

//deleteCategoryGet

//deleteCategoryPost

module.exports = {
  getIndexPage,
  postDeleteItem,
  getAddItem,
  postAddItem,
  getAddCat,
  postAddCat,
  getAddMfg,
  postAddMfg,
  getUpdateItem,
  postUpdateItem,
  postDeleteCat,
};
