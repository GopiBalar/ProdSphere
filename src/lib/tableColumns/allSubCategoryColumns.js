import { Box, IconButton } from '@mui/material';
import Image from 'next/image';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

export const getAllSubCategoryColumns = (onEdit, onDelete) => [
  { id: '1', label: 'Name', name: 'name', width: 50, align: 'center' },
  { id: '2', label: 'Description', name: 'desc', width: 100, align: 'center' },
  { id: '3', label: 'Status', name: 'status', align: 'center' },
  { id: '4', label: 'Category', name: 'categoryId', align: 'center' },
  {
    id: '5',
    label: 'Image',
    name: 'imgCropped',
    width: 50,
    align: 'center',
    renderCell: (value, row) => (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <Image src={value} alt={row.name} height={60} width={60} style={{ borderRadius: 4 }} />
      </Box>
    ),
  },
  {
    id: '10',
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
