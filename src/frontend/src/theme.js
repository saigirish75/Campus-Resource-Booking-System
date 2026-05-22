import { createTheme } from '@mui/material/styles';

export const getTheme = (mode) => createTheme({
  palette: {
    mode,
    primary: {
      main: '#7ec8ff',
      light: '#a8dbff',
      dark: '#4da4e8',
    },
    secondary: {
      main: '#57f0d1',
      light: '#88ffe6',
      dark: '#24bfa4',
    },
    background: {
      default: '#04070d',
      paper: '#0a1220',
      glass: 'rgba(8, 14, 24, 0.72)',
    },
    text: {
      primary: '#e8f2ff',
      secondary: '#a7bbd6',
    },
    error: {
      main: '#ff7f8d',
    },
    warning: {
      main: '#ffd36e',
    },
    success: {
      main: '#6af3be',
    },
    info: {
      main: '#78bcff',
    },
    divider: 'rgba(156, 197, 244, 0.18)',
  },
  typography: {
    fontFamily: [
      'Inter',
      'Roboto',
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Arial',
      'sans-serif',
    ].join(','),
    h1: {
      fontSize: '2.5rem',
      fontWeight: 700,
      letterSpacing: '-0.02em',
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 700,
      letterSpacing: '-0.01em',
    },
    h3: {
      fontSize: '1.75rem',
      fontWeight: 600,
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 600,
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 600,
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 10,
          fontWeight: 500,
          padding: '10px 20px',
          boxShadow: 'none',
          '&:hover': {
            boxShadow: mode === 'dark' 
              ? '0 8px 16px rgba(0, 0, 0, 0.4)' 
              : '0 8px 16px rgba(0, 0, 0, 0.1)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          backgroundColor: 'rgba(10, 18, 32, 0.68)',
          backdropFilter: 'blur(20px) saturate(160%)',
          border: '1px solid transparent',
          boxShadow: '0 18px 44px rgba(0, 0, 0, 0.24)',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          backgroundColor: 'rgba(8, 14, 24, 0.66)',
          backdropFilter: 'blur(18px) saturate(150%)',
          border: '1px solid transparent',
          borderRadius: 24,
          boxShadow: '0 20px 48px rgba(0, 0, 0, 0.24)',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          backgroundColor: 'transparent',
          backdropFilter: 'none',
          borderBottom: 'none',
          boxShadow: 'none',
          color: '#e8f2ff',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            backgroundColor: 'rgba(8, 14, 24, 0.62)',
            backdropFilter: 'blur(10px)',
            borderRadius: 12,
            '&:hover': {
              backgroundColor: 'rgba(10, 18, 30, 0.72)',
            },
          },
        },
      },
    },
  },
});
