const multer = require("multer");
const path = require("path");

// giving folder (where to upload picture)
const upload = (folder) => {

  const storage = multer.diskStorage({

    destination: (req, file, cb) => {
      // 1) null means i dont want to run error, i can pass error so i could force stop it but for now i dont need it 2) folder where i will store this picture
      cb(null, folder);
    },

    filename: (req, file, cb) => {
      //extract the .png and etc
      const ext = path.extname(file.originalname);
      cb(null, Date.now() + ext);
    }

  });

  return multer({ storage });
};

module.exports = upload;