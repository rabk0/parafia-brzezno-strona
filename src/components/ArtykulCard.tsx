import { FaRegCalendarAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';

import { ArtykulFinal } from '../services/apiArtykuly';

function ArtykulCard({ artykul }: { artykul: ArtykulFinal }) {
  // Miniaturka artykułu
  // weź pierwszy obraz, jeśli nie ma to pierwszy obraz z galerii, jak nie ma nic to szkic
  const thumbnail =
    artykul.thumbnail ||
    artykul.tresc.find(artykul => artykul.type === 'imgUrl')?.data ||
    artykul.galeria?.at(0) ||
    '/kosciol-szkic.jpg';

  const publishedAt = new Date(artykul.created_at).toLocaleDateString('pl');

  return (
    <div className="group flex items-center justify-center">
      <Link
        className="flex h-[380px] max-w-[450px] grow flex-col overflow-clip rounded-xl bg-white shadow-md transition-[scale_box-shadow] sm:hover:scale-[1.02] lg:hover:shadow-xl"
        to={`/artykul/${artykul.id}`}
      >
        <div className="relative aspect-square h-[237px] w-full overflow-clip">
          <div className="imgGradient"></div>

          <img
            src={thumbnail}
            className="-z-50 block h-full w-full object-cover object-center transition-transform group-hover:scale-[1.02]"
            alt={`Miniatura artykułu o tytule: ${artykul.tytul}`}
          />
        </div>

        <div className="flex h-full flex-col place-content-between px-4 py-2">
          <h3 className="cutoff-text text-xl">{artykul.tytul}</h3>
          <p
            className="flex items-center gap-2 text-gray-600"
            aria-label="Data publikacji"
          >
            <FaRegCalendarAlt aria-hidden />
            {publishedAt}
          </p>
        </div>
      </Link>
    </div>
  );
}

export default ArtykulCard;
