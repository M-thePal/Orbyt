import { ActionResponse, ResourceWithOptions } from 'adminjs';
import { getModelByName } from '@adminjs/prisma';
import { prisma } from '../prisma/index.js';
import { disableDateEdit } from './global-properties.js';
import axios from 'axios';

const interviewResource: ResourceWithOptions = {
  resource: { model: getModelByName('Interview'), client: prisma },
  options: {
    listProperties: [
      'JobPosition',
      'Interviewee',
      'link',
      'score',
      'feedback',
      'createdAt',
      'updatedAt',
    ],
    navigation: { icon: 'MessageCircle' },
    properties: {
      ...disableDateEdit,
    },
    actions: {
      new: {
        after: async (response: ActionResponse) => {
          if (response.record && response.record.id) {
            const id = response.record.id;
            const interview = await prisma.interview.findUnique({
              where: { id },
            });
            if (interview && interview.userId && interview.jobPositionId) {
              const interviewee = await prisma.user.findUnique({
                where: { id: interview.userId },
              });
              const jobPosition = await prisma.jobPosition.findUnique({
                where: { id: interview.jobPositionId },
              });
              const response = await axios.get(
                'http://localhost:3003/api/users/',
                {
                  params: {
                    participant: interviewee?.name,
                    language: jobPosition?.hardSkills,
                  },
                },
              );
              const link = response.data.url;
              console.log(link);
              await prisma.interview.update({ where: { id }, data: { link } });
            }
          }
          return response;
        },
      },
    },
  },
};
export { interviewResource };
