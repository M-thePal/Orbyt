import { ResourceWithOptions } from 'adminjs';
import { getModelByName } from '@adminjs/prisma';
import { prisma } from '../prisma/index.js';
import { disableDateEdit } from './global-properties.js';

const interviewResource: ResourceWithOptions = {
  resource: { model: getModelByName('Interview'), client: prisma },
  options: {
    listProperties: [
      'JobPosition',
      'Interviewee',
      'score',
      'feedback',
      'createdAt',
      'updatedAt',
    ],
    navigation: { icon: 'MessageCircle' },
    properties: {
      ...disableDateEdit,
    },
  },
};
export { interviewResource };
