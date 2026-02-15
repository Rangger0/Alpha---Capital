import { Response } from 'express';
import { query } from '../config/database';
import { AuthRequest } from '../middleware/auth';

export const getCategories = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.userId;
    const { type } = req.query;
    
    let queryText = `
      SELECT * FROM categories 
      WHERE (user_id = $1 OR user_id = '00000000-0000-0000-0000-000000000000')
    `;
    const params: any[] = [userId];
    
    if (type) {
      queryText += ` AND type = $2`;
      params.push(type);
    }
    
    queryText += ` ORDER BY name ASC`;
    
    const result = await query(queryText, params);
    
    res.json({
      success: true,
      data: result.rows,
    });
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan server',
    });
  }
};

export const createCategory = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.userId;
    const { name, type, color } = req.body;
    
    // Check if category already exists for this user
    const existing = await query(
      'SELECT id FROM categories WHERE user_id = $1 AND name = $2 AND type = $3',
      [userId, name, type]
    );
    
    if (existing.rows.length > 0) {
      res.status(400).json({
        success: false,
        message: 'Kategori dengan nama ini sudah ada',
      });
      return;
    }
    
    const result = await query(
      'INSERT INTO categories (user_id, name, type, color) VALUES ($1, $2, $3, $4) RETURNING *',
      [userId, name, type, color || (type === 'income' ? '#22C55E' : '#EF4444')]
    );
    
    res.status(201).json({
      success: true,
      message: 'Kategori berhasil dibuat',
      data: result.rows[0],
    });
  } catch (error) {
    console.error('Create category error:', error);
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan server',
    });
  }
};

export const updateCategory = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.userId;
    const { id } = req.params;
    const { name, color } = req.body;
    
    // Check if category exists and belongs to user
    const existing = await query(
      'SELECT id FROM categories WHERE id = $1 AND user_id = $2',
      [id, userId]
    );
    
    if (existing.rows.length === 0) {
      res.status(404).json({
        success: false,
        message: 'Kategori tidak ditemukan',
      });
      return;
    }
    
    const result = await query(
      'UPDATE categories SET name = COALESCE($1, name), color = COALESCE($2, color) WHERE id = $3 AND user_id = $4 RETURNING *',
      [name, color, id, userId]
    );
    
    res.json({
      success: true,
      message: 'Kategori berhasil diupdate',
      data: result.rows[0],
    });
  } catch (error) {
    console.error('Update category error:', error);
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan server',
    });
  }
};

export const deleteCategory = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.userId;
    const { id } = req.params;
    
    // Check if category exists and belongs to user
    const existing = await query(
      'SELECT id FROM categories WHERE id = $1 AND user_id = $2',
      [id, userId]
    );
    
    if (existing.rows.length === 0) {
      res.status(404).json({
        success: false,
        message: 'Kategori tidak ditemukan',
      });
      return;
    }
    
    await query('DELETE FROM categories WHERE id = $1 AND user_id = $2', [id, userId]);
    
    res.json({
      success: true,
      message: 'Kategori berhasil dihapus',
    });
  } catch (error) {
    console.error('Delete category error:', error);
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan server',
    });
  }
};
