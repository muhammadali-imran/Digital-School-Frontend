import NavBar from '../components/ui/NavBar'
import Footer from '../components/ui/Footer'
import { Link } from 'react-router-dom'
import Logo from '../components/ui/logo'

export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 50%, #1e40af 100%)' }}>
      <NavBar
        logo={<Logo />}
        links={[
          { to: '/', label: 'Home' },
          { to: '/login', label: 'Login' },
          { to: '/register', label: 'Register' },
          { to: '/courses', label: 'Courses' },
        ]}
        actionButton={
          <Link
            to="/login"
            className="nav-item inline-flex items-center px-5 py-2.5 text-sm font-bold rounded-xl text-white shadow-lg font-cantarell"
            style={{ background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)', boxShadow: '0 4px 18px rgba(37,99,235,0.40)' }}
          >
            Launch App
          </Link>
        }
      />
      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-4 pt-24">
        {/* Card */}
        <div className="w-full max-w-md bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-blue-100/50">
          {children}
        </div>
      </div>
      <Footer />
    </div>
  )
}
