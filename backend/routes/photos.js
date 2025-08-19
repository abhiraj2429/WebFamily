const express = require('express');
const router = express.Router();
const Photo = require('../models/Photo');
const upload = require('../middleware/upload');
const logger = require('../config/logger');

// Get all photos by category
router.get('/:category', async (req, res) => {
  try {
    const { category } = req.params;
    logger.info('Fetching photos', { category, action: 'get_photos' });
    const photos = await Photo.find({ category }).sort({ uploadDate: -1 });
    logger.info('Photos retrieved successfully', { category, count: photos.length });
    res.json(photos);
  } catch (error) {
    logger.error('Error fetching photos', { category: req.params.category, error: error.message });
    res.status(500).json({ message: error.message });
  }
});

// Upload photo
router.post('/upload', upload.single('photo'), async (req, res) => {
  try {
    const { title, description, category, tags } = req.body;
    logger.info('Photo upload started', { title, category, action: 'upload_photo' });
    
    const photo = new Photo({
      title,
      description,
      filename: req.file.filename,
      originalName: req.file.originalname,
      category,
      tags: tags ? tags.split(',').map(tag => tag.trim()) : []
    });

    await photo.save();
    logger.info('Photo uploaded successfully', { 
      photoId: photo._id, 
      title, 
      category, 
      filename: req.file.filename 
    });
    res.status(201).json(photo);
  } catch (error) {
    logger.error('Photo upload failed', { 
      title: req.body.title, 
      category: req.body.category, 
      error: error.message 
    });
    res.status(400).json({ message: error.message });
  }
});

// Delete photo
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    logger.info('Photo deletion started', { photoId: id, action: 'delete_photo' });
    const deletedPhoto = await Photo.findByIdAndDelete(id);
    if (deletedPhoto) {
      logger.info('Photo deleted successfully', { 
        photoId: id, 
        title: deletedPhoto.title, 
        category: deletedPhoto.category 
      });
    }
    res.json({ message: 'Photo deleted successfully' });
  } catch (error) {
    logger.error('Photo deletion failed', { photoId: req.params.id, error: error.message });
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;