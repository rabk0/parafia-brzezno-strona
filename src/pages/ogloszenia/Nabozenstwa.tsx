import { useState } from 'react';
import H2 from '../../ui/H2';
import SubpageContainer from '../../ui/SubpageContainer';

const nabozenstwaBrzezno: Nabozenstwo[] = [
  { dni: 'Niedziela i święta', godziny: '8:00 — 10:00 — 12:00 — 18:00' },
  { dni: 'Dni powszednie', godziny: '7:00 — 18:00' },
];

const nabozenstwaKaplice: Nabozenstwo[] = [
  { dni: 'Niedziela i święta', godziny: '10:00' },
  // { dni: 'Święta zniesione', godziny: 'Lato — 16:30 | Zima — 15:30' },
];

interface Nabozenstwo {
  dni: string;
  godziny: string;
}

function Nabozenstwa() {
  const [nabBrzezno] = useState<Nabozenstwo[]>(nabozenstwaBrzezno);
  const [nabKaplice] = useState<Nabozenstwo[]>(nabozenstwaKaplice);

  return (
    <SubpageContainer>
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-center gap-4 space-y-5 px-2 py-12">
        <H2>Porządek nabożeństw</H2>

        <h3 className="text-3xl font-medium">Kościół Parafialny</h3>
        {nabBrzezno.map(nab => (
          <div className="flex flex-col items-center gap-1" key={nab.dni}>
            <h4 className="text-2xl font-medium">{nab.dni}:</h4>
            <p className="text-xl">{nab.godziny}</p>
          </div>
        ))}

        <div className="border-t-2 border-accent-200">
          <h3 className="mb-8 mt-12 text-3xl font-medium">Kaplica w Głodnie</h3>
          {nabKaplice.map(nab => (
            <div className="flex flex-col items-center gap-1" key={nab.dni}>
              <h4 className="text-2xl font-medium">{nab.dni}:</h4>
              {/* <p className="text-xl first-of-type:mb-2">{nab.godziny}</p> */}
              <p className="text-xl first-of-type:mb-2">11:00</p>
            </div>
          ))}
        </div>

        <div className="border-t-2 border-accent-200">
          <h3 className="mb-8 mt-12 text-3xl font-medium">
            Kaplica w Szczepidle
          </h3>
          {nabKaplice.map(nab => (
            <div className="flex flex-col items-center gap-1" key={nab.dni}>
              <h4 className="text-2xl font-medium">{nab.dni}:</h4>
              {/* <p className="text-xl first-of-type:mb-2">{nab.godziny}</p> */}
              <p className="text-xl first-of-type:mb-2">9:00</p>
            </div>
          ))}
        </div>
      </div>
    </SubpageContainer>
  );
}

export default Nabozenstwa;
