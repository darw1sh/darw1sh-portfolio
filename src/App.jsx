import { BrowserRouter } from 'react-router-dom';
import { Suspense } from 'react';
import AppRoutes from '@/routes/AppRoutes';
import LoadingScreen from '@/components/LoadingScreen';
import { ThemeProvider } from '@/context/ThemeContext';
import ScrollProgress from '@/components/ScrollProgress';
import ScrollToTopButton from '@/components/ScrollToTopButton';
import CustomCursor from '@/components/CustomCursor';
import FloatingParticles from '@/components/FloatingParticles';

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <ScrollProgress />
        <ScrollToTopButton />
        <CustomCursor />
        <FloatingParticles />
        <Suspense fallback={<LoadingScreen />}>
          <AppRoutes />
        </Suspense>
      </BrowserRouter>
    </ThemeProvider>
  );
}