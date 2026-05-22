import { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import {
  Box,
  IconButton,
  Typography,
  Menu,
  Container,
  Button,
  Tooltip,
  MenuItem,
  ListItemIcon,
  Divider,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import DashboardIcon from '@mui/icons-material/Dashboard';
import MeetingRoomIcon from '@mui/icons-material/MeetingRoom';
import BookOnlineIcon from '@mui/icons-material/BookOnline';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import LogoutIcon from '@mui/icons-material/Logout';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import QrCodeScannerIcon from '@mui/icons-material/QrCodeScanner';
import { useAuthStore } from '../store/authStore';

const menuItems = [
  { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
  { text: 'Resources', icon: <MeetingRoomIcon />, path: '/resources' },
  { text: 'Bookings', icon: <BookOnlineIcon />, path: '/bookings' },
  { text: 'Analytics', icon: <AnalyticsIcon />, path: '/analytics', roles: ['coordinator', 'admin', 'management'] },
  { text: 'QR Scanner', icon: <QrCodeScannerIcon />, path: '/qr-scanner', roles: ['student', 'faculty'] },
];

function Layout() {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const [anchorElUser, setAnchorElUser] = useState(null);
  const [anchorElNav, setAnchorElNav] = useState(null);

  const handleDrawerToggle = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const filteredMenuItems = menuItems.filter(item => {
    if (!item.roles) return true;
    return item.roles.includes(user?.role);
  });

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Box
        sx={{
          position: 'fixed',
          top: 14,
          left: 18,
          zIndex: 1301,
        }}
      >
        <Typography
          variant="h5"
          noWrap
          component="div"
          sx={{
            fontWeight: 900,
            letterSpacing: '.12rem',
            color: 'text.primary',
            textDecoration: 'none',
            cursor: 'pointer',
            textShadow: '0 6px 24px rgba(0,0,0,0.5)',
          }}
          onClick={() => navigate('/dashboard')}
        >
          CampusFlow
        </Typography>
      </Box>

      <Box
        sx={{
          position: 'fixed',
          top: { xs: 10, md: 12 },
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 1300,
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          px: { xs: 1, md: 1.2 },
          py: { xs: 0.6, md: 0.8 },
          borderRadius: '999px',
          border: '1px solid transparent',
          background: 'linear-gradient(120deg, rgba(7, 14, 24, 0.76), rgba(12, 20, 34, 0.65))',
          backdropFilter: 'blur(14px)',
          boxShadow: '0 20px 44px rgba(0, 0, 0, 0.45)',
        }}
      >
        <IconButton
          size="small"
          aria-label="open navigation"
          aria-controls="menu-appbar"
          aria-haspopup="true"
          onClick={handleDrawerToggle}
          color="inherit"
          sx={{ display: { xs: 'inline-flex', md: 'none' } }}
        >
          <MenuIcon />
        </IconButton>

        <Menu
          id="menu-appbar"
          anchorEl={anchorElNav}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'left',
          }}
          keepMounted
          transformOrigin={{
            vertical: 'top',
            horizontal: 'left',
          }}
          open={Boolean(anchorElNav)}
          onClose={handleCloseNavMenu}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiPaper-root': {
              mt: 1.5,
            },
          }}
        >
          {filteredMenuItems.map((item) => (
            <MenuItem key={item.text} onClick={() => { navigate(item.path); handleCloseNavMenu(); }}>
              <ListItemIcon sx={{ color: 'primary.main' }}>
                {item.icon}
              </ListItemIcon>
              <Typography textAlign="center">{item.text}</Typography>
            </MenuItem>
          ))}
        </Menu>

        <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.6 }}>
          {filteredMenuItems.map((item) => (
            <Button
              key={item.text}
              onClick={() => navigate(item.path)}
              startIcon={item.icon}
              sx={{
                color: 'text.primary',
                display: 'flex',
                borderRadius: '999px',
                px: 1.8,
                py: 0.7,
                opacity: 0.9,
                fontWeight: 600,
                textTransform: 'none',
                '&:hover': {
                  opacity: 1,
                  backgroundColor: 'rgba(122, 175, 255, 0.16)',
                },
              }}
            >
              {item.text}
            </Button>
          ))}
        </Box>
      </Box>

      <Box
        sx={{
          position: 'fixed',
          top: 12,
          right: 18,
          zIndex: 1301,
        }}
      >
        <Tooltip title="Open profile menu">
          <IconButton onClick={handleOpenUserMenu} sx={{ p: 0.2, color: 'text.primary' }}>
            <AccountCircleIcon sx={{ fontSize: 36 }} />
          </IconButton>
        </Tooltip>
        <Menu
          sx={{ mt: '45px' }}
          id="menu-appbar"
          anchorEl={anchorElUser}
          anchorOrigin={{
            vertical: 'top',
            horizontal: 'right',
          }}
          keepMounted
          transformOrigin={{
            vertical: 'top',
            horizontal: 'right',
          }}
          open={Boolean(anchorElUser)}
          onClose={handleCloseUserMenu}
        >
          <Box sx={{ px: 2, py: 1.5, minWidth: 160 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{user?.name}</Typography>
            <Typography variant="caption" color="text.secondary">{user?.role?.toUpperCase()}</Typography>
          </Box>
          <Divider />
          <MenuItem onClick={() => { navigate('/profile'); handleCloseUserMenu(); }}>
            <ListItemIcon>
              <AccountCircleIcon fontSize="small" />
            </ListItemIcon>
            <Typography textAlign="center">Profile</Typography>
          </MenuItem>
          <MenuItem onClick={handleLogout}>
            <ListItemIcon>
              <LogoutIcon fontSize="small" />
            </ListItemIcon>
            <Typography textAlign="center">Logout</Typography>
          </MenuItem>
        </Menu>
      </Box>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 2, md: 4, lg: 6 },
          pt: { xs: 10, md: 12 },
          transition: 'padding 0.3s ease',
        }}
      >
        <Container maxWidth="xl" disableGutters>
          <Outlet />
        </Container>
      </Box>
    </Box>
  );
}

export default Layout;
