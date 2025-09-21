import { NextFunction, Request, Response } from "express";
import { ImageQuery } from "./image.processing.types";
import { StringObject } from "../../utils/util.types";

export class ImageProcessingController {
  public async ImageProcess(req: Request<StringObject, StringObject, ImageQuery>, res: Response, next: NextFunction) {
    try {
      const { filename, width, height }: ImageQuery = req.body;
      if (!filename) {
        return res.status(400).json({
          error: "Missing required parameter",
          message: "The filename parameter is required.",
        });
      }
    } catch (error) {
      console.log("error from  Image Processing Controller", error);
      next(error);
    }
  }
}
