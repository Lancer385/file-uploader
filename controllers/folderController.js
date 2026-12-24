import "dotenv/config";
import {
  getFolder,
  getRootFolders,
  createFolder,
  updateFolderName,
  deleteFolder,
  uploadFile,
  lookupFile,
  getRootfiles,
  deleteFile,
} from "../db/folderQueries.js";
import { fileTypeFromBuffer } from "file-type";
import { supabase, BUCKET } from "../utils/supabase.js";
import CustomError from "../utils/customError.js";
async function rootFolderFilesGet(req, res) {
  const [folders, files] = await Promise.all([
    getRootFolders(req.user.id),
    getRootfiles(req.user.id),
  ]);
  res.render("myFiles", { user: req.user, folders: folders, files: files });
}

async function folderGet(req, res) {
  try {
    const folder = await getFolder(req.user.id, req.params.dest);
    if (!folder) {
      throw new CustomError("Folder Either Not Found or Private", 404);
    }
    res.render("folder", { user: req.user, folder: folder });
  } catch (error) {
    throw new CustomError("Folder Either Not Found or Private", 404);
  }
}

async function createFolderPost(req, res) {
  const name = req.body.folder_name;
  if (req.params.dest !== undefined) {
    await createFolder(name, req.user.id, req.params.dest);
    res.redirect(`/myfiles/folder/${req.params.dest}`);
  } else {
    await createFolder(name, req.user.id);
    res.redirect(`/myfiles`);
  }
}

async function editFolderPost(req, res) {
  const name = req.body.folder_name;
  const result = await updateFolderName(name, req.user.id, req.params.dest);
  return res.json({ name: result.name, dest: result.dest });
}

async function deleteFolderPost(req, res) {
  await deleteFolder(req.user.id, req.params.dest);
  return res.sendStatus(204);
}

async function uploadPost(req, res) {
  const type = await fileTypeFromBuffer(req.file.buffer);
  // file-type doesn't support text files so i'll put this for now
  if (!type) {
    throw new CustomError("Unsupported File type", 400);
  }
  const uploadPath = `user/${req.user.id}/${crypto.randomUUID()}.${type.ext}`;
  let { data, error } = await supabase.storage
    .from(BUCKET)
    .upload(uploadPath, req.file.buffer, {
      contentType: type.mime,
      cacheControl: "3600",
      upsert: false,
    });
  if (error) {
    throw new CustomError("Upload Failed", 500);
  }
  const info = {
    name: req.file.originalname,
    size: req.file.size,
    mime: type.mime,
    url: data.path,
  };
  try {
    if (req.params.dest !== undefined) {
      await uploadFile(info, req.user.id, req.params.dest);
      res.redirect(`/myfiles/folder/${req.params.dest}`);
    } else {
      await uploadFile(info, req.user.id);
      res.redirect(`/myfiles`);
    }
  } catch (error) {
    // in case of rare scenario where row is inserted but prisma throws an error
    // so we lookup the file to check
    const result = await lookupFile(data.path, req.user.id);
    if (result !== null) {
      throw new CustomError(
        "Unexpected Error occured, but the file was uploaded",
        500,
      );
    }
    // if it isn't inserted, we remove the file from supabase
    const { error: removalError } = await supabase.storage
      .from(BUCKET)
      .remove([uploadPath]);
    if (removalError) {
      console.log(removalError);
    }
    throw new CustomError(`Upload Failed`, 500);
  }
}

async function downloadGet(req, res) {
  const downloadPath = req.params.url.join("/");
  try {
    const file = await lookupFile(downloadPath, req.user.id);
    if (!file) {
      throw new CustomError("File Either Not Found or Private", 404);
    }
    let { data, error } = await supabase.storage
      .from(BUCKET)
      .download(downloadPath);
    if (error) {
      console.log(error);
      throw new CustomError("Download Failed", 500);
    }
    res.attachment(file.name);
    res.type(file.mime);
    const buffer = Buffer.from(await data.arrayBuffer());
    res.send(buffer);
  } catch (error) {
    throw new CustomError("File Either Not Found or Private", 404);
  }
}

async function deleteFilePost(req, res) {
  console.log(req.params.url);
  const path = req.params.url.join("/");
  const { error } = await supabase.storage.from(BUCKET).remove([path]);
  if (error) {
    res.status(500).json({ message: "Unexpected Error Occured" });
  }
  const result = await deleteFile(path, req.user.id);
  if (!result) {
    res.status(404).json({ message: "File not found" });
  }
  return res.sendStatus(204);
}
export {
  rootFolderFilesGet,
  folderGet,
  createFolderPost,
  editFolderPost,
  deleteFolderPost,
  uploadPost,
  downloadGet,
  deleteFilePost,
};
