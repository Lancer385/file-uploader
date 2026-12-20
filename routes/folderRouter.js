import {
  createFolderPost,
  folderGet,
  rootFoldersGet,
} from "../controllers/folderController.js";
import { Router } from "express";

const folderRouter = Router();

folderRouter.get("/", rootFoldersGet);
folderRouter.get("/folder/:dest", folderGet);
folderRouter.post("/create", createFolderPost);
folderRouter.post("/folder/:dest/create", createFolderPost);
export default folderRouter;
