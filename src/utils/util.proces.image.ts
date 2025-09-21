import path from "node:path";

export const processImage = (filename: string, width?: number, height?: number): Promise<Buffer | null> => {
  const sourcePath = path.join(__dirname, "../../src/assets/full", filename);

  return null;
};
