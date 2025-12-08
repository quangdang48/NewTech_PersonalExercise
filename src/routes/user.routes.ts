import { Router } from 'express';
import { UserController } from '../controllers/user.controller';

const router = Router();

// List all users
router.get('/', UserController.list);

// Create user - form and action
router.get('/create', UserController.createPage);
router.post('/create', UserController.create);

// Edit user - form and action
router.get('/edit/:id', UserController.editPage);
router.post('/edit/:id', UserController.update);

// Delete user
router.post('/delete/:id', UserController.delete);

// Show user detail (must be last due to :id pattern)
router.get('/:id', UserController.show);

export default router;
