import { Outlet } from 'react-router-dom';

import Header from '../components/Header';
import Footer from '../components/Footer';
import ScrollToTopBtn from './ScrollToTopBtn';

function AppLayout() {
  return (
    <div className="font-sans">
      <Header />

      <main className="text-slate-800">
        <Outlet />
        <ScrollToTopBtn />
      </main>

      <Footer />
    </div>
  );
}

export default AppLayout;
