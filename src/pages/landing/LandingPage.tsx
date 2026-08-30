import { Link } from 'react-router-dom';
import { IoLocationOutline, IoTimeOutline } from 'react-icons/io5';
import { MdOutlinePhone } from 'react-icons/md';
import { IoMdCalendar } from 'react-icons/io';

import ArtykulyLandingPage from './ArtykulyLandingPage';
import H2WithDescription from '../../ui/H2WithDescription';

function LandingPage() {
  function scrollToSection(sectionId: string) {
    const rect = document.querySelector(sectionId)!.getBoundingClientRect();
    const scrollTop = window.scrollY;

    // (header is 104px tall on desktop, 80px on mobile)
    const headerOffset = window.innerWidth >= 1024 ? 104 : 80;

    const elDistanceFromTop = rect.top + scrollTop - headerOffset;

    const isReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    window.scrollTo({
      top: elDistanceFromTop,
      behavior: isReducedMotion ? 'instant' : 'smooth',
    });
  }

  return (
    <>
      <section
        className="bg-white px-4 py-10 sm:py-20 md:px-10 lg:px-12"
        aria-label="Sekcja powitalna parafii Brzeźno"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center justify-items-center gap-x-10 gap-y-20 sm:gap-y-28 md:grid-cols-2 md:justify-items-end">
          <div className="flex flex-col gap-6 text-center md:text-left">
            <div className="flex flex-col gap-2">
              <h1 className="text-4xl font-semibold sm:text-5xl lg:text-7xl">
                Parafia Brzeźno
              </h1>
              <h2 className="text-balance text-2xl font-medium sm:text-3xl lg:text-4xl">
                pw. Matki Bożej Nieustającej Pomocy
              </h2>
              <p className="text-balance text-base italic text-slate-600 sm:text-xl lg:text-2xl">
                w Brzeźnie, obok Konina
              </p>
            </div>

            <div className="flex justify-center gap-4 text-base font-medium sm:text-xl md:mt-4 md:justify-start lg:mt-8 lg:text-2xl">
              <button
                className="inline-block rounded-xl bg-orange-600 px-6 py-2 tracking-wide text-white transition-colors hover:bg-orange-500 sm:px-8 sm:py-3"
                onClick={() => scrollToSection('#aktualnosci')}
              >
                Aktualności
              </button>

              <button
                className="inset-orange-btn-border inline-block rounded-xl px-6 py-2 tracking-wide text-orange-600 transition-colors hover:bg-orange-100/30 sm:px-8 sm:py-3"
                onClick={() => scrollToSection('#intencje')}
              >
                Intencje
              </button>
            </div>
          </div>
          <div className="relative w-3/4 overflow-clip rounded-3xl">
            <img
              className="inline-block aspect-square object-cover object-bottom blur-sm"
              src="/kosciol-tlo-mobile-compressed.jpg"
              alt="Kościół parafialny parafii w Brzeźnie obok Konina pw. Matki Bożej Nieustającej Pomocy"
            />

            <img
              className="absolute left-1/2 top-1/2 w-3/5 -translate-x-1/2 -translate-y-1/2 sm:w-1/2"
              src="/matka-boza-round.png"
              alt='Obraz Matki Bożej Nieustającej Pomocy w okrągłej ramie na której widnieje napis "Matko Boża Nieustającej Pomocy módl się za nami"'
            />
          </div>
        </div>
      </section>

      <section
        className="px-4 py-10 sm:py-20"
        id="aktualnosci"
        aria-label="Aktualności"
      >
        <H2WithDescription heading="Aktualności" label="Z życia parafii" />
        <ArtykulyLandingPage />
      </section>

      <section
        className="bg-white px-4 py-10 sm:py-20"
        id="intencje"
        aria-label="Intencje i Liturgia"
      >
        <div className="mx-auto flex h-full max-w-7xl flex-col items-center sm:gap-6">
          <H2WithDescription
            heading="Intencje i Liturgia"
            label="Dla parafian"
          />

          <div className="grid grid-cols-1 items-center gap-x-4 gap-y-10 rounded-2xl px-3 py-4 sm:grid-cols-2 sm:py-8 md:gap-10">
            <div className="flex flex-col items-center gap-5 text-center sm:w-4/5 sm:items-start sm:justify-self-end sm:text-start">
              <h3 className="text-balance text-xl font-medium sm:text-2xl">
                Zapoznaj się z intencjami mszalnymi na obecny tydzień oraz
                dzisiejszą liturgię słowa
              </h3>
              <Link
                className="rounded bg-accent-700 px-8 py-2 text-xl font-medium tracking-wide text-white transition-colors hover:bg-accent-600 sm:text-2xl"
                to="/intencje"
              >
                Sprawdź
              </Link>
            </div>

            <div className="intencje-img rounded-xl text-white shadow-xl after:text-4xl after:content-['Intencje_\A_+_\A_mszalne'] sm:after:text-5xl" />
          </div>
        </div>
      </section>

      <section
        className="px-4 py-10 sm:py-20 lg:mb-16"
        aria-label="Historia parafii"
      >
        <div className="mx-auto mb-4 flex h-full max-w-7xl flex-col items-center gap-6 lg:mb-4">
          <H2WithDescription
            heading="Historia parafii"
            label="Nasza przeszłość"
          />

          <div className="relative flex w-full flex-col gap-y-3 px-3 md:max-w-[75%] lg:grid lg:w-full lg:max-w-full lg:grid-cols-7 lg:grid-rows-1">
            <img
              className="group z-10 rounded-xl transition-all lg:col-start-4 lg:col-end-7 lg:row-start-1 lg:row-end-2 lg:hover:z-20 lg:hover:scale-[1.02] lg:hover:shadow-2xl"
              src="/kosciol-front.jpg"
              alt="Zdjęcie przodu koscioła parafialnego, w pierwszym planie krzyż, po lewej kaplica z dzwonnicą"
            />
            <div className="z-10 h-fit rounded-xl bg-accent-200 p-4 shadow-xl lg:col-start-2 lg:col-end-5 lg:row-start-1 lg:row-end-2 lg:translate-y-full lg:p-8">
              <p className="cutoff-text text-base16 md:text-lg">
                Parafia w Brzeźnie pw. Matki Bożej Nieustającej Pomocy została
                założona w 1980 roku. Jej historia jest bogata i pełna wydarzeń,
                które kształtowały życie lokalnej społeczności. W ciągu lat
                parafia stała się miejscem duchowego wsparcia i integracji
                mieszkańców...
              </p>
              <Link
                to="/kosciol-parafialny"
                className="mt-4 inline-block rounded bg-accent-700 px-6 py-2 text-lg font-medium text-white transition-colors hover:bg-accent-600"
              >
                Czytaj dalej
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        className="bg-white px-4 py-10 sm:py-20"
        aria-label="Kancelaria parafialna i kontakt"
      >
        <div className="mx-auto flex h-full max-w-5xl flex-col items-center gap-10 px-3">
          <H2WithDescription
            heading="Kancelaria parafialna"
            label="Skontaktuj się z nami"
          />

          <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-12 lg:grid-cols-4 lg:justify-items-center">
            <div className="flex flex-col gap-4">
              <div className="mb-4 w-fit rounded-full bg-accent-100 p-3">
                <IoLocationOutline className="info-icon" />
              </div>
              <p className="text-xl font-semibold md:text-2xl lg:text-3xl">
                Gdzie?
              </p>
              <p className="text-base16 md:text-xl">
                Po prawej stronie kościoła na plebanii
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="mb-4 w-fit rounded-full bg-accent-100 p-3">
                <IoMdCalendar className="info-icon" />
              </div>
              <p className="text-xl font-semibold md:text-2xl lg:text-3xl">
                Kiedy?
              </p>
              <p className="text-base16 md:text-xl">
                W dni powszednie (weekend nieczynna)
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="mb-4 w-fit rounded-full bg-accent-100 p-3">
                <IoTimeOutline className="info-icon" />
              </div>
              <p className="text-xl font-semibold md:text-2xl lg:text-3xl">
                O której?
              </p>
              <p className="text-base16 md:text-xl">17:00 - 17:45</p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="mb-4 w-fit rounded-full bg-accent-100 p-3">
                <MdOutlinePhone className="info-icon" />
              </div>
              <p className="text-xl font-semibold md:text-2xl lg:text-3xl">
                Nr. Tel
              </p>
              <a
                className="text-base16 underline underline-offset-2 transition-colors hover:text-slate-500 md:text-xl"
                href="tel:780-598-180"
              >
                780-598-180
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        className="-mb-20 px-4 py-10 sm:px-4 sm:py-20"
        aria-label="Porządek nabożeństw"
        id="nabozenstwa"
      >
        <div className="mx-auto flex h-full max-w-4xl flex-col items-center gap-10 px-3 lg:gap-16">
          <H2WithDescription
            heading="Porządek nabożeństw"
            label="Stałe godziny mszy św."
          />
          <div className="grid grid-cols-1 gap-y-8 sm:grid-cols-2 sm:gap-x-8 md:gap-x-16">
            <div className="overflow-clip rounded-2xl bg-white shadow-md transition-all duration-300 hover:-translate-y-4 hover:shadow-xl">
              <img
                className="aspect-[16/10] max-h-[250px] w-full object-cover object-bottom lg:aspect-auto"
                src="/kosciol-tlo-compressed.jpg"
                alt="Zdjęcie kościoła parafialnego z lotu ptaka"
              />
              <div className="p-6 md:px-10">
                <h3 className="mb-6 text-center text-2xl font-semibold uppercase md:mb-8 lg:text-3xl">
                  Kościół
                </h3>
                <div className="flex flex-col gap-y-4 md:gap-y-6">
                  <div className="space-y-1">
                    <p className="text-xl font-medium sm:text-2xl">
                      Niedziela i święta:
                    </p>
                    <p className="text-balance">8:00 — 10:00 — 12:00 — 18:00</p>
                  </div>

                  <div className="space-y-1">
                    <p className="text-xl font-medium sm:text-2xl">
                      Dni powszednie:
                    </p>
                    <p>7:00 — 18:00</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="overflow-clip rounded-2xl bg-white shadow-md transition-all duration-300 hover:-translate-y-4 hover:shadow-xl">
              <img
                className="aspect-[16/10] max-h-[250px] w-full object-cover object-center lg:aspect-auto"
                src="/aaron-burden-ia0Zxx_sDr8-unsplash.jpg"
                alt="Wielki ciemny krzyż na tle zachmurzonego, błękitnego nieba"
              />
              <div className="p-6 md:px-10">
                <h3 className="mb-6 text-center text-2xl font-semibold uppercase sm:mb-8 lg:text-3xl">
                  Kaplice
                </h3>
                <div className="flex flex-col gap-y-4 md:gap-y-6">
                  <div className="space-y-1">
                    <p className="text-xl font-medium sm:text-2xl">
                      Szczepidło{' '}
                      <span className="font-normal italic text-slate-600">
                        (niedziela):
                      </span>
                    </p>
                    <p>9:00</p>
                  </div>

                  <div className="space-y-1">
                    <p className="text-xl font-medium sm:text-2xl">
                      Głodno{' '}
                      <span className="font-normal italic text-slate-600">
                        (niedziela):
                      </span>
                    </p>
                    <p>11:00</p>
                  </div>
                  {/* <p className="text-xl font-medium sm:text-2xl">
                      Niedziela i święta:
                    </p>
                    <p>10:00</p>
                  </div>

                  <div className="space-y-1">
                    <p className="text-xl font-medium sm:text-2xl">
                      Dni powszednie:
                    </p>
                    <p className="italic text-slate-600">Brak mszy</p>
                  </div> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default LandingPage;
