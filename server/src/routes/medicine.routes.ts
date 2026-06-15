import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import { getMedicines, getMedicineById, createMedicine, updateMedicine, deleteMedicine, getCategories, uploadMedicineImage } from '../controllers/medicine.controller';
import { authenticate, authorize } from '../middleware/auth';

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../../uploads'));
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|gif|webp|avif/;
    const ext = allowed.test(path.extname(file.originalname).toLowerCase());
    const mime = allowed.test(file.mimetype.split('/')[1]) || file.mimetype === 'image/avif';
    if (ext || mime) cb(null, true);
    else cb(new Error('Only image files are allowed'));
  },
});

const router = Router();

router.get('/', getMedicines);
router.get('/categories', getCategories);
router.post('/upload-image', authenticate, authorize('admin', 'pharmacist'), upload.single('image'), uploadMedicineImage);
router.get('/:id', getMedicineById);
router.post('/', authenticate, authorize('admin', 'pharmacist'), createMedicine);
router.put('/:id', authenticate, authorize('admin', 'pharmacist'), updateMedicine);
router.delete('/:id', authenticate, authorize('admin', 'pharmacist'), deleteMedicine);

export default router;