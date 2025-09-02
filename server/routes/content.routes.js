const express = require('express');
const multer = require('multer');
const path = require('path');
const db = require('../config/db');
const router = express.Router();

// Configure multer for image uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: function (req, file, cb) {
    const filetypes = /jpeg|jpg|png|gif/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// Get all banners
router.get('/banners', async (req, res) => {
  try {
    const [banners] = await db.execute('SELECT * FROM banners ORDER BY created_at DESC');
    res.status(200).json(banners);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create a new banner
router.post('/banners', upload.single('image'), async (req, res) => {
  try {
    const { title, subtitle, button_text, button_link, is_active } = req.body;
    const image_url = req.file ? `/uploads/${req.file.filename}` : null;
    
    if (!image_url) {
      return res.status(400).json({ message: 'Image is required' });
    }

    const [result] = await db.execute(
      'INSERT INTO banners (title, subtitle, image_url, button_text, button_link, is_active) VALUES (?, ?, ?, ?, ?, ?)',
      [title, subtitle, image_url, button_text, button_link, is_active || true]
    );
    
    const [newBanner] = await db.execute('SELECT * FROM banners WHERE id = ?', [result.insertId]);
    res.status(201).json(newBanner[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update a banner
router.put('/banners/:id', upload.single('image'), async (req, res) => {
  try {
    const { id } = req.params;
    const { title, subtitle, button_text, button_link, is_active } = req.body;
    
    let image_url;
    let query;
    let params;
    
    if (req.file) {
      image_url = `/uploads/${req.file.filename}`;
      query = 'UPDATE banners SET title = ?, subtitle = ?, image_url = ?, button_text = ?, button_link = ?, is_active = ? WHERE id = ?';
      params = [title, subtitle, image_url, button_text, button_link, is_active, id];
    } else {
      query = 'UPDATE banners SET title = ?, subtitle = ?, button_text = ?, button_link = ?, is_active = ? WHERE id = ?';
      params = [title, subtitle, button_text, button_link, is_active, id];
    }
    
    await db.execute(query, params);
    
    const [updatedBanner] = await db.execute('SELECT * FROM banners WHERE id = ?', [id]);
    res.status(200).json(updatedBanner[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete a banner
router.delete('/banners/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await db.execute('DELETE FROM banners WHERE id = ?', [id]);
    res.status(200).json({ message: 'Banner deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all categories
router.get('/categories', async (req, res) => {
  try {
    const [categories] = await db.execute('SELECT * FROM categories ORDER BY name');
    res.status(200).json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create a new category
router.post('/categories', async (req, res) => {
  try {
    const { name, icon_name, item_count, is_active } = req.body;
    
    const [result] = await db.execute(
      'INSERT INTO categories (name, icon_name, item_count, is_active) VALUES (?, ?, ?, ?)',
      [name, icon_name, item_count || 0, is_active || true]
    );
    
    const [newCategory] = await db.execute('SELECT * FROM categories WHERE id = ?', [result.insertId]);
    res.status(201).json(newCategory[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update a category
router.put('/categories/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, icon_name, item_count, is_active } = req.body;
    
    await db.execute(
      'UPDATE categories SET name = ?, icon_name = ?, item_count = ?, is_active = ? WHERE id = ?',
      [name, icon_name, item_count, is_active, id]
    );
    
    const [updatedCategory] = await db.execute('SELECT * FROM categories WHERE id = ?', [id]);
    res.status(200).json(updatedCategory[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete a category
router.delete('/categories/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await db.execute('DELETE FROM categories WHERE id = ?', [id]);
    res.status(200).json({ message: 'Category deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all food items
router.get('/food-items', async (req, res) => {
  try {
    const [items] = await db.execute(`
      SELECT fi.*, c.name as category_name 
      FROM food_items fi 
      LEFT JOIN categories c ON fi.category_id = c.id 
      ORDER BY fi.created_at DESC
    `);
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create a new food item
router.post('/food-items', upload.single('image'), async (req, res) => {
  try {
    const { name, description, price, rating, prep_time, category_id, is_featured, is_active } = req.body;
    const image_url = req.file ? `/uploads/${req.file.filename}` : null;
    
    const [result] = await db.execute(
      'INSERT INTO food_items (name, description, price, rating, prep_time, image_url, category_id, is_featured, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [name, description, price, rating || 0, prep_time || 15, image_url, category_id, is_featured || false, is_active || true]
    );
    
    const [newItem] = await db.execute(`
      SELECT fi.*, c.name as category_name 
      FROM food_items fi 
      LEFT JOIN categories c ON fi.category_id = c.id 
      WHERE fi.id = ?
    `, [result.insertId]);
    
    res.status(201).json(newItem[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update a food item
router.put('/food-items/:id', upload.single('image'), async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price, rating, prep_time, category_id, is_featured, is_active } = req.body;
    
    let image_url;
    let query;
    let params;
    
    if (req.file) {
      image_url = `/uploads/${req.file.filename}`;
      query = 'UPDATE food_items SET name = ?, description = ?, price = ?, rating = ?, prep_time = ?, image_url = ?, category_id = ?, is_featured = ?, is_active = ? WHERE id = ?';
      params = [name, description, price, rating, prep_time, image_url, category_id, is_featured, is_active, id];
    } else {
      query = 'UPDATE food_items SET name = ?, description = ?, price = ?, rating = ?, prep_time = ?, category_id = ?, is_featured = ?, is_active = ? WHERE id = ?';
      params = [name, description, price, rating, prep_time, category_id, is_featured, is_active, id];
    }
    
    await db.execute(query, params);
    
    const [updatedItem] = await db.execute(`
      SELECT fi.*, c.name as category_name 
      FROM food_items fi 
      LEFT JOIN categories c ON fi.category_id = c.id 
      WHERE fi.id = ?
    `, [id]);
    
    res.status(200).json(updatedItem[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete a food item
router.delete('/food-items/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await db.execute('DELETE FROM food_items WHERE id = ?', [id]);
    res.status(200).json({ message: 'Food item deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// Get active food items with optional filters
router.get('/food-items', async (req, res) => {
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
});

// Get active categories only
router.get('/categories/active', async (req, res) => {
  try {
    const [categories] = await db.execute(
      'SELECT * FROM categories WHERE is_active = true ORDER BY name'
    );
    res.status(200).json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get active banners only
router.get('/banners/active', async (req, res) => {
  try {
    const [banners] = await db.execute(
      'SELECT * FROM banners WHERE is_active = true ORDER BY created_at DESC'
    );
    res.status(200).json(banners);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;