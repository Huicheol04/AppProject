import svgPaths from "./svg-iqp9topc9i";
import imgPhotoModeHighFidelity from "./f5558d35a88ca882402eb144f1ffe9150a6b55fb.png";

function Container3() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="Container">
      <div className="absolute bg-[rgba(255,255,255,0.6)] h-[32px] left-[15px] top-0 w-[2px]" data-name="Vertical Divider" />
      <div className="absolute bg-[rgba(255,255,255,0.6)] h-[2px] left-0 top-[15px] w-[32px]" data-name="Horizontal Divider" />
    </div>
  );
}

function Container2() {
  return (
    <div className="absolute content-stretch flex flex-col inset-[46%_44.67%] items-start" data-name="Container">
      <Container3 />
    </div>
  );
}

function Container1() {
  return (
    <div className="h-[400px] relative shrink-0 w-[300px]" data-name="Container">
      <div className="absolute bg-[rgba(255,255,255,0)] border-l-4 border-solid border-t-4 border-white left-0 rounded-tl-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] size-[48px] top-0" data-name="Overlay+Border+Shadow" />
      <div className="absolute bg-[rgba(255,255,255,0)] border-r-4 border-solid border-t-4 border-white right-0 rounded-tr-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] size-[48px] top-0" data-name="Overlay+Border+Shadow" />
      <div className="absolute bg-[rgba(255,255,255,0)] border-b-4 border-l-4 border-solid border-white bottom-0 left-0 rounded-bl-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] size-[48px]" data-name="Overlay+Border+Shadow" />
      <div className="absolute bg-[rgba(255,255,255,0)] border-b-4 border-r-4 border-solid border-white bottom-0 right-0 rounded-br-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] size-[48px]" data-name="Overlay+Border+Shadow" />
      <Container2 />
    </div>
  );
}

function Container() {
  return (
    <div className="absolute content-stretch flex inset-0 items-center justify-center" data-name="Container">
      <Container1 />
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold','Noto_Sans_KR:Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[24px] text-white tracking-[-0.6px] w-[193.28px]">
        <p className="leading-[32px]">사진을 찍어주세요</p>
      </div>
    </div>
  );
}

function OverlayBorderOverlayBlur() {
  return (
    <div className="backdrop-blur-[6px] bg-[rgba(38,38,34,0.8)] content-stretch flex items-center justify-center px-[32px] py-[16px] relative rounded-[9999px] shrink-0" data-name="Overlay+Border+OverlayBlur">
      <div aria-hidden className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <Container4 />
    </div>
  );
}

function Margin() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[48px] relative shrink-0" data-name="Margin">
      <OverlayBorderOverlayBlur />
    </div>
  );
}

function Img() {
  return (
    <div className="h-[20px] relative shrink-0 w-[22.5px]" data-name="Img">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22.5 20">
        <g id="Img">
          <path d={svgPaths.pb5fc400} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Img />
    </div>
  );
}

function OverlayBorder() {
  return (
    <div className="bg-[rgba(255,255,255,0.1)] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[56px]" data-name="Overlay+Border">
      <div aria-hidden className="absolute border border-[rgba(255,255,255,0.2)] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <Container6 />
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#e60023] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[104px]" data-name="Button">
      <div aria-hidden className="absolute border-4 border-solid border-white inset-0 pointer-events-none rounded-[9999px]" />
      <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[rgba(255,255,255,0)] left-1/2 rounded-[9999px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] size-[96px] top-1/2" data-name="Button:shadow" />
    </div>
  );
}

function Container7({ onCapture }: { onCapture?: () => void }) {
  return (
    <button onClick={onCapture} className="content-stretch flex items-center justify-center relative shrink-0 cursor-pointer border-0 p-0 bg-transparent" data-name="Container">
      <Button />
      <div className="absolute left-[-4px] rounded-[9999px] size-[112px] top-[-4px]" data-name="Border">
        <div aria-hidden className="absolute border-2 border-[rgba(255,255,255,0.3)] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      </div>
    </button>
  );
}

function Img1() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Img">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Img">
          <path d={svgPaths.pa250f00} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Img1 />
    </div>
  );
}

function OverlayBorder1() {
  return (
    <div className="bg-[rgba(255,255,255,0.1)] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[56px]" data-name="Overlay+Border">
      <div aria-hidden className="absolute border border-[rgba(255,255,255,0.2)] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <Container8 />
    </div>
  );
}

function Container5({ onCapture }: { onCapture?: () => void }) {
  return (
    <div className="content-stretch flex h-[96px] items-center justify-between max-w-[384px] relative shrink-0 w-full" data-name="Container">
      <OverlayBorder />
      <Container7 onCapture={onCapture} />
      <OverlayBorder1 />
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(255,255,255,0.4)] w-[43.58px]">
        <p className="leading-[20px]">VIDEO</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white tracking-[1.4px] w-[56.53px]">
        <p className="leading-[20px]">PHOTO</p>
      </div>
      <div className="-translate-x-1/2 absolute bg-[#e60023] bottom-[-8px] left-[calc(50%+0.01px)] rounded-[9999px] size-[6px]" data-name="Background" />
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(255,255,255,0.4)] tracking-[0.1641px] whitespace-nowrap">
        <p className="leading-[20px]">SCAN</p>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex gap-[32px] items-center relative shrink-0" data-name="Container">
      <Container10 />
      <Container11 />
      <Container12 />
    </div>
  );
}

function OverlayOverlayBlur({ onCapture }: { onCapture?: () => void }) {
  return (
    <div className="backdrop-blur-[12px] bg-[rgba(38,38,34,0.4)] relative rounded-tl-[32px] rounded-tr-[32px] shrink-0 w-full" data-name="Overlay+OverlayBlur">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center pt-[16px] pb-[16px] px-[40px] relative size-full">
          <Container5 onCapture={onCapture} />
          <Container9 />
        </div>
      </div>
    </div>
  );
}

function Margin1({ onCapture }: { onCapture?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-start justify-end relative shrink-0 w-full" data-name="Margin">
      <OverlayOverlayBlur onCapture={onCapture} />
    </div>
  );
}

export default function PhotoModeHighFidelity({ onCapture }: { onCapture?: () => void }) {
  return (
    <div className="bg-black content-stretch flex flex-col items-center justify-between relative size-full" data-name="Photo Mode - High Fidelity">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPhotoModeHighFidelity} />
      <Container />
      <Margin />
      <Margin1 onCapture={onCapture} />
    </div>
  );
}