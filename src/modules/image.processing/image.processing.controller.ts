import path from "node:path";
import fs from "node:fs";
import { NextFunction, Request, Response } from "express";
import { ImageQuery } from "./image.processing.types";
import { StringObject } from "../../utils/util.types";
import { UtilProcessImage } from "../../utils/util.process.image";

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
      res.status(400).send("Bad Request");
      next(error);
    }
  }

  public ClearCacheImages(req: Request, res: Response, next: NextFunction) {
    try {
      const cacheDir = path.join(__dirname, "../../../assets/thumb");

      if (!fs.existsSync(cacheDir)) {
        return;
      }

      const files = fs.readdirSync(cacheDir);

      for (const file of files) {
        const filePath = path.join(cacheDir, file);
        fs.unlinkSync(filePath);
        console.log(`Cleared cached file: ${file}`);
      }

      res.send();
    } catch (error) {
      console.error("Error clearing cache:", error);
    }
  }
}
