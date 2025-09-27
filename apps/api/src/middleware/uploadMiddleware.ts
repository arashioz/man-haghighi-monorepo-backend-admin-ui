import multer from 'multer';
import path from 'path';
import fs from 'fs';

// اطمینان از وجود پوشه‌های آپلود
const uploadDir = path.join(__dirname, '../static/uploads');
const coursesDir = path.join(uploadDir, 'courses');
const episodesDir = path.join(uploadDir, 'episodes');

if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}
if (!fs.existsSync(coursesDir)) {
    fs.mkdirSync(coursesDir, { recursive: true });
}
if (!fs.existsSync(episodesDir)) {
    fs.mkdirSync(episodesDir, { recursive: true });
}

// تنظیمات multer برای تصاویر
const imageStorage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadPath = file.fieldname === 'courseImage' ? coursesDir : uploadDir;
        cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const ext = path.extname(file.originalname);
        cb(null, file.fieldname + '-' + uniqueSuffix + ext);
    }
});

// تنظیمات multer برای ویدیوها
const videoStorage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, episodesDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const ext = path.extname(file.originalname);
        cb(null, 'video-' + uniqueSuffix + ext);
    }
});

// فیلتر فایل‌ها
const imageFilter = (req: any, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
        return cb(null, true);
    } else {
        cb(new Error('فقط فایل‌های تصویری مجاز هستند!'));
    }
};

const videoFilter = (req: any, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
    const allowedTypes = /mp4|avi|mov|wmv|flv|webm|mkv/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = file.mimetype.startsWith('video/');

    if (mimetype && extname) {
        return cb(null, true);
    } else {
        cb(new Error('فقط فایل‌های ویدیویی مجاز هستند!'));
    }
};

// ایجاد middleware ها
export const uploadImage = multer({
    storage: imageStorage,
    limits: {
        fileSize: 5 * 1024 * 1024, // 5MB
    },
    fileFilter: imageFilter
});

export const uploadVideo = multer({
    storage: videoStorage,
    limits: {
        fileSize: 500 * 1024 * 1024, // 500MB
    },
    fileFilter: videoFilter
});

// تابع کمکی برای حذف فایل
export const deleteFile = (filePath: string) => {
    try {
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
            return true;
        }
        return false;
    } catch (error) {
        console.error('Error deleting file:', error);
        return false;
    }
};

// تابع کمکی برای دریافت URL فایل
export const getFileUrl = (filename: string, type: 'image' | 'video' = 'image') => {
    const baseUrl = process.env.BASE_URL || 'http://localhost:3000';
    const folder = type === 'video' ? 'episodes' : 'courses';
    return `${baseUrl}/static/uploads/${folder}/${filename}`;
};
