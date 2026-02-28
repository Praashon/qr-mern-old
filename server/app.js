require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bodyparser = require("body-parser");
const db = require("./db");

const userRouter = require("./Route/UserRoute");
const qrRouter = require("./Route/QRRoute");

const app = express();
app.use(bodyparser.json());
app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.use("/userapi", userRouter);
app.use("/qrapi", qrRouter);

const port = process.env.PORT;

app.listen(port, (req, res) => {
  console.log(`Server is running on port ${port}`);
});
