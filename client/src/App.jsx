import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { Toaster } from 'react-hot-toast';
import { store } from './redux/store';
import AppRoutes from './routes/AppRoutes';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { initTheme } from './redux/slices/themeSlice';

function ThemeInit() {
  const dispatch = useDispatch();
  useEffect(() => { dispatch(initTheme()); }, [dispatch]);
  return null;
}

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <ThemeInit />
        <Toaster position="top-right" toastOptions={{
          duration: 3000,
          style: { background: 'var(--bg-card)', color: 'var(--text-primary)', border: '1px solid var(--border-color)', borderRadius: '12px', fontFamily: 'Inter, sans-serif' },
        }} />
        <AppRoutes />
      </BrowserRouter>
    </Provider>
  );
}

export default App;
