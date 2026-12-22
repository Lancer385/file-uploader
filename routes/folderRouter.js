import {
  createFolderPost,
  deleteFolderPost,
  editFolderPost,
  folderGet,
  rootFolderFilesGet,
  uploadPost,
} from "../controllers/folderController.js";
import { Router } from "express";
import { upload } from "../middlewares/multer.js";

const folderRouter = Router();

folderRouter.get("/", rootFolderFilesGet);
folderRouter.get("/folder/:dest", folderGet);
folderRouter.post("/create", createFolderPost);
folderRouter.post("/folder/:dest/create", createFolderPost);
folderRouter.post("/folder/:dest/edit", editFolderPost);
folderRouter.post("/folder/:dest/delete", deleteFolderPost);
folderRouter.post("/upload-file", upload.single("uploaded_file"), uploadPost);
folderRouter.post(
  "/folder/:dest/upload",
  upload.single("uploaded_file"),
  uploadPost,
);
export default folderRouter;
