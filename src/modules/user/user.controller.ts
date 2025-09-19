import { Request, Response } from 'express';
import { UserService } from './user.service.js';

const userService = new UserService();

export const userRoutes = (app: any) => {
  app.get('/api/users', async (req: Request, res: Response) => {
    console.log('test');
    const users = await userService.findAll();
    res.json(users);
  });

  app.get('/api/users/:id', async (req: Request, res: Response) => {
    const user = await userService.findById(req.params.id);
    res.json(user);
  });
};