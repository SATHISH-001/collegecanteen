const db = require('../config/db');

exports.getFeaturedItems = async (req, res) => {
  try {
    const [items] = await db.execute(
      'SELECT * FROM food_items WHERE is_featured = true'
    );
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCategories = async (req, res) => {
  try {
    const [categories] = await db.execute(
      'SELECT * FROM categories'
    );
    res.status(200).json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getBanners = async (req, res) => {
  try {
    const [banners] = await db.execute(
      'SELECT * FROM banners WHERE is_active = true'
    );
    res.status(200).json(banners);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createItem = async (req, res) => {
  try {
    const { name, description, price, prep_time, image_url, category_id, is_featured } = req.body;
    
    const [result] = await db.execute(
      'INSERT INTO food_items (name, description, price, prep_time, image_url, category_id, is_featured) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [name, description, price, prep_time, image_url, category_id, is_featured]
    );
    
    const [newItem] = await db.execute(
      'SELECT * FROM food_items WHERE id = ?',
      [result.insertId]
    );
    
    res.status(201).json(newItem[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.getFoodItems = async (req, res) => {
  try {
    let query = 'SELECT fi.*, c.name as category_name FROM food_items fi LEFT JOIN categories c ON fi.category_id = c.id';
    let params = [];
    
    // Check if featured filter is requested
    if (req.query.featured === 'true') {
      query += ' WHERE fi.is_featured = true AND fi.is_active = true';
    } else {
      query += ' WHERE fi.is_active = true';
    }
    
    // Add category filter if provided
    if (req.query.category) {
      query += ' AND c.name = ?';
      params.push(req.query.category);
    }
    
    query += ' ORDER BY fi.created_at DESC';
    
    const [items] = await db.execute(query, params);
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getActiveCategories = async (req, res) => {
  try {
    const [categories] = await db.execute(
      'SELECT * FROM categories WHERE is_active = true ORDER BY name'
    );
    res.status(200).json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getActiveBanners = async (req, res) => {
  try {
    const [banners] = await db.execute(
      'SELECT * FROM banners WHERE is_active = true ORDER BY created_at DESC'
    );
    res.status(200).json(banners);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Similar methods for updateItem, deleteItem, createCategory, etc.
// Implement all CRUD operations for each entity