import userService from "../services/user_service.js";

class HomeController {
    async getHomePage(req, res) {
        return res.send("Home Page");
    }

    async getAboutPage(req, res) {
        return res.send("About Page");
    }

    async getCRUD(req, res) {
        let users = await userService.getAllUsers();
        return res.render("crud.ejs", { users: users });
    }

    async postCRUD(req, res) {
        const result = await userService.createUser(req.body);
        return res.json(result);
    }

    async getFindAllCrud(req, res) {
        const result = await userService.getAllUsers();
        return res.json(result);
    }

    async getEditCRUD(req, res) {
        const userId = req.query.id;
        const user = await userService.getUserById(userId);
        return res.json(user);
    }

    async putCRUD(req, res) {
        const result = await userService.updateUser(req.body);
        return res.json(result);
    }

    async deleteCRUD(req, res) {
        const id = req.query.id;
        const result = await userService.deleteUser(id);
        return res.json(result);
    }
}

export default new HomeController();
