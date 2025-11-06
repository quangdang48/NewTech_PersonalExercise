import * as db from "../models/index.js";


class UserService {
    async createUser(data) {
        return await db.default.User.create(data);
    }

    async getAllUsers() {
        console.log(">>> DB:", db);
        return await db.default.User.findAll();
    }

    async getUserById(id) {
        return await db.default.User.findOne({ where: { id } });
    }

    async updateUser(data) {
        const user = await db.default.User.findOne({ where: { id: data.id } });
        if (!user) return null;

        await user.update(data);
        return await db.default.User.findAll();
    }

    async deleteUser(id) {
        await db.default.User.destroy({ where: { id } });
        return await db.default.User.findAll();
    }
}

export default new UserService();
