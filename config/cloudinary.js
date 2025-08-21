const { v2: cloudinary } = require("cloudinary");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const multer = require("multer");

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "inknest_uploads",
    allowed_formats: ["jpg", "png", "pdf"],
  },
});

const upload = multer({
  storage,
  fileFilter: (_req, file, cb) => {
    /\.(jpe?g|png|pdf)$/i.test(file.originalname)
      ? cb(null, true)
      : cb(new Error("Invalid file type"));
  },
});

module.exports = upload;
