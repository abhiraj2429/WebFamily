export interface Photo {
  _id: string;
  title: string;
  description: string;
  filename: string;
  originalName: string;
  category: 'travel' | 'food' | 'play' | 'memories' | 'home';
  uploadDate: string;
  tags: string[];
}