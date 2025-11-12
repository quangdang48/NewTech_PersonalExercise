import { Router } from "express";
import { UserController } from "../controllers/user.controller";

const router = Router();

router.get("/", UserController.list);
router.get("/create", UserController.createPage);
router.post("/create", UserController.create);
router.get("/edit/:id", UserController.editPage);
router.post("/edit/:id", UserController.update);
router.post("/delete/:id", UserController.delete);

export default router;
