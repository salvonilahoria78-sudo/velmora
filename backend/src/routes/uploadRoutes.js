
import express from "express";
import multer from "multer";
import cloudinary from "../config/cloudinary.js";

const router = express.Router();

// Multer memory storage
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 10,
  },
});

// Common Cloudinary upload function
const uploadToCloudinary = (file) => {
  return new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(
        { folder: "my-uploads", resource_type: "image" },
        (error, result) => {
          if (error) return reject(error);

          resolve({
            url: result.secure_url,
            public_id: result.public_id,
          });
        }
      )
      .end(file.buffer);
  });
};

// SINGLE IMAGE UPLOAD
router.post("/", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Please upload an image",
      });
    }

    const result = await uploadToCloudinary(req.file);

    return res.status(200).json({
      message: "Image uploaded successfully",
      ...result,
    });
  } catch (error) {
    console.error("Cloudinary upload error:", error);

    return res.status(500).json({
      message: "Image upload failed",
    });
  }
});

// MULTIPLE IMAGE UPLOAD
router.post("/multiple", upload.array("images", 10), async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        message: "Please upload images",
      });
    }

    const results = await Promise.all(
      req.files.map((file) => uploadToCloudinary(file))
    );

    return res.status(200).json({
      message: "Multiple images uploaded successfully",
      images: results,
    });
  } catch (error) {
    console.error("Multiple upload error:", error);

    return res.status(500).json({
      message: "Multiple image upload failed",
    });
  }
});

export default router;
