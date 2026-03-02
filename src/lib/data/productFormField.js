export const productFormFields = [
  {
    name: 'title',
    label: 'Title',
    placeholder: 'Enter product title',
    type: 'text',
    validation: { required: 'Title is required' },
  },
  {
    name: 'desc',
    label: 'Description',
    placeholder: 'Write your product description...',
    type: 'textarea',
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
    name: 'subCategory',
    label: 'Sub Category',
    type: 'select',
    options: [],
    validation: {
      required: 'Sub Category is required',
    },
  },
  {
    name: 'colors',
    label: 'Colors',
    placeholder: 'Enter colors separated by commas',
    type: 'text',
  },
  {
    name: 'size',
    label: 'Sizes',
    placeholder: 'Enter sizes separated by commas',
    type: 'text',
  },
  {
    name: 'price',
    label: 'Price',
    placeholder: 'Enter price',
    type: 'number',
    validation: { required: 'Price is required' },
  },
  {
    name: 'oldPrice',
    label: 'Old Price',
    placeholder: 'Enter old price',
    type: 'number',
  },
  {
    name: 'discount',
    label: 'Discount',
    placeholder: 'Enter product discount',
    type: 'text',
  },
];
