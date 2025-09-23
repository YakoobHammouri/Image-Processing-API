import path from "node:path";
import fs from "node:fs";
import sharp from "sharp";

export const validExtensions = [".jpg", ".jpeg", ".png", ".webp"];
export const SOURCE_IMAGES_PATH = () => path.join(__dirname, "../../assets/images");

export const PROCESSED_IMAGES_PATH = () => path.join(__dirname, "../../assets/thumb");

export const UtilProcessImage = async (filename: string, width?: number, height?: number): Promise<string> => {
  if (!filename) {
    throw new Error("Filename is required");
  }

  const fileExtension = path.extname(filename).toLowerCase();
  if (!validExtensions.includes(fileExtension)) {
    throw new Error("Invalid file format. Supported formats: jpg, jpeg, png, webp");
  }

  if (width !== undefined && (isNaN(width) || width <= 0)) {
    throw new Error('Width must be a positive number');
  }

  if (height !== undefined && (isNaN(height) || height <= 0)) {
    throw new Error('Height must be a positive number');
  }


  const sourcePath = path.join(SOURCE_IMAGES_PATH(), filename);

  console.log("sourcePath", sourcePath);

  if (!fs.existsSync(sourcePath)) {
    throw new Error("Source image not found");
  }

  const name = path.parse(filename).name;
  console.log("name", name);
  const extension = path.extname(filename);
  console.log("extension", extension);

  let outputFilename = name;
  if (width) outputFilename += `_w${width}`;
  if (height) outputFilename += `_h${height}`;
  outputFilename += extension;

  const outputPath = path.join(PROCESSED_IMAGES_PATH(), outputFilename);

  // check if file exist "cache"
  if (fs.existsSync(outputPath)) {
    return outputPath;
  }

  console.log("outputFilename", outputFilename);

  console.log(`Processing new image: ${filename} (${width}x${height})`);

  let _sharp = sharp(sourcePath);

  if (width && height) {
    _sharp = _sharp.resize(width, height, {
      fit: "cover",
      position: "center",
    });
  } else if (width) {
    _sharp = _sharp.resize(width, null);
  } else if (height) {
    _sharp = _sharp.resize(null, height);
  } else {
    _sharp = _sharp.jpeg({
      quality: 80,
      progressive: true,
      mozjpeg: true,
    });
  }

  if (!fs.existsSync(path.dirname(outputPath))) {
    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  }
  await _sharp.toFile(outputPath);

  return outputPath;
};
