import { naturePillars } from '../models/natureModel.js';

/**
 * GET /api/nature
 * Returns the four Four Laban philosophy pillars.
 */
export function getNaturePillars(_req, res) {
  res.json({
    count: naturePillars.length,
    pillars: naturePillars,
  });
}
