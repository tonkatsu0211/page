const express = require("express");
const app = express();
const path = require("path");
const router = express.Router();
const cookieParser = require("cookie-parser");
const session = require("express-session");

router.get(["/"], (req, res, next) => {
  render(req, res, "index", {
    title: "準備中",
    page: "constructing",
    top: "準備中"
  }, "sfs");
});

router.get(["/1_2", "/1_2.html"], (req, res) => {
  render(req, res, "1_2", {
    title: "ストリートファイターS V1.2 アップデートノート",
    page: "sfs/1_2",
    top: "ストリートファイターS V1.2 アップデートノート",
    error: null,
    url: null
  }, "sfs", "sfs");
});

module.exports = router;
