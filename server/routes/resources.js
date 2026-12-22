import { Router } from 'express';
import Resource from '../models/Resource.js';
import requireAdmin from '../middleware/auth.js';
const router = Router();
const fields = b => ({ title: b?.title, category: b?.category, description: b?.description,
  contactNumber: b?.contactNumber, websiteLink: b?.websiteLink });
const found = (res, doc) => doc ? res.json(doc) : res.status(404).json({ message: 'Resource not found' });

router.get('/', async (req, res) => res.json(await Resource.find().sort({ dateAdded: -1 })));
router.get('/:id', async (req, res) => found(res, await Resource.findById(req.params.id)));
router.post('/', requireAdmin, async (req, res) => res.status(201).json(await Resource.create(fields(req.body))));
router.put('/:id', requireAdmin, async (req, res) =>
  found(res, await Resource.findByIdAndUpdate(req.params.id, fields(req.body), { new: true, runValidators: true })));
router.delete('/:id', requireAdmin, async (req, res) => found(res, await Resource.findByIdAndDelete(req.params.id)));
export default router;
