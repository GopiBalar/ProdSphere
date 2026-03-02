import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import MenuIcon from '@mui/icons-material/Menu';
import Toolbar from '@mui/material/Toolbar';
import { usePathname, useRouter } from 'next/navigation';
import { sidebarOptions } from '@/lib/options/SidebarOptions';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import Collapse from '@mui/material/Collapse';
import AdminLayoutSwitch from './AdminLayoutSwitch';
import { Tooltip, Typography } from '@mui/material';
import Image from 'next/image';
import { useUserById } from '@/utils/hook/useUserById';

const drawerWidth = 240;

function Sidebar(props) {
  const { window } = props;
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [isClosing, setIsClosing] = React.useState(false);
  const [openDropdowns, setOpenDropdowns] = React.useState({});
  const { userData: user } = useUserById();
  const userRole = user.role;

  const router = useRouter();
  const pathname = usePathname();

  const toggleDropdown = (text) => {
    setOpenDropdowns((prev) => ({
      ...prev,
      [text]: !prev[text],
    }));
  };

  const handleDrawerClose = () => {
    setIsClosing(true);
    setMobileOpen(false);
  };

  const handleDrawerTransitionEnd = () => {
    setIsClosing(false);
  };

  const handleDrawerToggle = () => {
    if (!isClosing) {
      setMobileOpen(!mobileOpen);
    }
  };

  const drawer = (
    <Box
      className="!bg-primary-dark text-light"
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          p: 2,
          gap: 2,
        }}
      >
        <Image
          src={user?.image || '/default-avatar.png'}
          alt={user?.name || 'User Avatar'}
          width={50}
          height={50}
          className="rounded-full cursor-pointer"
          onClick={() => router.push('/profile')}
        />

        <Box>
          <Tooltip title={user.name || 'User Name'}>
            <Typography
              sx={{
                textAlign: 'start',
                textTransform: 'capitalize',
                width: '150px',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {user.name}
            </Typography>
          </Tooltip>
          <Typography sx={{ textTransform: 'capitalize' }}>{userRole}</Typography>
        </Box>
      </Box>
      <Divider />
      <Box sx={{ flexGrow: 1 }}>
        <List>
          {sidebarOptions.map((option) => {
            const isSelected = pathname === option.navigate;
            const hasChildren = !!option.children;

            return (
              <React.Fragment key={option.text}>
                <ListItem disablePadding>
                  <ListItemButton
                    onClick={
                      hasChildren
                        ? () => toggleDropdown(option.text)
                        : () => router.push(option.navigate)
                    }
                    selected={!hasChildren && isSelected}
                    sx={{
                      backgroundColor: isSelected ? '#444422' : 'inherit',
                      '&:hover': {
                        backgroundColor: '#555533',
                      },
                    }}
                  >
                    <ListItemIcon className="text-light">{option.icon}</ListItemIcon>
                    <ListItemText primary={option.text} />
                    {hasChildren ? (
                      openDropdowns[option.text] ? (
                        <ExpandLess />
                      ) : (
                        <ExpandMore />
                      )
                    ) : null}
                  </ListItemButton>
                </ListItem>

                {hasChildren && (
                  <Collapse in={openDropdowns[option.text]} timeout="auto" unmountOnExit>
                    <List component="div" disablePadding>
                      {option.children.map((child) => (
                        <ListItem key={child.text} disablePadding sx={{ pl: 4 }}>
                          <ListItemButton
                            onClick={() => router.push(child.navigate)}
                            selected={pathname === child.navigate}
                            sx={{
                              backgroundColor: pathname === child.navigate ? '#444422' : 'inherit',
                              '&:hover': {
                                backgroundColor: '#555533',
                              },
                            }}
                          >
                            <ListItemText primary={child.text} />
                          </ListItemButton>
                        </ListItem>
                      ))}
                    </List>
                  </Collapse>
                )}
              </React.Fragment>
            );
          })}
        </List>
      </Box>
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <Typography variant="body">Admin Mode</Typography>
        <AdminLayoutSwitch />
      </Box>
    </Box>
  );

  const container = window !== undefined ? () => window().document.body : undefined;

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        className="!bg-primary-dark"
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
        }}
      >
        <Toolbar sx={{ display: { xs: 'flex', sm: 'none' } }}>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>
      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
        aria-label="mailbox folders"
      >
        <Drawer
          container={container}
          variant="temporary"
          open={mobileOpen}
          onTransitionEnd={handleDrawerTransitionEnd}
          onClose={handleDrawerClose}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
          slotProps={{
            root: {
              keepMounted: true,
            },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', sm: 'block' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>
      <Box
        component="main"
        sx={{ flexGrow: 1, p: 3, width: { sm: `calc(100% - ${drawerWidth}px)` } }}
      >
        <Toolbar />
        {props.children}
      </Box>
    </Box>
  );
}

export default Sidebar;
