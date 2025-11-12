import { Sequelize } from "sequelize";

export const sequelize = new Sequelize("testdb", "root", "root", {
  host: "127.0.0.1",
  dialect: "mysql",
  logging: false,
});
