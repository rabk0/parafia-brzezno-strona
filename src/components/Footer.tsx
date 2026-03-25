import { Link } from 'react-router-dom';

import { FaFacebook, FaRegCircleQuestion, FaRegClock } from 'react-icons/fa6';
import { GiShepherdsCrook, GiSpikedHalo } from 'react-icons/gi';
import { IoMdCall, IoMdInformationCircleOutline } from 'react-icons/io';
import { LuChurch } from 'react-icons/lu';
import { HiOutlineBookOpen } from 'react-icons/hi2';
import { RiCandleLine } from 'react-icons/ri';

function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-accent-50">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-4">
        <div className="grid w-full grid-cols-2 justify-center gap-x-4 gap-y-16 border-accent-900 py-6 text-base16 text-slate-800 sm:grid-cols-4 sm:gap-x-6 sm:gap-y-12 sm:py-10">
          <div className="sm:justify-self-center">
            <p className="mb-4 text-xl font-medium text-black lg:mb-10">
              Ogłoszenia
            </p>
            <ul className="space-y-3 *:transition-colors hover:*:text-slate-600 lg:space-y-5">
              <li>
                <Link className="flex items-center gap-2" to="/aktualnosci">
                  <HiOutlineBookOpen className="size-4 shrink-0" />
                  Aktualności
                </Link>
              </li>
              <li>
                <Link className="flex items-center gap-2" to="/intencje">
                  <RiCandleLine className="size-4 shrink-0" />
                  Intencje
                </Link>
              </li>
              <li>
                <Link
                  className="flex items-center gap-2"
                  to="/ogloszenia-parafialne"
                >
                  <IoMdInformationCircleOutline className="size-4 shrink-0" />
                  Ogłoszenia parafialne
                </Link>
              </li>
              <li>
                <Link className="flex items-center gap-2" to="/nabozenstwa">
                  <FaRegClock className="size-[14px] shrink-0" /> Nabożeństwa
                </Link>
              </li>
            </ul>
          </div>

          <div className="sm:justify-self-center">
            <p className="mb-4 text-xl font-medium text-black lg:mb-10">
              Czytelnia
            </p>
            <ul className="space-y-3 *:transition-colors hover:*:text-slate-600 lg:space-y-5">
              <li>
                <Link className="flex items-center gap-2" to="/patronka">
                  <GiSpikedHalo className="size-4 shrink-0" />
                  Patronka
                </Link>
              </li>
              <li>
                <Link
                  className="flex items-center gap-2"
                  to="/kosciol-parafialny"
                >
                  <LuChurch className="size-4 shrink-0" />
                  Kościół Parafialny
                </Link>
              </li>
              <li>
                <Link className="flex items-center gap-2" to="/duszpasterze">
                  <GiShepherdsCrook className="size-4 shrink-0" />
                  Duszpasterze
                </Link>
              </li>
            </ul>
          </div>

          <div className="sm:justify-self-center">
            <p className="mb-4 text-xl font-medium text-black lg:mb-10">
              Kontakt
            </p>
            <ul className="flex h-full flex-col gap-2 lg:gap-5">
              <li className="*:transition-colors hover:*:text-slate-600">
                <Link className="flex items-center gap-2" to="/kontakt">
                  <FaRegCircleQuestion className="size-4 shrink-0" /> Kontakt
                </Link>
              </li>

              <li className="h-full italic">
                <address>
                  <a
                    href="tel:780-598-180"
                    className="flex items-center gap-1 underline transition-colors hover:text-slate-600"
                  >
                    <IoMdCall className="size-4 shrink-0" />
                    780-598-180
                  </a>
                  <Link
                    to="/kontakt"
                    className="transition-colors hover:text-slate-600"
                  >
                    <p>
                      Brzeźno,{' '}
                      <span className="text-nowrap">ul. Konińska 10</span>
                    </p>
                    <p>62-513 Krzymów</p>
                  </Link>
                </address>
              </li>
            </ul>
          </div>

          <div className="sm:justify-self-center">
            <ul className="flex h-full flex-col justify-between space-y-3 *:transition-colors hover:*:text-slate-600">
              <li>
                <a
                  href="https://www.facebook.com/profile.php?id=61561798927936"
                  target="_blank"
                  className="group flex items-center gap-2"
                >
                  <FaFacebook className="size-8 fill-blue-700 transition-colors group-hover:fill-blue-600" />
                  Śledź nas!
                </a>
              </li>
              <li>
                <a href="https://diecezja.wloclawek.pl/" target="_blank">
                  <img
                    className="h-20 sm:h-24"
                    src="/diecezja-wloclawska-herb.png"
                    title="Strona Diecezji Włocławskiej"
                    alt="Herb Diecezji Włocławskiej"
                  />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
