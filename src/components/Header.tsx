import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { IoMdClose, IoMdMenu } from 'react-icons/io';
import { FaChevronDown } from 'react-icons/fa6';

const titleMap = [
  { path: '/', title: '' },
  { path: '/aktualnosci', title: 'Aktualności' },
  { path: '/artykul', title: 'Aktualności' },
  { path: '/intencje', title: 'Intencje' },
  { path: '/ogloszenia-parafialne', title: 'Ogłoszenia parafialne' },
  { path: '/nabozenstwa', title: 'Nabożeństwa' },
  { path: '/patronka', title: 'O Patronce' },
  { path: '/duszpasterze', title: 'Duszpasterze' },
  { path: '/kosciol-parafialny', title: 'Historia parafii' },
  { path: '/kontakt', title: 'Kontakt' },
];

function Header() {
  const [showMenu, setShowMenu] = useState(false);

  const location = useLocation();
  useEffect(() => {
    // Close mobile nav after ANY navigation
    setShowMenu(false);

    // Show header after every navigation
    const header = document.querySelector('header')!;
    header.classList.remove('hide-header');

    // Dynamic title setting based on location
    const selectedTitle = titleMap.find(el =>
      location.pathname.includes(el.path) ? el.title : null,
    );
    if (selectedTitle)
      document.title = `Parafia Brzeźno | ${selectedTitle.title}`;
    else document.title = 'Parafia Brzeźno pw. Matki Bożej Nieustającej Pomocy';
  }, [location]);

  // Close mobile menu on outside click
  //! TODO

  // If on main page, scroll to top on logo click (else it will navigate to main page '/')
  function scrollToTopLanding() {
    if (location.pathname === '/')
      window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const ogloszeniaPaths = [
    { path: '/aktualnosci', label: 'Aktualności' },
    { path: '/intencje', label: 'Intencje' },
    { path: '/ogloszenia-parafialne', label: 'Ogłoszenia parafialne' },
    { path: '/nabozenstwa', label: 'Nabożeństwa' },
  ];
  const czytelniaPaths = [
    { path: '/patronka', label: 'Patronka' },
    { path: '/duszpasterze', label: 'Duszpasterze' },
    { path: '/kosciol-parafialny', label: 'Kościół parafialny' },
  ];

  return (
    <header
      className={`sticky top-0 z-50 h-max w-full py-3 text-primary-990 shadow-lg backdrop-blur-lg transition-all duration-300 ${
        showMenu ? 'bg-primary-25/100' : 'bg-primary-25/75'
      }`}
    >
      <div className="px-2 sm:px-4 lg:mx-auto lg:grid lg:grid-cols-[max-content,max-content] lg:justify-between lg:px-16">
        <div className="flex w-full items-center justify-between">
          <Link to="/" onClick={scrollToTopLanding}>
            <div className="flex items-center gap-x-3 text-2xl font-medium max-[300px]:text-xl sm:text-3xl lg:gap-x-6 lg:text-4xl lg:font-semibold">
              <img
                className="h-14 lg:h-20"
                src="/diecezja-wloclawska-herb.png"
                alt="Herb diecezji włocławskiej"
              />
              <p className="text-nowrap max-[300px]:text-wrap">
                Parafia Brzeźno
              </p>
            </div>
          </Link>

          <div
            className="relative size-10 lg:hidden"
            onClick={() => setShowMenu(show => !show)}
          >
            <button
              className={`absolute inset-0 m-auto size-max text-2xl transition-[opacity_.1s,transform_.4s] sm:text-3xl ${showMenu ? 'rotate-90 opacity-0' : ''}`}
              aria-label="Open mobile navigation"
            >
              <IoMdMenu aria-hidden />
            </button>
            <button
              className={`absolute inset-0 m-auto size-max text-2xl opacity-0 transition-[opacity_.1s,transform_.4s] sm:text-3xl ${showMenu ? 'rotate-90 opacity-100' : ''} `}
              aria-label="Close mobile navigation"
            >
              <IoMdClose aria-hidden />
            </button>
          </div>
        </div>

        <nav
          className={`pointer-events-none absolute left-0 top-[80px] z-[9999] h-max w-full overflow-auto opacity-0 transition-[top_1s,opacity_.3s] ${showMenu ? 'pointer-events-auto opacity-100' : ''} lg:pointer-events-auto lg:static lg:flex lg:self-center lg:overflow-clip lg:opacity-100`}
          onFocus={() => setShowMenu(true)}
          onBlur={() => setShowMenu(false)}
        >
          <ul className="text-2xl font-medium lg:flex">
            <li className="group" aria-label="Ogłoszenia">
              <div className="flex cursor-pointer items-center justify-between bg-primary-25 px-4 py-1 transition-colors hover:bg-primary-75 group-hover:bg-primary-75 lg:gap-x-3 lg:bg-inherit lg:hover:bg-primary-50">
                <span>Ogłoszenia</span>
                <FaChevronDown
                  className="transition-transform group-hover:rotate-180"
                  aria-hidden
                />
              </div>

              <ul className="max-h-0 overflow-hidden text-xl font-normal transition-[max-height] focus-within:max-h-96 group-hover:max-h-96 lg:absolute">
                {ogloszeniaPaths.map(ogloszenie => (
                  <li key={ogloszenie.path}>
                    <Link
                      className="flex bg-primary-25 px-8 py-1 outline-2 -outline-offset-2 hover:bg-primary-75"
                      to={ogloszenie.path}
                      onClick={e => e.currentTarget.blur()}
                    >
                      {ogloszenie.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>

            <li className="group">
              <div className="flex cursor-pointer items-center justify-between bg-primary-25 px-4 py-1 transition-colors hover:bg-primary-75 group-hover:bg-primary-75 lg:gap-x-3 lg:bg-inherit lg:hover:bg-primary-50">
                <span>Czytelnia</span>
                <FaChevronDown className="transition-transform group-hover:rotate-180" />
              </div>

              <ul className="max-h-0 overflow-hidden text-xl font-normal transition-[max-height] focus-within:max-h-96 group-hover:max-h-96 lg:absolute">
                {czytelniaPaths.map(czytelnia => (
                  <li key={czytelnia.path}>
                    <Link
                      className="flex bg-primary-25 px-8 py-1 outline-2 -outline-offset-2 hover:bg-primary-75"
                      to={czytelnia.path}
                      onClick={e => e.currentTarget.blur()}
                    >
                      {czytelnia.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>

            <li>
              <Link
                to="/kontakt"
                className="flex items-center justify-between bg-primary-25 px-4 py-1 outline-2 -outline-offset-2 transition-colors hover:bg-primary-75 lg:bg-inherit lg:hover:bg-primary-50"
              >
                Kontakt
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
