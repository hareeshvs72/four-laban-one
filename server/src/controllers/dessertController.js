import {
  DESSERT_CATEGORIES,
  findDessertById,
  findDesserts,
} from '../models/dessertModel.js';

/**
 * GET /api/desserts?category=Qashtouta
 * Returns filtered Four Laban desserts alongside category metadata.
 */
export function getDesserts(req, res) {
  const category = typeof req.query.category === 'string' ? req.query.category.trim() : 'All';
  const items = findDesserts(category);

  res.json({
    categories: DESSERT_CATEGORIES,
    activeCategory: category || 'All',
    count: items.length,
    desserts: items,
  });
}

/**
 * GET /api/desserts/:id
 * Returns a single dessert item by slug identifier.
 */
export function getDessertById(req, res) {
  const dessert = findDessertById(req.params.id);

  if (!dessert) {
    return res.status(404).json({ error: 'Dessert not found' });
  }

  return res.json({ dessert });
}
