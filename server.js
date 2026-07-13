const express = require("express");
const { resolve } = require("path");
const { PORT } = require("dotenv").config().parsed;
const assetsRouter = require("./routes/assets");

const app = express();

app.use(express.json());
app.use(express.static(resolve("public")));
app.use("/assets", assetsRouter);

app.get("/", (req, res) => {
  res.json({ message: "Gerenciamento de Ativos - API" });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
