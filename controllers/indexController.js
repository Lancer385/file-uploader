async function indexGet(req, res) {
  res.render("index", { user: req.user });
}

async function uploadedPost(req, res) {
  console.log(req.file, req.body);
  res.redirect("/");
}
export { indexGet, uploadedPost };
