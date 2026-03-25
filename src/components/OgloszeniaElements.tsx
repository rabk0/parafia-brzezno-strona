import { motion } from 'motion/react';

import { useOgloszenia } from '../hooks/useOgloszenia';

import OgloszeniaElementsSkeleton from '../ui/OgloszeniaElementsSkeleton';

function OgloszeniaElements() {
  const { ogloszenia, isLoading, error } = useOgloszenia();

  if (isLoading) return <OgloszeniaElementsSkeleton />;
  if (error) return <p className="mt-10 text-center">{error.message}</p>;

  if (!isLoading && !error)
    return (
      <div className="flex flex-col gap-8 px-2">
        <h3 className="text-balance text-3xl font-semibold md:text-4xl">
          {ogloszenia?.tytul}
        </h3>
        <div className="flex flex-col gap-8">
          {ogloszenia?.ogloszenia.map((punkt, i) => (
            <motion.div
              className="flex gap-4 text-xl"
              key={i}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ bounce: 0 }}
            >
              <span className="font-light text-slate-600">{i + 1}.</span>
              <p className="leading-normal">{punkt.ogloszenie}</p>
            </motion.div>
          ))}
        </div>
      </div>
    );
}

export default OgloszeniaElements;
