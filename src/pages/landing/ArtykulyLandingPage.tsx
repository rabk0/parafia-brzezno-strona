import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';

import ArtykulCard from '../../components/ArtykulCard';
import ArtykulCardSkeleton from '../../ui/ArtykulCardSkeleton';

import { useArtykuly } from '../../hooks/useArtykuly';

import 'swiper/css';
import 'swiper/css/pagination';

function ArtykulyLandingPage() {
  const { artykuly, isLoading, error } = useArtykuly();

  return (
    <div className="mx-auto flex max-w-7xl flex-col items-center gap-10 px-3 py-6">
      {error && <p className="my-10">{error.message}</p>}

      {!error && (
        <>
          <div className="mb-10 hidden w-full grid-cols-2 gap-x-6 gap-y-8 md:grid lg:grid-cols-3 lg:gap-x-10 lg:gap-y-16">
            {isLoading ? (
              <ArtykulCardSkeleton />
            ) : (
              artykuly?.map(artykul => (
                <ArtykulCard artykul={artykul} key={artykul.id} />
              ))
            )}
          </div>

          <div className="w-full md:hidden">
            <div className="relative">
              <Swiper
                modules={[Pagination]}
                pagination={{
                  el: '.swiper-pagination',
                  clickable: true,
                  bulletClass: 'swiper-bigger-bullet',
                  bulletActiveClass: 'swiper-bigger-bullet-active',
                }}
                spaceBetween={50}
              >
                {isLoading ? (
                  <ArtykulCardSkeleton mobile={true} />
                ) : (
                  artykuly?.map(artykul => (
                    <SwiperSlide key={artykul.id} className="mb-5">
                      <ArtykulCard artykul={artykul} />
                    </SwiperSlide>
                  ))
                )}
              </Swiper>

              <div className="absolute -bottom-[40px] left-0 w-full">
                <div className="swiper-pagination"></div>
              </div>
            </div>
          </div>

          <Link
            className="mt-6 rounded bg-accent-700 px-8 py-2 text-xl font-medium tracking-wide text-white transition-colors hover:bg-accent-600 sm:mt-0 sm:text-2xl"
            to="/aktualnosci"
          >
            Wszystkie artykuły
          </Link>
        </>
      )}

      <p className="text-balance rounded bg-white px-4 py-1 text-center text-base shadow-sm shadow-blue-200 sm:text-xl">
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

export default ArtykulyLandingPage;
