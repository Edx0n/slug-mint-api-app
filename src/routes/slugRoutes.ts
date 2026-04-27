import { Router } from 'express';
import { slugService } from '../services/slugService';
import { CreateSlugSchema } from '../schemas/slug';

const router = Router();
router.get('/', (req, res) => res.json(slugService.getAll()));
router.post('/', (req, res) => {
  const result = CreateSlugSchema.safeParse(req.body);
  if (!result.success) return res.status(400).json(result.error);
  res.status(201).json(slugService.create(result.data.original));
});
router.get('/:id', (req, res) => {
  const s = slugService.getById(req.params.id);
  s ? res.json(s) : res.status(404).send();
});
router.put('/:id', (req, res) => {
  const s = slugService.update(req.params.id, req.body.original);
  s ? res.json(s) : res.status(404).send();
});
router.delete('/:id', (req, res) => {
  slugService.delete(req.params.id) ? res.status(204).send() : res.status(404).send();
});
export default router;