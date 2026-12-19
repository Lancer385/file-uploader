import { folderGet, rootFoldersGet } from "../controllers/folderController.js";
import { Router } from "express";

const folderRouter = Router();

folderRouter.get("/", rootFoldersGet);
folderRouter.get("/folder/:dest", folderGet);

export default folderRouter;
