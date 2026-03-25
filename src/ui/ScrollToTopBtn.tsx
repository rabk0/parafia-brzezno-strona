import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { MdKeyboardArrowUp } from 'react-icons/md';

function ScrollToTopBtn() {
  const [hasScrolled, setHasScrolled] = useState<boolean>();

  function handleHasScroll() {
    const position = window.scrollY;
    const viewportHeight = window.innerHeight;

    // when user scrolled past 40% the viewport, set hasScrolled to true
    // else set it to false
    setHasScrolled(position / viewportHeight >= 0.4 ? true : false);
  }

  useEffect(() => {
    window.addEventListener('scroll', handleHasScroll);

    return () => window.removeEventListener('scroll', handleHasScroll);
  }, []);

  return createPortal(
    <button
      className={`${hasScrolled ? 'visible scale-100' : 'invisible scale-0'} fixed bottom-[5%] right-[5%] z-[9999] size-fit rounded-full border-2 border-accent-400/70 bg-accent-500/50 bg-[radial-gradient(circle,_rgba(139,192,204,0.5)0%,_rgba(74,161,179,0.5)100%)] px-2 py-2 shadow-lg backdrop-blur-sm transition-all duration-300 lg:hover:scale-110 lg:hover:bg-accent-300/90`}
      tabIndex={-1}
      aria-hidden={!hasScrolled}
      aria-label="Scroll to top"
      onClick={e => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        e.currentTarget.blur();
      }}
    >
      <MdKeyboardArrowUp className="text-4xl lg:text-5xl" aria-hidden />
    </button>,
    document.body,
  );
}

export default ScrollToTopBtn;
