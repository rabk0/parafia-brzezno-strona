import SubpageContainer from '../../ui/SubpageContainer';
import Artykuly from '../../components/Artykuly';

function Aktualnosci() {
  return (
    <SubpageContainer>
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-2 pt-8 sm:px-8 sm:pt-12">
        <Artykuly />
      </div>
    </SubpageContainer>
  );
}

export default Aktualnosci;
