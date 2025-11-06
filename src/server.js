import dotenv from "dotenv";
dotenv.config();

import express from "express";
import configViewEngine from "./config/viewEngine.js";
import initWebRoute from "./route/web.js";

import bodyParser from "body-parser";  // nếu bạn dùng

const app = express();

// middlewares
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// view engine
configViewEngine(app);

// routes
initWebRoute(app);

// run server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
