import { RouterProvider } from 'react-router';
import { router } from './routes';
import { ThemeProvider } from './context/ThemeContext';

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[var(--color-bg-primary)]">
        <div className="max-w-md mx-auto relative">
          {/* Mobile Frame Container */}
          <div className="min-h-screen bg-[var(--color-bg-primary)]">
            <RouterProvider router={router} />
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}
