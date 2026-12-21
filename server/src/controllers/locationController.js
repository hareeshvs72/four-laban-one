import { heroStages, locationData } from '../models/locationModel.js';

/**
 * GET /api/location
 * Returns store details and scrollytelling hero stage definitions.
 */
export function getLocation(_req, res) {
  res.json({
    location: locationData,
    heroStages,
  });
}
