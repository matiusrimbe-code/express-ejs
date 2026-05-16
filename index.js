const path = require("path");
const express = require("express");
const app = express();
const port = 8080;
const dataTags = require("./data.json");
const e = require("express");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));
app.use(express.static(path.join(__dirname, "/public")));

app.get("/", (req, res) => {
  const data = "Home";
  res.render("home", { data });
});

app.get("/rand", (req, res) => {
  const data = "Random";
  const num = Math.floor(Math.random() * 10) + 1;
  res.render("random", { num, data });
});

app.get("/t/:tag", (req, res) => {
  const { tag } = req.params;
  const data = dataTags[tag.toLowerCase()];
  if (data) {
    res.render("tag", { data });
  } else {
    res.render("notfound", { tag });
  }
});

app.get("/cats", (req, res) => {
  const cats = ["felix", "posa", "balao", "levi"];
  res.render("cats", { cats });
});

app.listen(port, () => {
  console.log("App listening on http://localhost:" + port);
});
