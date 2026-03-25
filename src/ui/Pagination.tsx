import { useSearchParams } from 'react-router-dom';

import { AKTUALNOSCI_PAGE_RESULTS_AMOUNT } from '../utils/globalConstants';
import { GrLinkNext, GrLinkPrevious } from 'react-icons/gr';

function Pagination({ count }: { count: number }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = !searchParams.get('page')
    ? 1
    : Number(searchParams.get('page'));
  const totalPageCount = Math.ceil(count! / AKTUALNOSCI_PAGE_RESULTS_AMOUNT);

  function nextPage() {
    const next = currentPage === totalPageCount ? currentPage : currentPage + 1;
    searchParams.set('page', next.toString());
    setSearchParams(searchParams);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function previousPage() {
    const previous = currentPage === 1 ? currentPage : currentPage - 1;
    searchParams.set('page', previous.toString());
    setSearchParams(searchParams);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  if (totalPageCount <= 1) return null;

  return (
    <div>
      <div className="flex items-center gap-4 overflow-hidden rounded-3xl bg-white text-2xl shadow">
        <button
          className="border-r px-8 py-3 transition-colors hover:bg-slate-200 disabled:text-slate-300 disabled:hover:bg-white"
          onClick={previousPage}
          disabled={currentPage === 1}
          title="Poprzednia strona"
        >
          <GrLinkPrevious />
        </button>

        <p className="flex gap-2 px-2 text-xl">
          <span className="font-bold">{currentPage}</span> z{' '}
          <span className="italic">{totalPageCount}</span>
        </p>

        <button
          className="border-l px-8 py-3 transition-colors hover:bg-slate-200 disabled:text-slate-300 disabled:hover:bg-white"
          onClick={nextPage}
          disabled={currentPage === totalPageCount}
          title="Następna strona"
        >
          <GrLinkNext />
        </button>
      </div>
    </div>
  );
}

export default Pagination;
