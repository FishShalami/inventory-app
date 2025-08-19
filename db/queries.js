const pool = require("./pool");

//getAllItems

async function getAllItems() {
  try {
    const { rows } = await pool.query("SELECT item_name FROM items");
    return rows;
  } catch (err) {
    throw err;
  }
}

//getAllCat

//insertCat

//insertItem

//deleteAllIteminCat

//deleteCat

//deleteItem

//findItem

module.exports = { getAllItems };
