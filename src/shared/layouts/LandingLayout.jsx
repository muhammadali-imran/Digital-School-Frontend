import NavBar from "../components/ui/NavBar";
import Footer from "../components/ui/Footer";
import { Link } from 'react-router-dom';
import Logo from '../components/ui/logo';

export default function LandingLayout () {
    return (
        <>
            <NavBar 
                logo={<Logo />}
                links={[
                    { to: '/', label: 'Home' },
                    { to: '/login', label: 'Login' },
                    { to: '/register', label: 'Register' },
                    { to: '/courses', label: 'Courses' },
                ]}
                actionButton={
                    <Link to="/login" className="nav-item inline-flex items-center px-5 py-2.5 text-sm font-bold rounded-xl text-white shadow-lg font-cantarell" style={{ background: 'linear-gradient(135deg, #4F92FF 0%, #3a7de0 100%)', boxShadow: '0 4px 18px rgba(79,146,255,0.35)' }}>
                        Launch App
                    </Link>
                }
            />
            <div>
                
            </div>
            <Footer />
        </>
    )
}
