import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import App from './App.jsx';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';


const theme = createTheme({
  palette: {
    primary: { main: '#c62828' },   
    background: { default: '#f5f5f5' }, 
  },
    shape: { borderRadius: 10 },
    typography: { button: { textTransform: 'none', fontWeight: 600 } },
});

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 60000, retry: 1 } },
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <QueryClientProvider client={queryClient}>
      <App />
      </QueryClientProvider>
    </ThemeProvider>
  </StrictMode>,
)
