const db = require("../db/queries");

//getIndexPage

const getIndexPage = async (req, res, next) => {
  try {
    const cats = await db.getAllCat();

    const grouped = [];
    for (const cat of cats) {
      const items = await db.getAllItems(cat.cat_name);
      console.log("cat:", cat.cat_name, "with items: ", items);

      grouped.push({
        cat_name: cat.cat_name,
        items,
      });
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

//createCategoryGet

//createCategoryPost

//updateCategoryGet

//updateCategoryPost

//deleteCategoryGet

//deleteCategoryPost

module.exports = { getIndexPage, postDeleteItem };
