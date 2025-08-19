import React, { useState, useEffect } from 'react';
import PhotoGrid from '../components/PhotoGrid';
import PhotoUpload from '../components/PhotoUpload';
import { Photo } from '../types/Photo';
import { photoService } from '../services/api';

const Home: React.FC = () => {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);

  const loadPhotos = async () => {
    try {
      const data = await photoService.getPhotosByCategory('home');
      setPhotos(data);
    } catch (error) {
      console.error('Failed to load photos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await photoService.deletePhoto(id);
      setPhotos(photos.filter(photo => photo._id !== id));
    } catch (error) {
      console.error('Failed to delete photo:', error);
    }
  };

  useEffect(() => {
    loadPhotos();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Welcome to Our Love Story 💕
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            A place where we capture and share our beautiful moments together
          </p>
          <PhotoUpload category="home" onUploadSuccess={loadPhotos} />
        </div>

        {loading ? (
          <div className="text-center">Loading...</div>
        ) : (
          <PhotoGrid photos={photos} onDelete={handleDelete} />
        )}
      </div>
    </div>
  );
};

export default Home;