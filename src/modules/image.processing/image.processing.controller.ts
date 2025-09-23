import { NextFunction, Request, Response } from "express";
import { ImageQuery } from "./image.processing.types";
import { StringObject } from "../../utils/util.types";
import { UtilProcessImage } from "../../utils/util.proces.image";

export class ImageProcessingController {
  public async ImageProcess(req: Request<StringObject, StringObject, ImageQuery>, res: Response, next: NextFunction) {
    try {
      console.log("req.query", req.query);

      const { filename, width, height }: ImageQuery = req.query;
      if (!filename) {
        return res.status(400).json({
          error: "Missing required parameter",
          message: "The filename parameter is required.",
        });
      }

      const widthNumber = width ? parseInt(width as string, 10) : undefined;
      const heightNumber = height ? parseInt(height as string, 10) : undefined;

      const bufferProcessImage = await UtilProcessImage(filename, widthNumber, heightNumber);

      res.sendFile(bufferProcessImage);
    } catch (error) {
      console.log("error from  Image Processing Controller", error);
      next(error);
    }
  }
}
