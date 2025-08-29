require("dotenv").config();
const path = require("path");

const express = require("express");
const app = express();

//Define Routers
const indexRouter = require("./routes/indexRouter");

//express template engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

//for express to read forms
app.use(express.urlencoded({ extended: false }));

app.use("/", indexRouter);

// app.use((err, req, res, next) => {
//   console.error(err.stack);
//   res.status(500).render("error", { message: "Internal server error" });
// });

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Express app listening on port ${PORT}`));
