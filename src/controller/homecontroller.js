import userService from "../services/user_service.js";

class HomeController {
    async getHomePage(req, res) {
        return res.render("home.ejs");
    }

    async getAboutPage(req, res) {
        return res.render("about.ejs");
    }

    async getCRUD(req, res) {
        let users = await userService.getAllUsers();
        return res.render("crud.ejs", { users: users });
    }

    async postCRUD(req, res) {
        await userService.createUser(req.body);
        return res.redirect("/crud");
    }

    async getFindAllCrud(req, res) {
        const result = await userService.getAllUsers();
        return res.json(result);
    }

    async getEditCRUD(req, res) {
        const userId = req.query.id;
        const user = await userService.getUserById(userId);
        return res.render("edit.ejs", { user: user });
    }

    async putCRUD(req, res) {
        await userService.updateUser(req.body);
        return res.redirect("/crud");
    }

    async deleteCRUD(req, res) {
        const id = req.query.id;
        await userService.deleteUser(id);
        return res.redirect("/crud");
    }
}

export default new HomeController();
