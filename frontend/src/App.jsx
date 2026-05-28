import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import AppRoutes from './routes/AppRoutes';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="min-h-screen flex flex-col justify-between bg-background font-sans text-darkText antialiased">
          {/* Main Navigation */}
          <Navbar />

          {/* Central page view route switch */}
          <div className="flex-grow">
            <AppRoutes />
          </div>

          {/* Site footer */}
          <Footer />

          {/* Pop toast notifications */}
          <Toaster
            position="top-center"
            reverseOrder={false}
            toastOptions={{
              duration: 3500,
              style: {
                background: '#FFFFFF',
                color: '#212529',
                fontFamily: 'Inter, sans-serif',
                fontSize: '13px',
                fontWeight: 600,
                borderRadius: '16px',
                border: '1px solid #F1F5F9',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'
              }
            }}
          />
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
