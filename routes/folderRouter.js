import { rootFoldersGet } from "../controllers/folderController.js";
import { Router } from "express";

const folderRouter = Router();

folderRouter.get("/", rootFoldersGet);

export default folderRouter;
