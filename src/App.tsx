import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { queryClient } from './lib/query-client.ts';
import { useAuthStore } from './store/auth.ts';
import Layout from './components/Layout.tsx';
import Home from './pages/Home.tsx';
import Products from './pages/Products.tsx';

function App() {
  const { checkAuth } = useAuthStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:slug" element={<div className="p-8 text-center">Product Detail Page - Coming Soon</div>} />
            <Route path="/categories" element={<div className="p-8 text-center">Categories Page - Coming Soon</div>} />
            <Route path="/categories/:slug" element={<div className="p-8 text-center">Category Products Page - Coming Soon</div>} />
            <Route path="/cart" element={<div className="p-8 text-center">Cart Page - Coming Soon</div>} />
            <Route path="/auth/signin" element={<div className="p-8 text-center">Sign In Page - Coming Soon</div>} />
            <Route path="/auth/signup" element={<div className="p-8 text-center">Sign Up Page - Coming Soon</div>} />
            <Route path="/profile" element={<div className="p-8 text-center">Profile Page - Coming Soon</div>} />
            <Route path="/orders" element={<div className="p-8 text-center">Orders Page - Coming Soon</div>} />
            <Route path="*" element={<div className="p-8 text-center">404 - Page Not Found</div>} />
          </Routes>
        </Layout>
      </Router>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

export default App;
