const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

const Form1 = [];

const form1Validation = (req, res, next) => {
  const { Name, Username, HName, Country, Occupation, RStaus } = req.body;
  if (!Name && !Username && !HName && !Country && !Occupation && !RStaus) {
    const error = new Error("Inputs Missing");
    error.status = 400;

    next(error);
  }
};

app.post("/form1", form1Validation, (req, res) => {
  const { Name, Username, HName, Country, Occupation, RStaus } = req.body;
  const id = Math.floor(Math.random() * 900000) + 100000;
  const user = {
    id: id,
    name: Name,
    username: Username,
    hname: HName,
    country: Country,
    occupation: Occupation,
    rstatus: RStaus,
  };
  Form1.push(user);
  res.status(201).json({ msg: "form 1 done", user });
});

const errMiddleware = (err, req, res, next) => {
  return res.status(err.status).json({ msg: err.message });
};

app.use(errMiddleware);

// getUser()
//   .then((user) => {
//     console.log(user.name);
//     return user.id;
//   })
//   .then((id) => {
//     console.log(id);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

app.listen(5000, () => {
  console.log("server is running...");
});
