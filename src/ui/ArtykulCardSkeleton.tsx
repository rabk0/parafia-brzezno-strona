import Skeleton from 'react-loading-skeleton';

import 'react-loading-skeleton/dist/skeleton.css';

interface ArtykulCardSkeletonProps {
  mobile?: boolean;
  pageSize?: number;
}

function ArtykulCardSkeleton({
  mobile = false,
  pageSize = 6,
}: ArtykulCardSkeletonProps) {
  if (!mobile)
    return Array.from({ length: pageSize }).map((_, i) => (
      <div
        className="flex h-[380px] max-w-[450px] grow flex-col justify-between overflow-clip rounded-xl bg-white/50 px-4 py-2"
        key={i}
      >
        <Skeleton height={'200px'} />
        <Skeleton count={3} />
        <Skeleton width={'40%'} />
      </div>
    ));

  if (mobile)
    return (
      <div className="mb-10 w-full md:hidden">
        <div className="mx-auto flex h-[360px] max-w-[450px] grow flex-col justify-between overflow-clip rounded-xl bg-white/50 px-4 py-2">
          <Skeleton height={'200px'} />
          <Skeleton count={3} />
          <Skeleton width={'50%'} />
        </div>
      </div>
    );
}

export default ArtykulCardSkeleton;
