import {
  createFolderPost,
  deleteFolderPost,
  editFolderPost,
  folderGet,
  rootFoldersGet,
} from "../controllers/folderController.js";
import { Router } from "express";

const folderRouter = Router();

folderRouter.get("/", rootFoldersGet);
folderRouter.get("/folder/:dest", folderGet);
folderRouter.post("/create", createFolderPost);
folderRouter.post("/folder/:dest/create", createFolderPost);
folderRouter.post("/folder/:dest/edit", editFolderPost);
folderRouter.post("/folder/:dest/delete", deleteFolderPost);
export default folderRouter;
