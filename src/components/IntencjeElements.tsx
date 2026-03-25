import { motion } from 'motion/react';

import { CgCross } from 'react-icons/cg';

import { useIntencje } from '../hooks/useIntencje';
import IntencjeElementsSkeleton from '../ui/IntencjeElementsSkeleton';

function Intencje() {
  const { intencje, isLoading, error } = useIntencje();

  if (error) return <p className="m-10 text-center">{error.message}</p>;
  if (isLoading) return <IntencjeElementsSkeleton />;

  if (!isLoading && !error)
    return (
      <>
        <h2 className="mb-5 flex flex-col gap-2 text-balance text-center text-4xl font-bold md:mb-7 md:block md:flex-row md:text-5xl">
          <span>Intencje mszalne </span>
          <span className="md:before:content-['—_']">
            {intencje &&
              `${intencje[0].dzienMiesiaca.split(' ').splice(-2).join(' ')} - ${intencje[6].dzienMiesiaca.split(' ').splice(-2).join(' ')}`}
          </span>
        </h2>

        <div className="flex flex-col">
          {intencje &&
            intencje.map((dzien, i) => (
              <motion.div
                className="mb-4"
                key={i}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ bounce: 0 }}
              >
                <h3 className="mb-4 mt-2 text-2xl font-medium leading-none">
                  {dzien.dzienMiesiaca}
                  {dzien.patronDnia && ', '}
                  <span className="text-base16 font-normal italic text-slate-600">
                    {dzien.patronDnia}
                  </span>
                </h3>
                <div>
                  {dzien.msze.map((msza, i) => (
                    <div
                      className="mb-7 grid grid-cols-[44px_1fr] gap-4 text-base leading-7"
                      key={i}
                    >
                      <p className="justify-self-end">{msza.godzina}</p>
                      <div className="flex flex-col gap-2">
                        {msza.intencje.map(intencja => (
                          <p
                            className="flex items-center gap-2 text-balance"
                            key={intencja.intencja}
                          >
                            {intencja.zmarly && (
                              <CgCross
                                className="mt-1 size-4 shrink-0 self-start text-black"
                                aria-hidden
                              />
                            )}
                            {intencja.intencja}
                          </p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
        </div>
      </>
    );
}

export default Intencje;
