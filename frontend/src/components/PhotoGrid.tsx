import React from 'react';
import { Photo } from '../types/Photo';

interface PhotoGridProps {
  photos: Photo[];
  onDelete?: (id: string) => void;
}

const PhotoGrid: React.FC<PhotoGridProps> = ({ photos, onDelete }) => {
  return (
    <div className="photo-grid">
      {photos.map((photo) => (
        <div key={photo._id} className="bg-white rounded-lg shadow-md overflow-hidden">
          <img
            src={`http://localhost:5000/uploads/${photo.filename}`}
            alt={photo.title}
            className="w-full h-64 object-cover"
          />
          <div className="p-4">
            <h3 className="font-bold text-lg mb-2">{photo.title}</h3>
            {photo.description && (
              <p className="text-gray-600 mb-2">{photo.description}</p>
            )}
            {photo.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 mb-2">
                {photo.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-love-pink bg-opacity-20 text-love-purple px-2 py-1 rounded-full text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">
                {new Date(photo.uploadDate).toLocaleDateString()}
              </span>
              {onDelete && (
                <button
                  onClick={() => onDelete(photo._id)}
                  className="text-red-500 hover:text-red-700"
                >
                  🗑️
                </button>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PhotoGrid;