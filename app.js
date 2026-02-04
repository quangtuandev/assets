const express = require("express");
const app = express();

app.get("/", (req, res) => {
    res.send("Hello World!");
});

app.use(express.static("public"));

app.listen(3041, () => {
    console.log("Server started on port 3041");
});