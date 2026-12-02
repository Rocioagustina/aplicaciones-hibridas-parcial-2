import { Router } from 'express'
import BandController from '../controllers/bandController.js'

const router = Router();
const controller = new BandController();

router.get('/',       controller.getAll);
router.get('/:id',    controller.getById);
router.get('/:id/concerts', controller.getConcertsByBand);  
router.post('/',      controller.create);
router.put('/:id',    controller.update);
router.delete('/:id', controller.delete);

export default router