const pool = require("./pool");

//getAllItems

async function getAllItems(cat) {
  try {
    const { rows } = await pool.query(
      `SELECT items.item_name, items.cat_id, items.item_id 
        FROM items 
        LEFT JOIN categories ON items.cat_ID = categories.cat_id 
        WHERE cat_name = ($1)`,
      [cat]
    );
    return rows;
  } catch (err) {
    throw err;
  }
}

//getAllCat

async function getAllCat() {
  try {
    const { rows } = await pool.query(
      "SELECT cat_name, cat_id FROM categories"
    );
    return rows;
  } catch (err) {
    throw err;
  }
}

//insertCat

//insertItem

//deleteAllIteminCat

//deleteCat

//deleteItem
async function deleteItemById(itemId) {
  await pool.query("DELETE FROM items WHERE item_id = $1", [itemId]);
}

//findItem

module.exports = { getAllItems, getAllCat, deleteItemById };
