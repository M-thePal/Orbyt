const disableDateEdit = {
  createdAt: {
    isVisible: { edit: false, show: true, list: true, filter: true },
  },
  updatedAt: {
    isVisible: { edit: false, show: true, list: false, filter: true },
  },
};
const disablePasswordVisibility = {
  password: {
    isVisible: { edit: true, show: false, list: false, filter: false },
  },
};

const defaultSort: { direction: 'desc' | 'asc'; sortBy: string } = {
  direction: 'desc',
  sortBy: 'created_at',
};
export { disableDateEdit, disablePasswordVisibility, defaultSort };
