// server.js
const express = require("express");
const path = require("path");
const app = express();

app.use(express.static(path.join(__dirname, "public")));
app.use("/node_modules", express.static(path.join(__dirname, "node_modules")));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server kører på http://localhost:${PORT}`));