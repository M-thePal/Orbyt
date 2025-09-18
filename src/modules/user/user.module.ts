import { Express } from 'express'
import { UserController } from './user.controller'

export class UserModule {
  private userController = new UserController()

  configureRoutes(app: Express) {
    app.get('/users', this.userController.getAllUsers.bind(this.userController))
  }
}