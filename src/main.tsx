import { createRoot } from 'react-dom/client';
import AppRouter from './app/AppRouter.tsx';
import { ToastContainer } from 'react-toastify';
import './index.css';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// Crea una instancia del QueryClient
const queryClient = new QueryClient();

createRoot(document.getElementById('root')!).render(
  <QueryClientProvider client={queryClient}>
    <AppRouter />
    <ToastContainer />
  </QueryClientProvider>,
)
