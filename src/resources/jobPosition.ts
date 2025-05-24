import { ResourceWithOptions } from 'adminjs';
import { getModelByName } from '@adminjs/prisma';
import { prisma } from '../prisma/index.js';
import { disableDateEdit } from './global-properties.js';

const jobPositionResource: ResourceWithOptions = {
  resource: { model: getModelByName('JobPosition'), client: prisma },
  options: {
    listProperties: [
      'name',
      'seniority',
      'company',
      'hardSkills',
      'softSkills',
      'createdAt',
      'updatedAt',
    ],
    navigation: { icon: 'DollarSign' },
    properties: {
      ...disableDateEdit,
    },
  },
};
export { jobPositionResource };
