const express = require("express");
const cors = require("cors");
const path = require("path");
const app = express();
const fs = require("fs");
const { timeLog } = require("console");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  fs.readdir("./files", (err, files) => {
    if (err) {
      console.error(err);
      return;
    }
    res.render("index", { files });
  });
});


const inputChecks = (req,res,next)=> {
  const { title, details } = req.body;
       if(!title || !details) {
        return res.status(400).redirect("/");
       }
       next();
}


app.post("/create", inputChecks, (req, res) => {
  const { title, details } = req.body;
  fs.writeFile(`./files/${title.split(" ").join("-")}.txt`, details, (err) => {
    if (err) {
      console.error(err);
      return;
    }
    res.redirect("/");
  });
});

app.post("/delete/:title", (req, res) => {
  const { title } = req.params;
  fs.unlink(`./files/${title}`, (err) => {
    if (err) {
      console.error(err);
      return;
    }
    res.redirect("/");
  });
});

app.get("/file/:filename", (req, res) => {
  const { filename } = req.params;
  fs.readFile(`./files/${filename}`, "utf-8", (err, data) => {
    if (err) {
      console.error(err);
      return;
    }
    res.render("file", { filename: filename, filedata: data });
  });
});

// DYNIMIC ROUTING

// app.get("/profile/:username", (req,res)=>{
//   res.send("Hello " + req.params.username)
// })

// app.get("/author/:username/:age", (req,res)=>{
//   res.send("Hello " + req.params.username + ", you are " + req.params.age + " years old.")
// })

app.listen(3000, () => {
  console.log("server is running.....");
});
