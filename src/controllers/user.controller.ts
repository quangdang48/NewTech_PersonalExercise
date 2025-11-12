import { Request, Response } from "express";
import { User } from "../models/user.model";

export class UserController {
  static async list(req: Request, res: Response) {
    const users = await User.findAll();
    res.render("users/list", { users });
  }

  static async createPage(req: Request, res: Response) {
    res.render("users/create");
  }

  static async create(req: Request, res: Response) {
    const { name, email } = req.body;
    await User.create({ name, email });
    res.redirect("/users");
  }

  static async editPage(req: Request, res: Response) {
    const user = await User.findByPk(req.params.id);
    res.render("users/edit", { user });
  }

  static async update(req: Request, res: Response) {
    const { name, email } = req.body;
    await User.update({ name, email }, { where: { id: req.params.id } });
    res.redirect("/users");
  }

  static async delete(req: Request, res: Response) {
    await User.destroy({ where: { id: req.params.id } });
    res.redirect("/users");
  }
}
