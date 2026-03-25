import H2 from '../../ui/H2';
import SubpageContainer from '../../ui/SubpageContainer';
import OgloszeniaElements from '../../components/OgloszeniaElements';

function OgloszeniaParafialne() {
  return (
    <SubpageContainer>
      <div className="mx-auto flex min-h-svh max-w-4xl flex-col items-center justify-start gap-7 px-1 pt-8 sm:px-8 sm:pt-12 md:gap-12">
        <H2>Ogłoszenia parafialne</H2>

        <OgloszeniaElements />
      </div>
    </SubpageContainer>
  );
}

export default OgloszeniaParafialne;
