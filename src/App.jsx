import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import useStore from './store/store';

// Layout
import Layout from './components/Layout/Layout';

// Pages
import Home from './pages/Home';
import Login from './pages/Auth/Login';
import Marketplace from './pages/Marketplace/Marketplace';
import Inventory from './pages/Inventory/Inventory';
import Marketing from './pages/Marketing/Marketing';
import Analytics from './pages/Analytics/Analytics';
import Profile from './pages/Profile/Profile';
import Support from './pages/Support/Support';
import Pricing from './pages/Pricing/Pricing';

function App() {
  const { isAuthenticated } = useStore();

  // Protected route wrapper
  const ProtectedRoute = ({ children }) => {
    if (!isAuthenticated) {
      return <Navigate to="/login" replace />;
    }
    return children;
  };

  return (
    <Router>
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#363636',
            color: '#fff',
            padding: '16px',
            borderRadius: '8px',
          },
          success: {
            iconTheme: {
              primary: '#10b981',
              secondary: '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />
      
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        
        {/* Protected Routes with Layout */}
        <Route path="/" element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }>
          <Route index element={<Home />} />
          
          {/* Marketplace Routes */}
          <Route path="marketplace" element={<Marketplace />} />
          
          {/* Inventory Routes */}
          <Route path="inventory" element={<Inventory />} />
          
          {/* Marketing Routes */}
          <Route path="marketing" element={<Marketing />} />
          
          {/* Analytics */}
          <Route path="analytics" element={<Analytics />} />
          
          {/* Profile */}
          <Route path="profile" element={<Profile />} />
          
          {/* Support */}
          <Route path="support" element={<Support />} />
          
          {/* Pricing */}
          <Route path="pricing" element={<Pricing />} />
        </Route>
        
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
