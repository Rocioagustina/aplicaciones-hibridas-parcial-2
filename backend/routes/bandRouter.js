import { Router } from 'express'
import BandController from '../controllers/bandController.js'
import authMiddleware from '../middlewares/authMiddleware.js'

const router = Router();
const controller = new BandController();

router.get('/',             controller.getAll);
router.get('/:id',          controller.getById);
router.get('/:id/concerts', controller.getConcertsByBand);
router.post('/',            authMiddleware, controller.create);
router.put('/:id',          authMiddleware, controller.update);
router.delete('/:id',       authMiddleware, controller.delete);

export default router;