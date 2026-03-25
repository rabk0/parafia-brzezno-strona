import Lightbox from 'yet-another-react-lightbox';

import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { RowsPhotoAlbum } from 'react-photo-album';
import {
  Counter,
  Download,
  Fullscreen,
  Zoom,
} from 'yet-another-react-lightbox/plugins';

import 'react-photo-album/rows.css';
import 'yet-another-react-lightbox/styles.css';
import 'yet-another-react-lightbox/plugins/counter.css';

import type { GalleryDimensions } from '../utils/types';
import { getImageDimensions } from '../utils/helpers';

function Gallery({ galeria }: { galeria: string[] }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  function onOpenAddSearchParam() {
    searchParams.set('gallery', 'open');
    setSearchParams(searchParams);
  }

  function onCloseRemoveSearchParam() {
    searchParams.delete('gallery');
    setSearchParams(searchParams, { replace: true });
    navigate(-1);
  }

  // This useEffect closes the gallery on back (-1) navigation
  // instead of navigating back to all articles/main page
  useEffect(() => {
    if (!searchParams.get('gallery')) setIndex(-1);
  }, [searchParams]);

  const [index, setIndex] = useState(-1);
  const [galleryDimensions, setGalleryDimensions] = useState<
    GalleryDimensions[]
  >([]);

  // On route load returns an array with all the gallery url's: {width, height and src}
  // RowsPhotoAlbum and Lightbox depend on this information
  useEffect(() => {
    Promise.all(
      galeria.map(async url => {
        const { height, width, src } = await getImageDimensions(url);
        return { src, height, width };
      }),
    ).then(data => {
      setGalleryDimensions(data);
    });
  }, []);

  return (
    <div>
      <RowsPhotoAlbum
        photos={galleryDimensions}
        onClick={({ index }) => {
          setIndex(index);
          onOpenAddSearchParam();
        }}
        spacing={containerWidth => {
          if (containerWidth >= 640) return 10;
          else return 5;
        }}
        componentsProps={{ button: { 'aria-label': 'Obraz z galerii' } }}
      />

      <Lightbox
        slides={galleryDimensions}
        open={index >= 0}
        index={index}
        close={() => {
          setIndex(-1);
          onCloseRemoveSearchParam();
        }}
        zoom={{ maxZoomPixelRatio: 1.5 }}
        plugins={[Fullscreen, Zoom, Counter, Download]}
      />
    </div>
  );
}

export default Gallery;
