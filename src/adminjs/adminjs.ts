import { AdminJS } from 'adminjs';
import { Database, Resource } from '@adminjs/prisma';
// import { componentLoader } from '../components/component-loader.js';
import {
  companyResource,
  userResource,
  jobPositionResource,
  interviewResource,
} from '../resources/index.js';

AdminJS.registerAdapter({ Database, Resource });

const admin = new AdminJS({
  // componentLoader,
  env: {
    REACT_APP_BACKEND_BASE_URL: process.env
      .REACT_APP_BACKEND_BASE_URL as string,
    REACT_APP_S3_BASE_URL: process.env.REACT_APP_S3_BASE_URL as string,
  },

  branding: {
    withMadeWithLove: false,
    companyName: 'HFlow!',
    logo: false,
  },
  settings: {
    defaultPerPage: 50,
  },
  resources: [
    userResource,
    companyResource,
    jobPositionResource,
    interviewResource,
  ],
});

admin.watch();

export { admin };
