import request from "supertest";

import path from "path";
import fs from "fs";
import sharp from "sharp";
import app from "../../../server";

describe("Images Route", () => {
  const testImageName = "test.jpg";
  const testImagePath = path.join(__dirname, "../../../../assets/images", testImageName);


  //http://localhost:3000/api/v1/image?filename=fjord.jpg&width=250&height=450
  //http://localhost:3000/api/v1/image/clear-all
  describe("GET /api/images", () => {
    it("should return 400 when filename is missing", async () => {
      const response = await request(app).get("/api/v1/image").expect(400);

      expect(response.body.error).toBe("Missing required parameter");
    });

    it("should return 400 for invalid width", async () => {
      const response = await request(app).get("/api/v1/image").query({ filename: testImageName, width: "invalid" }).expect(400);

      expect(response.body.error).toBe("Invalid width parameter");
    });

    it("should return 400 for invalid height", async () => {
      const response = await request(app).get("/api/v1/image").query({ filename: testImageName, height: "-100" }).expect(400);

      expect(response.body.error).toBe("Invalid height parameter");
    });

    it("should return 400 for invalid filename with path traversal", async () => {
      const response = await request(app).get("/api/v1/image").query({ filename: "../../../etc/passwd" }).expect(400);

      expect(response.body.error).toBe("Invalid filename");
    });

    it("should return 404 for non-existent image", async () => {
      const response = await request(app).get("/api/v1/image").query({ filename: "non-existent.jpg" }).expect(404);

      expect(response.body.error).toBe("Image not found");
    });

    it("should return image without dimensions", async () => {
      const response = await request(app).get("/api/v1/image").query({ filename: testImageName }).expect(200);

      expect(response.headers["content-type"]).toBe("image/jpeg");
      expect(response.body.length).toBeGreaterThan(0);
    });

    it("should return resized image with dimensions", async () => {
      const response = await request(app)
        .get("/api/v1/image")
        .query({ filename: testImageName, width: "200", height: "150" })
        .expect(200);

      expect(response.headers["content-type"]).toBe("image/jpeg");
      expect(response.body.length).toBeGreaterThan(0);
    });
  });
});
