import { Box, IconButton } from '@mui/material';
import Image from 'next/image';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

export const getColumns = (onEdit, onDelete) => [
  { id: '1', label: 'Title', name: 'title', width: 150, align: 'center' },
  { id: '2', label: 'Description', name: 'desc', width: 200, align: 'center' },
  {
    id: '3',
    label: 'Image',
    name: 'imgCropped',
    width: 100,
    align: 'center',
    renderCell: (value, row) => (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <Image src={value} alt={row.title} height={60} width={60} style={{ borderRadius: 4 }} />
      </Box>
    ),
  },
  { id: '4', label: 'Category Name', name: 'categoryId', align: 'center' },
  { id: '5', label: 'Subcategory Name', name: 'subCategoryId', align: 'center' },
  { id: '6', label: 'Colors', name: 'colors', align: 'center' },
  { id: '7', label: 'Size', name: 'size', align: 'center' },
  { id: '8', label: 'Price', name: 'price', align: 'center' },
  { id: '9', label: 'Old Price', name: 'oldPrice', align: 'center' },
  { id: '10', label: 'Discount', name: 'discount', align: 'center' },
  {
    id: '11',
    label: 'Action',
    name: 'action',
    align: 'center',
    renderCell: (value, row) => (
      <Box>
        <IconButton onClick={() => onEdit(row)}>
          <EditIcon />
        </IconButton>
        <IconButton onClick={() => onDelete(row)}>
          <DeleteIcon />
        </IconButton>
      </Box>
    ),
  },
];
