import { Router } from "express";

import { ImageProcessingController } from "./image.processing.controller";
import { BaseUrl } from "../../common/common.constants";

export const router = Router();

const imageProcessingController = new ImageProcessingController();

router.get("/", imageProcessingController.ImageProcess);
router.get("/clear-all", imageProcessingController.ClearCacheImages);

// export const userRouter = router;
