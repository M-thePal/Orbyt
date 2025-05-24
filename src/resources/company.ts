import { ResourceWithOptions } from 'adminjs';
import { getModelByName } from '@adminjs/prisma';
import { prisma } from '../prisma/index.js';
import { disableDateEdit } from './global-properties.js';

const companyResource: ResourceWithOptions = {
  resource: { model: getModelByName('Company'), client: prisma },
  options: {
    listProperties: ['name', 'representative', 'createdAt', 'updatedAt'],
    navigation: { icon: 'Briefcase' },
    properties: {
      ...disableDateEdit,
    },
  },
};
export { companyResource };
