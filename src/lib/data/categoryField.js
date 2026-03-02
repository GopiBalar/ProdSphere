export const categoryFormFields = [
  {
    name: 'name',
    label: 'Category Name',
    type: 'text',
    validation: {
      required: 'Category name is required',
    },
  },
  {
    name: 'description',
    label: 'Description',
    type: 'text',
    multiline: true,
    rows: 4,
  },
  {
    name: 'status',
    label: 'Status',
    type: 'select',
    options: [
      { _id: 'active', value: 'active', name: 'Active' },
      { _id: 'inactive', value: 'inactive', name: 'Inactive' },
    ],
  },
];
