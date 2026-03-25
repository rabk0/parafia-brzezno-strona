import { PropsWithChildren } from 'react';

interface H2Props extends PropsWithChildren {}

function H2({ children }: H2Props) {
  return (
    <h2 className="mb-5 text-center text-4xl font-bold sm:text-5xl">
      {children}
    </h2>
  );
}

export default H2;
