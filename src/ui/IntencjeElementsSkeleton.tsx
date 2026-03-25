import Skeleton from 'react-loading-skeleton';

import 'react-loading-skeleton/dist/skeleton.css';

function IntencjeElementsSkeleton() {
  return (
    <div className="flex h-auto w-full flex-col gap-8 self-start">
      <h2 className="text-center text-4xl md:text-5xl">
        <Skeleton width={'70%'} />
      </h2>

      {Array.from({ length: 7 }).map((_, i) => (
        <div className="flex flex-col gap-4" key={i}>
          <h3 className="w-1/2 text-2xl sm:w-1/3">
            <Skeleton />
          </h3>

          <div className="flex flex-col gap-2">
            <p className="flex gap-4">
              <Skeleton containerClassName="w-1/5 sm:w-[10%]" />
              <Skeleton count={2} containerClassName="w-full " />
            </p>

            <p className="flex gap-4">
              <Skeleton containerClassName="w-1/5 sm:w-[10%]" />
              <Skeleton count={2} containerClassName="w-full " />
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default IntencjeElementsSkeleton;
