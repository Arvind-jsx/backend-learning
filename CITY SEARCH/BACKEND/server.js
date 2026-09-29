const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

const getUser = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: 7,
        name: "Arvind",
      });
    }, 1000);
  });
};

getUser()
  .then((user) => {
    console.log(user.name);
    return user.id;
  })
  .then((id) => {
    console.log(id);
  })
  .catch((err) => {
    console.log(err); 
  });

app.listen(5000, () => {
  console.log("server is running...");
});
