import { v2 as cloudinary } from 'cloudinary';
import { CloudinaryStorage } from 'multer-storage-cloudinary';

cloudinary.config({
  cloud_name: 'furan',
  api_key: '643256419524162',
  api_secret: 'EMWXmfhg9xYq4mI6vb-w3xZcSB8'
});

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'uploads',
    allowed_formats: ['jpg', 'png', 'jpeg', 'webp']
  }
});

export { cloudinary, storage };