import Skeleton from 'react-loading-skeleton';

import 'react-loading-skeleton/dist/skeleton.css';

function OgloszeniaElementsSkeleton() {
  return (
    <div className="flex w-full flex-col gap-8">
      <h3 className="w-2/3 text-3xl font-semibold md:text-4xl">
        <Skeleton count={1} />
      </h3>

      <p className="flex flex-col gap-4">
        {Array.from({ length: 7 }).map((_, i) => (
          <Skeleton key={i} count={3} />
        ))}
      </p>
    </div>
  );
}

export default OgloszeniaElementsSkeleton;
