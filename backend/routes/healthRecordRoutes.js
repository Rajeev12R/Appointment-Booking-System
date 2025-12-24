import express from 'express';
import { 
  uploadHealthRecord, 
  deleteHealthRecord 
} from '../controllers/healthRecordController.js';
import { protect, isPatient } from '../middleware/auth.js';
import { uploadDocument } from '../middleware/upload.js';

const router = express.Router();

router.use(protect);
router.use(isPatient);

router.post('/', uploadDocument.single('document'), uploadHealthRecord);
router.delete('/:id', deleteHealthRecord);

export default router;