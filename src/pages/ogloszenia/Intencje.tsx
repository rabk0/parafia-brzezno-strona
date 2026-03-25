import SubpageContainer from '../../ui/SubpageContainer';
import IntencjeElements from '../../components/IntencjeElements';

function Intencje() {
  return (
    <SubpageContainer>
      <div className="mx-auto flex h-full min-h-[600px] max-w-7xl flex-col gap-6 px-4 pt-8 sm:pt-12 lg:flex-row lg:gap-20">
        <div className="order-1 flex w-full flex-col lg:order-2">
          <IntencjeElements />
        </div>

        <iframe
          src="https://opoka.org.pl/liturgia_iframe"
          className="order-2 mx-4 mt-4 h-[780px] rounded-xl bg-white px-4 py-8 lg:order-1 lg:mx-0 lg:mt-20 lg:min-h-[850px]"
          title="Liturgia słowa na dzisiaj"
        ></iframe>
      </div>
    </SubpageContainer>
  );
}

export default Intencje;
