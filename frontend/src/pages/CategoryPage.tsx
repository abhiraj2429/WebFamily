import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import PhotoGrid from '../components/PhotoGrid';
import PhotoUpload from '../components/PhotoUpload';
import { Photo } from '../types/Photo';
import { photoService } from '../services/api';

const categoryInfo = {
  travel: { title: 'Our Adventures', icon: '✈️', description: 'Places we\'ve explored together' },
  food: { title: 'Delicious Moments', icon: '🍽️', description: 'Meals we\'ve shared and loved' },
  play: { title: 'Fun Times', icon: '🎮', description: 'Games, activities, and playful moments' },
  memories: { title: 'Precious Memories', icon: '💕', description: 'Special moments we treasure' },
};

const CategoryPage: React.FC = () => {
  const { category } = useParams<{ category: string }>();
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);

  const info = categoryInfo[category as keyof typeof categoryInfo];

  const loadPhotos = async () => {
    if (!category) return;
    try {
      const data = await photoService.getPhotosByCategory(category);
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
  }, [category]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!info) {
    return <div>Category not found</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            {info.icon} {info.title}
          </h1>
          <p className="text-lg text-gray-600 mb-6">{info.description}</p>
          <PhotoUpload category={category!} onUploadSuccess={loadPhotos} />
        </div>

        {loading ? (
          <div className="text-center">Loading...</div>
        ) : photos.length === 0 ? (
          <div className="text-center text-gray-500">
            No photos yet. Start by uploading your first memory!
          </div>
        ) : (
          <PhotoGrid photos={photos} onDelete={handleDelete} />
        )}
      </div>
    </div>
  );
};

export default CategoryPage;