import express from "express";
import ConcertController from "../controllers/concertController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();
const controller = new ConcertController();

router.get("/", controller.getAll);
router.get("/:id", controller.getById);
router.post("/", authMiddleware, controller.create);
router.put("/:id", authMiddleware, controller.update);
router.delete("/:id", authMiddleware, controller.delete);

export default router;