export const subCategoryFormFields = [
  {
    name: 'name',
    label: 'Subcategory Name',
    type: 'text',
    validation: {
      required: 'Subcategory name is required',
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
    name: 'category',
    label: 'Category',
    type: 'select',
    options: [],
    validation: {
      required: 'Category is required',
    },
  },
  {
    name: 'status',
    label: 'Status',
    type: 'select',
    options: [
      { _id: 'active', value: 'active', name: 'Active' },
      { _id: 'inactive', value: 'inactive', name: 'Inactive' },
    ],
    validation: {
      required: 'Status is required',
    },
  },
];
