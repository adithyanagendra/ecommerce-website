import { Outlet } from 'react-router-dom';
import { useScrollToTop } from '../../hooks/useScrollToTop';
import Footer from './Footer';
import Navbar from './Navbar';

export default function Layout() {
  useScrollToTop();

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
