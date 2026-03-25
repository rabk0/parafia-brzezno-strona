import { IoHomeOutline } from 'react-icons/io5';
import { Link } from 'react-router-dom';

import SubpageContainer from '../../ui/SubpageContainer';

function PageNotFound() {
  return (
    <SubpageContainer>
      <div className="mx-auto flex min-h-[500px] max-w-7xl flex-col place-items-center gap-6 px-2 pt-10 sm:px-8 sm:pt-12">
        <h3 className="text-3xl">Ta strona nie istnieje.</h3>
        <Link
          className="flex items-center gap-2 text-xl underline transition-colors hover:text-gray-700"
          to="/"
          replace
        >
          <IoHomeOutline />
          <span className="">Wróc na stronę główną</span>
        </Link>
      </div>
    </SubpageContainer>
  );
}

export default PageNotFound;
