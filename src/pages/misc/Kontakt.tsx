import { IoMdCall } from 'react-icons/io';

import SubpageContainer from '../../ui/SubpageContainer';

function Kontakt() {
  return (
    <SubpageContainer>
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-2 pt-8 sm:px-8 sm:pt-12">
        <h2 className="mb-5 text-3xl font-bold sm:text-4xl">
          Skontaktuj się z nami
        </h2>
        <h3 className="text-xl font-medium">
          Parafia Rzymskokatolicka pw. Matki Bożej Nieustającej Pomocy
        </h3>
        <h4 className="mb-8 text-lg italic">w Brzeźnie, obok Konina</h4>

        <div className="flex flex-col justify-between gap-y-10 border-b border-accent-200 sm:flex-row sm:justify-normal sm:gap-x-40">
          <address className="flex flex-col gap-8 not-italic">
            <div className="space-y-1">
              <p className="text-xl font-medium">Adres:</p>
              <p>Brzeźno, ul. Konińska 10 | 62-513 Krzymów</p>
            </div>

            <div className="space-y-1">
              <p className="text-xl font-medium">Telefon kontaktowy:</p>
              <a
                href="tel:780-598-180"
                className="flex items-center gap-1 underline hover:text-slate-700"
              >
                <IoMdCall />
                780-598-180
              </a>
            </div>
          </address>

          <div className="mb-5 flex flex-col gap-8 sm:mb-8">
            <div className="space-y-1">
              <p className="text-xl font-medium">Proboszcz parafii:</p>
              <p>ks. Tomasz Bartkowiak</p>
            </div>

            <div className="space-y-1">
              <p className="text-xl font-medium">Wikariusz:</p>
              <p>ks. Kamil Jakubowski</p>
            </div>
          </div>
        </div>

        <div className="space-y-3 border-b border-accent-200 pb-5 pt-5">
          <h3 className="text-xl font-medium">Kancelaria parafialna</h3>
          <p>
            Kancelaria jest czynna w dni powszednie w godzinach 17.00 - 17.45. W
            soboty i święta nieczynna
          </p>
        </div>

        <div className="mb-6 mt-14" id="googleMaps">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d453.63888539520326!2d18.299913301274827!3d52.19665548284007!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x471b3bd772d29819%3A0x9f8db6c0c43e4860!2sKo%C5%9Bci%C3%B3%C5%82%20Rzymskokatolicki%20pw.%20Matki%20Bo%C5%BCej%20Nieustaj%C4%85cej%20Pomocy%20w%20Brze%C5%BAnie!5e0!3m2!1spl!2spl!4v1728910491164!5m2!1spl!2spl"
            className="h-60 w-full border-none sm:h-96"
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Lokalizacja parafii i wskazówki dojazdu z Google Maps"
          ></iframe>
        </div>
      </div>
    </SubpageContainer>
  );
}

export default Kontakt;
