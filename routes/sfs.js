const express = require("express");
const app = express();
const path = require("path");
const router = express.Router();
const cookieParser = require("cookie-parser");
const session = require("express-session");

router.get(["/"], (req, res, next) => {
  next();
  render(req, res, "index", {
    title: "_tonkatsu_のページ",
    page: "service",
    top: "Webサービス",
    serviceIds,
    serviceNames
  }, "service", "service");
});

router.get(["/:id", "/:id.html"], (req, res, next) => {
  let id = req.params.id;
  if (id != "1.2") next();
  render(req, res, serviceId, {
    title: `ストリートファイターS V${id} アップデートノート`,
    page: `sfs/${id}`,
    top: `ストリートファイターS V${id} アップデートノート`,
    error: null,
    url: null,
    maxFileSize
  }, "sfs", "sfs");
});

module.exports = router;
