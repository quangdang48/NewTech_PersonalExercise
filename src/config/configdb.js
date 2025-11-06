import { Sequelize } from '@sequelize/core';
import { MySqlDialect } from '@sequelize/mysql';

const sequelize = new Sequelize({
  dialect: MySqlDialect,
  database: 'node_fullstack',
  user: 'root',
  password: '1234567@a$',
  host: 'localhost',
  port: 3306,
});
let connectDb = async () => {
    try {
        await sequelize.authenticate();
        console.log('Connection have been established successfully');
    } catch (error) {
        console.error('Unable to connect to the database.')
    }
}
export default connectDb;