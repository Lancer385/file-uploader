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

async function folderGet(req, res) {
  try {
    const folder = await getFolder(req.user.id, req.params.dest);
    res.render("folder", { folder: folder });
  } catch (error) {
    throw new Error(error);
  }
}

export { rootFoldersGet, folderGet };
