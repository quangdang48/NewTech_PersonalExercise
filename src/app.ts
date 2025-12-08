import express from 'express';
import path from 'path';
import userRoutes from './routes/user.routes';
import { sequelize } from './config/database';
import { User } from './models/user.model';

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use('/users', userRoutes);

// Home page with user count
app.get('/', async (req, res) => {
  const userCount = await User.count();
  res.render('index', { userCount });
});

sequelize.sync().then(() => console.log('Database synced'));

export default app;
