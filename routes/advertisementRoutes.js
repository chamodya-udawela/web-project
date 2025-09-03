const express = require('express');
const router = express.Router();
const {
  createAdvertisement,
  getAdvertisements,
  getAdvertisement,
  updateAdvertisement,
  deleteAdvertisement
} = require('../controllers/advertisementController');
const { upload, handleMulterError } = require('../middleware/upload');
const { 
  validateCreateAdvertisement, 
  validateUpdateAdvertisement 
} = require('../middleware/validation');

// Routes
// GET /api/ads - Get all advertisements with pagination
router.get('/', getAdvertisements);

// GET /api/ads/:id - Get single advertisement
router.get('/:id', getAdvertisement);

// POST /api/ads - Create new advertisement
router.post('/', 
  upload,
  handleMulterError,
  validateCreateAdvertisement,
  createAdvertisement
);

// PUT /api/ads/:id - Update advertisement
router.put('/:id',
  upload,
  handleMulterError,
  validateUpdateAdvertisement,
  updateAdvertisement
);

// DELETE /api/ads/:id - Delete advertisement
router.delete('/:id', deleteAdvertisement);

module.exports = router;
