const db = require("../db/queries");

//getIndexPage

const getIndexPage = async (req, res, next) => {
  try {
    const items = await db.getAllItems();
    console.log("Items: ", items);

    res.render("index", {
      title: "Home Page",
      items,
    });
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

module.exports = { getIndexPage };
