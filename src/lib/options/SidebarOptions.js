import InboxIcon from '@mui/icons-material/MoveToInbox';
import MailIcon from '@mui/icons-material/Mail';
import CategoryIcon from '@mui/icons-material/Category';
import SubdirectoryArrowRightIcon from '@mui/icons-material/SubdirectoryArrowRight';

export const sidebarOptions = [
  {
    text: 'Overview',
    icon: <InboxIcon className="text-light" />,
    navigate: '/dashboard',
  },
  {
    text: 'Products',
    icon: <MailIcon className="text-light" />,
    children: [
      {
        text: 'All Products',
        navigate: '/dashboard/products',
      },
      {
        text: 'Create Product',
        navigate: '/dashboard/products/create',
      },
    ],
  },
  {
    text: 'Categories',
    icon: <CategoryIcon className="text-light" />,
    children: [
      {
        text: 'All Categories',
        navigate: '/dashboard/category',
      },
      {
        text: 'Create Category',
        navigate: '/dashboard/category/create',
      },
    ],
  },
  {
    text: 'Subcategories',
    icon: <SubdirectoryArrowRightIcon className="text-light" />,
    children: [
      {
        text: 'All Subcategories',
        navigate: '/dashboard/subcategory',
      },
      {
        text: 'Create Subcategory',
        navigate: '/dashboard/subcategory/create',
      },
    ],
  },
];
