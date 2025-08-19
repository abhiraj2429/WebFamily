# WebFamily - Couple's Love Story Website

A dynamic website for couples to share and organize their memories through photos across different categories.

## Features

- **Multiple Categories**: Home, Travel, Food, Play, and Memories
- **Photo Upload**: Dynamic photo upload with metadata (title, description, tags)
- **Responsive Design**: Beautiful love-themed UI with Tailwind CSS
- **Photo Management**: View, organize, and delete photos
- **Real-time Updates**: Instant photo display after upload

## Tech Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **Multer** for file uploads
- **CORS** for cross-origin requests

### Frontend
- **React** with TypeScript
- **React Router** for navigation
- **Tailwind CSS** for styling
- **Axios** for API calls

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)

### Installation

1. **Install all dependencies:**
   ```bash
   npm run install-all
   ```

2. **Start MongoDB** (if using local instance):
   ```bash
   mongod
   ```

3. **Configure environment variables:**
   - Backend environment is already configured in `backend/.env`
   - Update MongoDB URI if needed

4. **Start the application:**
   ```bash
   npm run dev
   ```

This will start:
- Backend server on http://localhost:5000
- Frontend development server on http://localhost:3000

## Usage

1. **Navigate** through different sections using the top navigation
2. **Upload photos** by clicking the "📸 Add Photo" button
3. **Fill in details** like title, description, and tags
4. **View photos** in a responsive grid layout
5. **Delete photos** using the trash icon on each photo card

## Project Structure

```
WebFamily/
├── backend/
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API endpoints
│   ├── middleware/      # Upload middleware
│   ├── uploads/         # Uploaded images
│   └── server.js        # Express server
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── services/    # API services
│   │   └── types/       # TypeScript types
│   └── public/          # Static assets
└── package.json         # Root package.json
```

## API Endpoints

- `GET /api/photos/:category` - Get photos by category
- `POST /api/photos/upload` - Upload new photo
- `DELETE /api/photos/:id` - Delete photo

## Customization

- **Colors**: Modify love-themed colors in `tailwind.config.js`
- **Categories**: Add new categories in the Photo model and frontend
- **Storage**: Extend to cloud storage (AWS S3, Cloudinary) by modifying upload middleware
- **Features**: Add photo editing, albums, or sharing capabilities

## Logging & Monitoring

### ELK Stack Integration

The application includes comprehensive logging with ELK (Elasticsearch, Logstash, Kibana) stack integration:

#### Log Structure
```json
{
  "timestamp": "2024-01-15T10:30:00.000Z",
  "level": "info",
  "service": "webfamily-backend",
  "action": "upload_photo",
  "category": "travel",
  "photoId": "65a5b2c3d4e5f6789",
  "title": "Beach Sunset",
  "message": "Photo uploaded successfully"
}
```

#### Key Log Events
- **Photo Operations**: Upload, delete, fetch by category
- **HTTP Requests**: All API calls with response times
- **Database Operations**: MongoDB connection and query logs
- **Error Tracking**: Detailed error logs with stack traces

#### ELK Setup

1. **Start ELK Stack:**
   ```bash
   docker-compose up -d
   ```

2. **Access Kibana Dashboard:**
   - URL: http://localhost:5601
   - Import dashboard: `elk/kibana-dashboard.json`

3. **Elasticsearch Queries:**
   ```bash
   # Search photo uploads
   curl "http://localhost:9200/webfamily-logs-*/_search?q=action:upload_photo"
   
   # Search by category
   curl "http://localhost:9200/webfamily-logs-*/_search?q=category:travel"
   
   # Error logs
   curl "http://localhost:9200/webfamily-logs-*/_search?q=level:error"
   ```

#### Log Files Location
- **Combined Logs**: `backend/logs/combined.log`
- **Error Logs**: `backend/logs/error.log`
- **Elasticsearch Index**: `webfamily-logs-YYYY.MM.dd`

#### Searchable Fields
- `service`: Application service name
- `action`: Specific operation (upload_photo, delete_photo, get_photos)
- `category`: Photo category (travel, food, play, memories, home)
- `photoId`: Unique photo identifier
- `title`: Photo title
- `level`: Log level (info, error, warn)
- `timestamp`: ISO8601 timestamp
- `message`: Human-readable log message

### Monitoring Queries

#### Popular Kibana Searches
```
# Photo upload trends
action:"upload_photo" AND timestamp:[now-7d TO now]

# Error analysis
level:"error" AND service:"webfamily-backend"

# Category usage
category:("travel" OR "food" OR "memories")

# Performance monitoring
responseTime:>1000
```

## Future Enhancements

- User authentication for multiple couples
- Photo editing capabilities
- Social sharing features
- Mobile app version
- Cloud storage integration
- Photo albums and collections
- Advanced analytics dashboard
- Real-time log streaming
- Alert notifications for errors