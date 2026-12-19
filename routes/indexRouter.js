import { Router } from "express";
import { indexGet, uploadedPost } from "../controllers/indexController.js";
import { upload } from "../middlewares/multer.js";

const indexRouter = Router();

indexRouter.get("/", indexGet);
indexRouter.post("/upload-file", upload.single("uploaded_file"), uploadedPost);
export default indexRouter;
