import { PropsWithChildren } from 'react';

function SubpageContainer({ children }: PropsWithChildren) {
  return <section className="bg-accent-50 px-2">{children}</section>;
}

export default SubpageContainer;
