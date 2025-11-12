import express from "express";
import path from "path";
import userRoutes from "./routes/user.routes";
import { sequelize } from "./config/database";

const app = express();

app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use("/users", userRoutes);
app.get("/", (req, res) => res.render("index"));

sequelize.sync().then(() => console.log("Database synced"));

export default app;
