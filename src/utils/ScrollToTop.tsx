import { PropsWithChildren, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function ScrollToTop({ children }: PropsWithChildren) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ left: 0, top: 0, behavior: 'instant' });
  }, [pathname]);

  return children;
}

export default ScrollToTop;
