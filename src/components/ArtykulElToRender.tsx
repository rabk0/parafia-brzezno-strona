import Lightbox from 'yet-another-react-lightbox';

import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Download, Fullscreen, Zoom } from 'yet-another-react-lightbox/plugins';

type ArtykulElToRenderProps = TextProps | Link;
interface TextProps {
  type: 'h3' | 'p' | 'imgUrl';
  data: string;
}

interface Link {
  type: 'a';
  data: { text: string; url: string };
}

function ArtykulElToRender({ el }: { el: ArtykulElToRenderProps }) {
  const [imgOpen, setImgOpen] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (!searchParams.get('img')) setImgOpen(false);
  }, [searchParams]);

  if (el.type === 'h3')
    return <h3 className="mb-1 mt-2 text-2xl font-medium">{el.data}</h3>;

  if (el.type === 'p') return <p className="mb-2 leading-7">{el.data}</p>;

  if (el.type === 'a')
    return (
      <div className="first-of-type:mt-8">
        <a
          className="break-words text-blue-700 underline transition-all hover:text-blue-500 hover:underline-offset-2"
          href={el.data.url}
          target="_blank"
        >
          {el.data.text}
        </a>
        <br />
      </div>
    );

  if (el.type === 'imgUrl')
    return (
      <>
        <img
          onClick={() => {
            setImgOpen(true);
            searchParams.set('img', 'open');
            setSearchParams(searchParams);
          }}
          src={el.data}
          className="my-8 max-h-screen w-max max-w-full hover:cursor-pointer"
        />
        <Lightbox
          open={imgOpen}
          close={() => {
            setImgOpen(false);
            searchParams.delete('img');
            setSearchParams(searchParams, { replace: true });
            navigate(-1);
          }}
          slides={[{ src: el.data }]}
          render={{ buttonNext: () => null, buttonPrev: () => null }}
          carousel={{ finite: true }}
          zoom={{ maxZoomPixelRatio: 1.5 }}
          plugins={[Fullscreen, Zoom, Download]}
        />
      </>
    );
}

export default ArtykulElToRender;
