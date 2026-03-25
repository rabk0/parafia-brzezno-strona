import ArtykulCard from './ArtykulCard';
import Pagination from '../ui/Pagination';
import H2 from '../ui/H2';
import ArtykulCardSkeleton from '../ui/ArtykulCardSkeleton';

import { useArtykulyPaginated } from '../hooks/useArtykuly';

function Artykuly() {
  const { artykuly, count, isLoading, error } = useArtykulyPaginated();

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-6 px-3 pb-6">
      <H2>Wszystkie aktualności</H2>

      {error && <p>{error.message}</p>}

      {!error && (
        <div className="flex w-full flex-col items-center gap-10">
          <div className="grid w-full grid-cols-1 gap-y-10 md:grid-cols-2 md:gap-x-8 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-16">
            {isLoading ? (
              <ArtykulCardSkeleton />
            ) : (
              artykuly?.map(artykul => (
                <ArtykulCard artykul={artykul} key={artykul.id} />
              ))
            )}
          </div>
          {!isLoading && <Pagination count={count as number} />}
        </div>
      )}

      <p className="mt-8 rounded bg-white px-4 py-1 text-center text-base shadow-md sm:text-xl">
        Po więcej aktualnych informacji z życia parafii, zapraszamy na naszego
        <a
          href="https://www.facebook.com/profile.php?id=61561798927936"
          target="_blank"
          className="font-bold text-blue-700 transition-colors hover:text-blue-500"
        >
          {' '}
          facebooka!
        </a>
      </p>
    </div>
  );
}

export default Artykuly;
