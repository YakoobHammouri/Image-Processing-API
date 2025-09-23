import fs from "fs";
import path from "path";
import { UtilProcessImage } from "../../utils/util.process.image";

describe("ImageProcessor", () => {
  console.log("start  describe");
  const testImage = "test.jpg";
  const sourcePath = path.join(__dirname, "../../../assets/images", testImage);
  const thumbPath = path.join(__dirname, "../../../assets/thumb");

  afterAll(() => {
    // Clean up test files
    if (fs.existsSync(thumbPath)) {
      fs.rmSync(thumbPath, { recursive: true, force: true });
    }
  });

  describe("UtilProcessImage", () => {
    it("should process image with width and height", async () => {
      const outputPath = await UtilProcessImage(testImage, 100, 100);

      expect(outputPath).toBeDefined();
      expect(fs.existsSync(outputPath)).toBeTrue();
    });

    it("should process image with width only", async () => {
      const outputPath = await UtilProcessImage(testImage, 200);

      expect(outputPath).toBeDefined();
      expect(fs.existsSync(outputPath)).toBeTrue();
    });

    it("should process image with height only", async () => {
      const outputPath = await UtilProcessImage(testImage, 150);

      expect(outputPath).toBeDefined();
      expect(fs.existsSync(outputPath)).toBeTrue();
    });

    it("should throw error for missing filename", async () => {
      try {
        await UtilProcessImage("", 100);
        fail("Expected error was not thrown");
      } catch (error) {
        expect((error as Error).message).toContain("Filename is required");
      }
    });

    it("should throw error for invalid width", async () => {
      try {
        await UtilProcessImage(testImage, -100);
        fail("Expected error was not thrown");
      } catch (error) {
        expect((error as Error).message).toContain("Width must be a positive number");
      }
    });

    it("should throw error for non-existent source image", async () => {
      try {
        await UtilProcessImage("nonexistent.jpg", 100);
        fail("Expected error was not thrown");
      } catch (error) {
        expect((error as Error).message).toContain("Source image not found");
      }
    });
  });
});
