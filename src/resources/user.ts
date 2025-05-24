import { ActionRequest, ResourceWithOptions } from 'adminjs';
import { getModelByName } from '@adminjs/prisma';
import { prisma } from '../prisma/index.js';
import { disableDateEdit } from './global-properties.js';
import bcrypt from 'bcrypt';

const userResource: ResourceWithOptions = {
  resource: { model: getModelByName('User'), client: prisma },
  options: {
    listProperties: [
      'name',
      'username',
      'email',
      'role',
      'createdAt',
      'updatedAt',
    ],
    navigation: { icon: 'Users' },
    properties: {
      ...disableDateEdit,
    },
    actions: {
      new: {
        before: async (request: ActionRequest) => {
          if (request.payload?.password) {
            const hashedPassword = await bcrypt.hash(
              request.payload.password,
              10,
            );
            request.payload = {
              ...request.payload,
              password: hashedPassword,
            };
          }
          return request;
        },
      },
      edit: {
        before: async (request: ActionRequest) => {
          if (request.payload?.password) {
            const hashedPassword = await bcrypt.hash(
              request.payload.password,
              10,
            );
            request.payload = {
              ...request.payload,
              password: hashedPassword,
            };
          }
          return request;
        },
      },
    },
  },
};
export { userResource };
