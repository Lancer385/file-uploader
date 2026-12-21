import {
  getFolder,
  getRootFolders,
  createFolder,
  updateFolderName,
  deleteFolder,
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

async function createFolderPost(req, res) {
  try {
    const name = req.body.folder_name;
    if (req.params.dest !== undefined) {
      await createFolder(name, req.user.id, req.params.dest);
      res.redirect(`/myfiles/folder/${req.params.dest}`);
    } else {
      await createFolder(name, req.user.id);
      res.redirect(`/myfiles`);
    }
  } catch (error) {
    throw new Error(error);
  }
}

async function editFolderPost(req, res) {
  const name = req.body.folder_name;
  try {
    const result = await updateFolderName(name, req.user.id, req.params.dest);
    return res.json({ name: result.name, dest: result.dest });
  } catch (error) {
    throw new Error(error);
  }
}

async function deleteFolderPost(req, res) {
  console.log(req);
  try {
    await deleteFolder(req.user.id, req.params.dest);
    return res.sendStatus(204);
  } catch (error) {
    throw new Error(error);
  }
}
export {
  rootFoldersGet,
  folderGet,
  createFolderPost,
  editFolderPost,
  deleteFolderPost,
};
