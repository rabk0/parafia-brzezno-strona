import { useState } from 'react';
import SubpageContainer from '../../ui/SubpageContainer';
import H2 from '../../ui/H2';

const wikariuszeDane: Wikariusz[] = [
  {
    imie: 'Seweryn Maciej Fikus',
    lata: '1991 - 1992',
  },
  {
    imie: 'Bogusław Wiszowaty',
    lata: '1992 - 1994',
  },
  {
    imie: 'Ryszard Kokoszka',
    lata: '1994 - 1994',
  },
  {
    imie: 'Waldemar Karasiński',
    lata: '1994 - 1995',
  },
  {
    imie: 'Janusz Tomczak',
    lata: '1995 - 1997',
  },
  {
    imie: 'Tomasz Nawrocki',
    lata: '1997 - 1998',
  },
  {
    imie: 'Andrzej Nowak',
    lata: '1998 - 2001',
  },
  {
    imie: 'Przemysław Wrzalik',
    lata: '2001 - 2002',
  },
  {
    imie: 'Krzysztof Łaszkiewicz',
    lata: '2002 - 2003',
  },
  {
    imie: 'Andrzej Mazur',
    lata: '2003 - 2004',
  },
  {
    imie: 'Mariusz Budkiewicz',
    lata: '2004 - 2010',
  },
  {
    imie: 'Tomasz Smoliński',
    lata: '2010 - 2011',
  },
  {
    imie: 'Artur Machała',
    lata: '2011 - 2013',
  },
  {
    imie: 'Piotr Kocurek',
    lata: '2013 - 2015',
  },
  {
    imie: 'Arkadiusz Joniec',
    lata: '2015 - 2016',
  },
  {
    imie: 'Marcin Ziółkowski',
    lata: '2016 - 2018',
  },
  {
    imie: 'Mateusz Markowski',
    lata: '2018 - 2019',
  },
  {
    imie: 'Grzegorz Barański',
    lata: '2019 - 2024',
  },
  {
    imie: 'Kamil Jakubowski',
    lata: '2024 - ...',
  },
];

interface Wikariusz {
  imie: string;
  lata: string;
}

function Duszpasterze() {
  const [wikariusze] = useState(wikariuszeDane);

  return (
    <SubpageContainer>
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-14 px-2 pt-8 leading-relaxed sm:px-8 sm:pt-12">
        <H2>Duszpasterze</H2>

        <div className="-mt-5 grid grid-cols-1 items-center gap-x-20 gap-y-8 md:grid-cols-[1fr_max-content]">
          <p className="text-xl leading-8">
            "Proboszcz jest własnym pasterzem zleconej sobie parafii,
            podejmującym pasterską troskę o powierzoną mu wspólnotę pod władzą
            biskupa diecezjalnego. Powołany jest do uczestnictwa w posłudze
            Chrystusa, ażeby dla tejże wspólnoty wykonywał zadania nauczania,
            uświęcania i kierowania, przy współpracy także innych prezbiterów i
            diakonów oraz niosących pomoc wiernych świeckich, zgodnie z
            przepisami prawa" (KPK 519).
          </p>
          <img
            src="/proboszcz.jpg"
            alt="Ksiądz sprawujący eucharystię, otrzymujący od Jezusa koronę cierniową"
            className="max-h-96 justify-self-center shadow-2xl"
          />
        </div>

        <div className="flex max-w-5xl flex-col gap-14 indent-4 lg:indent-0">
          <div className="space-y-6 border-b border-accent-800 pb-12 md:pb-24">
            <h3 className="mb-4 text-2xl font-medium">Proboszczowie parafii</h3>
            <p>
              Pierwszym administratorem i proboszczem naszej parafii jest
              <span className="font-semibold"> ks. Andrzej Walczak</span>,
              Kanonik Honorowy Kapituły Kolegiaty Uniejowskiej. Święcenia
              kapłańskie otrzymał z rąk biskupa Jana Zaręby 11.06.1983 r. Wraz z
              erygowaniem parafii Matki Bożej Nieustającej Pomocy w Brzeźnie
              przez bpa Henryka Muszyńskiego, późniejszego prymasa Polski, w
              dniu 17.12.1989 r. ks. Andrzej Walczak został najmłodszym w
              diecezji administratorem parafii (administrator posiada te same
              obowiązki i prawa, co proboszcz).
            </p>
            <h4>
              Decyzją ks. Biskupa Krzysztofa Wętkowskiego od 1 lipca 2024r.{' '}
              <span className="font-semibold">ks. Andrzej Walczak</span>{' '}
              przeszedł na emeryturę.
            </h4>
            <h4>
              Od 1 lipca 2024r. dekretem ks. Biskupa Krzysztofa Wętkowskiego,
              nowym proboszczem parafii został mianowany
              <span className="font-semibold"> ks. Tomasz Bartkowiak.</span>
            </h4>
          </div>
        </div>

        <div className="grid grid-cols-1 items-center gap-x-20 gap-y-8 md:mt-10 md:grid-cols-[max-content_1fr]">
          <img
            src="/wikariusz.jpg"
            alt="Ksiądz w konfesjonale spowiadający penitentkę"
            className="order-1 max-h-96 justify-self-center shadow-2xl md:order-none"
          />
          <p className="text-xl leading-8">
            "Ilekroć wydaje się to konieczne lub pożyteczne do właściwego
            wypełniania pasterskiej posługi w parafii, można przydzielić
            proboszczowi jednego lub kilku wikariuszy parafialnych, którzy jako
            współpracownicy proboszcza i uczestnicy jego troski, wspólną z
            proboszczem radą i gorliwością oraz pod jego władzą, wykonują dzieło
            pasterskiej posługi" (KPK 545).
          </p>
        </div>

        <div className="flex max-w-5xl flex-col gap-14">
          <div className="space-y-6 pb-6 md:pb-16">
            <h3 className="mb-4 text-2xl font-medium">Wikariusze parafii</h3>
            <p className="indent-4 lg:indent-0">
              Pierwszą osobą skierowaną do pomocy duszpasterskiej był kleryk
              <span className="font-semibold"> Dariusz Horbiński</span>{' '}
              <span className="font-light text-slate-700">(1990-1991)</span>. Od
              roku od 1991 do dziś posługę wikariusza pełnili w naszej parafii
              następujący kapłani:
            </p>
            <ul className="flex flex-col items-start gap-2 sm:grid sm:grid-flow-col sm:grid-rows-10">
              {wikariusze.map((wikariusz, i) => (
                <li className="border-accent-900 pt-3" key={wikariusz.imie}>
                  <span className="font-light text-slate-700">{i + 1}. </span>
                  <span className="font-medium">{`Ks. ${wikariusz.imie}`}</span>
                  <br />
                  <span className="font-light text-slate-700">{` (${wikariusz.lata})`}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </SubpageContainer>
  );
}

export default Duszpasterze;
