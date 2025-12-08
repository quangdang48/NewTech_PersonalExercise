import { Request, Response } from 'express';
import { User } from '../models/user.model';

export class UserController {
  // GET /users - List all users
  static async list(req: Request, res: Response) {
    try {
      const users = await User.findAll({ order: [['id', 'DESC']] });
      const message = req.query.message as string;
      const messageType = req.query.type as string;
      res.render('users/list', { users, message, messageType });
    } catch (error) {
      console.error('Error fetching users:', error);
      res.render('users/list', {
        users: [],
        message: 'Có lỗi xảy ra khi tải danh sách người dùng',
        messageType: 'danger',
      });
    }
  }

  // GET /users/:id - Show user detail
  static async show(req: Request, res: Response) {
    try {
      const user = await User.findByPk(req.params.id);
      if (!user) {
        return res.redirect(
          '/users?message=Không tìm thấy người dùng&type=danger'
        );
      }
      res.render('users/show', { user });
    } catch (error) {
      console.error('Error fetching user:', error);
      res.redirect('/users?message=Có lỗi xảy ra&type=danger');
    }
  }

  // GET /users/create - Show create form
  static async createPage(req: Request, res: Response) {
    res.render('users/create', { error: null, formData: {} });
  }

  // POST /users/create - Create new user
  static async create(req: Request, res: Response) {
    try {
      const { name, email } = req.body;

      // Validate input
      if (!name || !email) {
        return res.render('users/create', {
          error: 'Vui lòng điền đầy đủ thông tin',
          formData: { name, email },
        });
      }

      // Check if email already exists
      const existingUser = await User.findOne({ where: { email } });
      if (existingUser) {
        return res.render('users/create', {
          error: 'Email đã được sử dụng',
          formData: { name, email },
        });
      }

      await User.create({ name, email });
      res.redirect('/users?message=Thêm người dùng thành công&type=success');
    } catch (error) {
      console.error('Error creating user:', error);
      res.render('users/create', {
        error: 'Có lỗi xảy ra khi tạo người dùng',
        formData: req.body,
      });
    }
  }

  // GET /users/edit/:id - Show edit form
  static async editPage(req: Request, res: Response) {
    try {
      const user = await User.findByPk(req.params.id);
      if (!user) {
        return res.redirect(
          '/users?message=Không tìm thấy người dùng&type=danger'
        );
      }
      res.render('users/edit', { user, error: null });
    } catch (error) {
      console.error('Error fetching user:', error);
      res.redirect('/users?message=Có lỗi xảy ra&type=danger');
    }
  }

  // POST /users/edit/:id - Update user
  static async update(req: Request, res: Response) {
    try {
      const { name, email } = req.body;
      const userId = req.params.id;

      // Validate input
      if (!name || !email) {
        const user = await User.findByPk(userId);
        return res.render('users/edit', {
          user,
          error: 'Vui lòng điền đầy đủ thông tin',
        });
      }

      // Check if email already exists for another user
      const existingUser = await User.findOne({ where: { email } });
      if (existingUser && existingUser.id !== Number(userId)) {
        const user = await User.findByPk(userId);
        return res.render('users/edit', {
          user,
          error: 'Email đã được sử dụng bởi người dùng khác',
        });
      }

      await User.update({ name, email }, { where: { id: userId } });
      res.redirect(
        '/users?message=Cập nhật người dùng thành công&type=success'
      );
    } catch (error) {
      console.error('Error updating user:', error);
      const user = await User.findByPk(req.params.id);
      res.render('users/edit', {
        user,
        error: 'Có lỗi xảy ra khi cập nhật người dùng',
      });
    }
  }

  // POST /users/delete/:id - Delete user
  static async delete(req: Request, res: Response) {
    try {
      const user = await User.findByPk(req.params.id);
      if (!user) {
        return res.redirect(
          '/users?message=Không tìm thấy người dùng&type=danger'
        );
      }

      await User.destroy({ where: { id: req.params.id } });
      res.redirect('/users?message=Xóa người dùng thành công&type=success');
    } catch (error) {
      console.error('Error deleting user:', error);
      res.redirect(
        '/users?message=Có lỗi xảy ra khi xóa người dùng&type=danger'
      );
    }
  }
}
