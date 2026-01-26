import express from "express";
import { prisma } from "../lib/prisma";

const app = express();
const port = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.post("/users", async (req, res) => {
  const user = await prisma.user.create({
    data: {
      email: "dr.blaze98@gmail.com",
      username: "shiffted",
      password: "securepassword123",
    },
  });
  res.json(user);
});

app.get("/users", async (req, res) => {
  const users = await prisma.user.findMany();
  res.json(users);
});

app.listen(port, () => {
  return console.log(`Express is listening at http://localhost:${port}`);
});
