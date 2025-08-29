const pool = require("./pool");

//getAllItems

async function getAllItems(cat) {
  try {
    const { rows } = await pool.query(
      `SELECT items.item_name, items.item_count, items.cat_id, items.item_id 
        FROM items 
        LEFT JOIN categories ON items.cat_id = categories.cat_id 
        WHERE cat_name = ($1)`,
      [cat]
    );
    return rows;
  } catch (err) {
    throw err;
  }
}

async function getItem(item_id) {
  try {
    const { rows } = await pool.query(
      `SELECT items.item_id , items.item_name, items.item_desc, items.item_count, items.cat_id, items.mfg_id 
        FROM items  
        WHERE item_id = ($1)`,
      [item_id]
    );
    return rows[0];
  } catch (err) {
    throw err;
  }
}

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

async function getAllMfg() {
  try {
    const { rows } = await pool.query(
      "SELECT mfg_id, mfg_name FROM manufacturers ORDER BY mfg_name"
    );
    return rows;
  } catch (err) {
    throw err;
  }
}

//insertCat
async function insertCat(cat_name) {
  const { rows } = await pool.query(
    `INSERT INTO categories (cat_name) 
    VALUES ($1)
    RETURNING cat_id`,
    [cat_name]
  );
  return rows[0];
}

async function insertMfg(mfg_name) {
  const { rows } = await pool.query(
    `INSERT INTO manufacturers (mfg_name) 
    VALUES ($1)
    RETURNING mfg_id`,
    [mfg_name]
  );
  return rows[0];
}

//insertItem
async function insertItem(item_name, item_desc, item_count, mfg_id, cat_id) {
  const { rows } = await pool.query(
    `INSERT INTO items (item_name, item_desc, item_count, mfg_id, cat_id) 
    VALUES ($1, $2, $3, $4, $5)
    RETURNING item_id`,
    [item_name, item_desc, item_count, mfg_id, cat_id]
  );
  return rows[0];
}

async function updateItem({
  item_id,
  item_name,
  item_desc,
  item_count,
  mfg_id,
  cat_id,
}) {
  const id = Number(item_id);
  const count = Number(item_count) || 0;
  const mfg = mfg_id ? Number(mfg_id) : null;
  const cat = cat_id ? Number(cat_id) : null;

  const { rows } = await pool.query(
    `UPDATE items
       SET item_name = $2,
           item_desc = $3,
           item_count = $4,
           mfg_id    = $5,
           cat_id    = $6
     WHERE item_id   = $1
     RETURNING item_id, item_name, item_desc, item_count, mfg_id, cat_id`,
    [id, item_name, item_desc, count, mfg, cat]
  );
  return rows[0];
}

//deleteItem
async function deleteItemById(itemId) {
  await pool.query("DELETE FROM items WHERE item_id = $1", [itemId]);
}

async function countItemsInCat(catId) {
  const { rows } = await pool.query(
    "SELECT COUNT(*)::int AS count FROM items WHERE cat_id = $1",
    [catId]
  );
  return rows[0].count;
}

async function deleteCatById(catId) {
  const res = await pool.query("DELETE FROM categories WHERE cat_id = $1", [
    catId,
  ]);
  return res.rowCount;
}

module.exports = {
  getAllItems,
  getItem,
  getAllCat,
  deleteItemById,
  getAllMfg,
  insertItem,
  insertCat,
  insertMfg,
  updateItem,
  deleteCatById,
  countItemsInCat,
};
