import { Router } from "express";
import { ImageProcessingController } from "./image.processing.controller";

export const router = Router();

const imageProcessingController = new ImageProcessingController();

router.get("/", imageProcessingController.ImageProcess);
router.get("/clear-all", imageProcessingController.ClearCacheImages);

// export const userRouter = router;
