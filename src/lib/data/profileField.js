export const formFields = [
  {
    name: 'name',
    label: 'Full Name',
    type: 'text',
    validation: { required: 'Name is required' },
    disabled: false,
  },
  {
    name: 'email',
    label: 'Email',
    type: 'email',
    validation: {},
    disabled: true,
  },
];
