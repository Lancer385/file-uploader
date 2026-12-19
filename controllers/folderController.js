import {
  getFolder,
  getRootFolders,
  createFolder,
} from "../db/folderQueries.js";

async function rootFoldersGet(req, res) {
  try {
    const folders = await getRootFolders(req.user.id);
    res.render("myFiles", { folders: folders });
  } catch (error) {
    throw new Error(error);
  }
}

export { rootFoldersGet };
