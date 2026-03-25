import {
  Link,
  useNavigate,
  useParams,
  useSearchParams,
} from 'react-router-dom';
import { IoHomeOutline, IoReturnDownBackSharp } from 'react-icons/io5';
import { GrArticle } from 'react-icons/gr';

import Gallery from './Gallery';
import ArtykulElToRender from './ArtykulElToRender';
import SpinnerBig from '../ui/SpinnerBig';
import SubpageContainer from '../ui/SubpageContainer';

import { useArtykul, useArtykulNext } from '../hooks/useArtykuly';
import { useEffect } from 'react';

function ArtykulDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // if there is no id, then PageNotFound element will display (thanks to router in App.tsx)
  const { artykul, isLoading, error } = useArtykul(id!);
  const { artykulNext, error: errorNext } = useArtykulNext(id!);

  useEffect(() => {
    if (artykul && !searchParams.get('tytuł')) {
      searchParams.set('tytuł', artykul.tytul);
      setSearchParams(searchParams, { replace: true });
    }
  }, [artykul?.tytul]);

  if (error)
    return (
      <SubpageContainer>
        <div className="mx-auto flex min-h-[500px] max-w-5xl flex-col place-items-center gap-6 px-2 pt-10 sm:px-8 sm:pt-12">
          <h2 className="text-3xl">Ten artykuł nie istnieje.</h2>

          <Link
            to="/aktualnosci"
            className="mt-4 flex items-center gap-2 text-xl underline transition-colors hover:text-gray-700"
          >
            <GrArticle />
            <span>Wróc do wszystkich artykułów</span>
          </Link>
        </div>
      </SubpageContainer>
    );

  return (
    <SubpageContainer>
      <div className="mx-auto flex max-w-5xl flex-col gap-12 px-2 pt-8 sm:px-8 sm:pt-12">
        {isLoading && <SpinnerBig />}
        {!isLoading && (
          <>
            <div className="flex flex-col gap-y-2">
              <h2 className="text-3xl font-bold sm:text-4xl">
                {artykul?.tytul}
              </h2>
              <p className="text-gray-700">
                Data publikacji:{' '}
                {new Date(artykul?.created_at!).toLocaleDateString('pl')}
              </p>
            </div>

            <div className="flex flex-col gap-6">
              {artykul?.tresc.map((el, i) => (
                <ArtykulElToRender el={el} key={i} />
              ))}
            </div>

            {artykul?.galeria && artykul?.galeria?.length !== 0 && (
              <Gallery galeria={artykul.galeria} />
            )}

            {artykulNext && !errorNext && (
              <div className="mb-4 flex flex-col gap-4 border-t-2 border-accent-200 pt-4">
                <p className="text-xl font-semibold md:text-2xl">
                  Poprzedni artykuł:{' '}
                </p>
                <Link
                  className="flex w-full gap-4 rounded bg-white p-2 leading-relaxed text-slate-700 shadow transition-shadow hover:shadow-lg md:gap-6 md:p-3"
                  to={`/artykul/${artykulNext.id}`}
                  onClick={e => e.currentTarget.blur()}
                >
                  {artykulNext.thumbnail ? (
                    <img
                      src={artykulNext.thumbnail}
                      className="h-16 w-24 shrink-0 rounded object-cover md:h-28 md:w-44"
                      // className="h-20 w-32 shrink-0 rounded md:h-28 md:w-48"
                    />
                  ) : (
                    <img
                      src="/kosciol-szkic.jpg"
                      className="h-20 w-32 shrink-0 rounded md:h-28 md:w-48"
                    />
                  )}

                  <p className="cutoff-text text-base16 md:text-xl md:leading-relaxed">
                    {artykulNext.tytul}
                  </p>
                </Link>
              </div>
            )}

            <div className="flex justify-between border-t-2 border-accent-200 pt-4">
              <Link
                to="/"
                className="flex items-center gap-2 underline underline-offset-2 transition-colors hover:text-gray-700"
              >
                <IoHomeOutline />
                <span className="">Strona główna</span>
              </Link>

              <button
                className="flex items-center gap-2 underline underline-offset-2 transition-colors hover:text-gray-700"
                onClick={() => navigate(-1)}
              >
                <IoReturnDownBackSharp />
                <span className="">Powrót</span>
              </button>
            </div>
          </>
        )}
      </div>
    </SubpageContainer>
  );
}

export default ArtykulDetails;
