import { Router } from 'express';
import { getAllDoctors, getDoctorById, getDoctorProfile, createDoctorProfile, updateDoctorProfile, getSpecializations } from '../controllers/doctor.controller';
import { authenticate, authenticateWithDbRole, authorize } from '../middleware/auth';

const router = Router();

router.get('/', getAllDoctors);
router.get('/specializations', getSpecializations);
router.get('/profile', authenticateWithDbRole, authorize('doctor'), getDoctorProfile);
router.post('/profile', authenticateWithDbRole, authorize('doctor'), createDoctorProfile);
router.put('/profile', authenticateWithDbRole, authorize('doctor'), updateDoctorProfile);
router.get('/:id', getDoctorById);

export default router;