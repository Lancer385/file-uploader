import {
  createFolderPost,
  deleteFilePost,
  deleteFolderPost,
  downloadGet,
  editFolderPost,
  folderGet,
  rootFolderFilesGet,
  uploadPost,
} from "../controllers/folderController.js";
import { Router } from "express";
import { upload } from "../middlewares/multer.js";
import { checkAuthentication } from "../middlewares/authCheck.js";

const folderRouter = Router();

folderRouter.get("/", checkAuthentication, rootFolderFilesGet);
folderRouter.get("/folder/:dest", checkAuthentication, folderGet);
folderRouter.post("/create", checkAuthentication, createFolderPost);
folderRouter.post(
  "/folder/:dest/create",
  checkAuthentication,
  createFolderPost,
);
folderRouter.post("/folder/:dest/edit", checkAuthentication, editFolderPost);
folderRouter.post(
  "/folder/:dest/delete",
  checkAuthentication,
  deleteFolderPost,
);
folderRouter.post(
  "/upload-file",
  checkAuthentication,
  upload.single("uploaded_file"),
  uploadPost,
);
folderRouter.post(
  "/folder/:dest/upload",
  checkAuthentication,
  upload.single("uploaded_file"),
  uploadPost,
);

folderRouter.get("/file/download/*url", checkAuthentication, downloadGet);
folderRouter.post("/file/delete/*url", checkAuthentication, deleteFilePost);
export default folderRouter;
