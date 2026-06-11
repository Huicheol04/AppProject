import svgPaths from "./svg-extg47o36x";
import imgInspiringLifestylePhotographyAestheticMinimalistHomeInteriorSoftNaturalMorningLight from "./301ca29ec995fbac3f9106abc2a0266557173b22.png";
import imgContainer from "./1221952bb076faa55964cb21e3a51c8f16eaf295.png";
import imgContainer1 from "./3cf2753ae5f47b5bf97c55da4ef06c0305f0a283.png";

function InspiringLifestylePhotographyAestheticMinimalistHomeInteriorSoftNaturalMorningLight() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="inspiring lifestyle photography, aesthetic minimalist home interior, soft natural morning light">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[130.21%] left-0 max-w-none top-[-15.1%] w-full" src={imgInspiringLifestylePhotographyAestheticMinimalistHomeInteriorSoftNaturalMorningLight} />
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch drop-shadow-[0px_2px_1px_rgba(0,0,0,0.06),0px_4px_1.5px_rgba(0,0,0,0.07)] flex flex-col items-start relative shrink-0" data-name="Heading 1">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[30px] text-white tracking-[-0.2051px] whitespace-nowrap">
        <p className="leading-[36px]">Good Morning</p>
      </div>
    </div>
  );
}

function Overlay() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.05)] content-stretch flex inset-0 items-end p-[32px]" data-name="Overlay">
      <Heading />
    </div>
  );
}

function BackgroundShadow() {
  return (
    <div className="bg-[#d9d9d9] content-stretch flex flex-col h-[200px] items-start justify-center overflow-clip relative rounded-bl-[40px] rounded-br-[40px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] shrink-0 w-full" data-name="Background+Shadow">
      <InspiringLifestylePhotographyAestheticMinimalistHomeInteriorSoftNaturalMorningLight />
      <Overlay />
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold','Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[36px] text-black w-[72px]">
        <p className="leading-[40px]">사진</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="relative shrink-0 size-[96px]" data-name="Container">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgContainer} />
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Container">
      <Container3 />
    </div>
  );
}

function BackgroundBorderShadow({ onClick }: { onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="bg-[#f6f6f3] drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] h-[120px] relative rounded-[32px] shrink-0 w-full cursor-pointer text-left p-0 border-0 outline-none focus:outline-none transition-transform active:scale-[0.98]" 
      data-name="Background+Border+Shadow"
    >
      <div aria-hidden className="absolute border border-[rgba(0,0,0,0.05)] border-solid inset-0 pointer-events-none rounded-[32px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between px-[40px] relative size-full">
          <Container1 />
          <Container2 />
        </div>
      </div>
    </button>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold','Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[36px] text-black w-[36px]">
        <p className="leading-[40px]">글</p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="relative shrink-0 size-[96px]" data-name="Container">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgContainer1} />
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Container">
      <Container6 />
    </div>
  );
}

function BackgroundBorderShadow1({ onClick }: { onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="bg-[#f6f6f3] drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] h-[120px] relative rounded-[32px] shrink-0 w-full cursor-pointer text-left p-0 border-0 outline-none focus:outline-none transition-transform active:scale-[0.98]" 
      data-name="Background+Border+Shadow"
    >
      <div aria-hidden className="absolute border border-[rgba(0,0,0,0.05)] border-solid inset-0 pointer-events-none rounded-[32px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between px-[40px] relative size-full">
          <Container4 />
          <Container5 />
        </div>
      </div>
    </button>
  );
}

function Container({ onPhotoClick, onTextClick }: { onPhotoClick?: () => void; onTextClick?: () => void }) {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[16px] items-start px-[24px] relative size-full">
        <BackgroundBorderShadow onClick={onPhotoClick} />
        <BackgroundBorderShadow1 onClick={onTextClick} />
      </div>
    </div>
  );
}

function Margin({ onPhotoClick, onTextClick }: { onPhotoClick?: () => void; onTextClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-start pt-[24px] relative shrink-0 w-full" data-name="Margin">
      <Container onPhotoClick={onPhotoClick} onTextClick={onTextClick} />
    </div>
  );
}

function Img() {
  return (
    <div className="h-[36px] relative shrink-0 w-[40.5px]" data-name="Img">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40.5 36">
        <g id="Img">
          <path d={svgPaths.p27309000} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Img />
    </div>
  );
}

function BackgroundShadow2() {
  return (
    <div className="bg-[#898787] content-stretch drop-shadow-[0px_4px_2px_rgba(0,0,0,0.25)] flex h-[110px] items-center justify-center relative rounded-[20px] shrink-0 w-[130px]" data-name="Background+Shadow">
      <Container10 />
    </div>
  );
}

function Container9() {
  return (
    <div className="absolute content-stretch flex inset-[0_250px_0_0] items-center justify-center" data-name="Container">
      <BackgroundShadow2 />
    </div>
  );
}

function Img1() {
  return (
    <div className="relative shrink-0 size-[36px]" data-name="Img">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 36.0053">
        <g id="Img">
          <path d={svgPaths.p1863f500} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Img1 />
    </div>
  );
}

function BackgroundShadow3() {
  return (
    <div className="bg-[#898787] content-stretch drop-shadow-[0px_4px_2px_rgba(0,0,0,0.25)] flex h-[110px] items-center justify-center relative rounded-[20px] shrink-0 w-[130px]" data-name="Background+Shadow">
      <Container12 />
    </div>
  );
}

function Container11() {
  return (
    <div className="absolute content-stretch flex inset-[0_125px] items-center justify-center" data-name="Container">
      <BackgroundShadow3 />
    </div>
  );
}

function Img2() {
  return (
    <div className="h-[36px] relative shrink-0 w-[31.5px]" data-name="Img">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31.5 36">
        <g id="Img">
          <path d={svgPaths.p17898400} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Img2 />
    </div>
  );
}

function BackgroundShadow4() {
  return (
    <div className="bg-black content-stretch drop-shadow-[0px_4px_2px_rgba(0,0,0,0.25)] flex h-[110px] items-center justify-center relative rounded-[20px] shrink-0 w-[130px]" data-name="Background+Shadow">
      <Container14 />
    </div>
  );
}

function Container13() {
  return (
    <div className="absolute content-stretch flex inset-[0_0_0_250px] items-center justify-center" data-name="Container">
      <BackgroundShadow4 />
    </div>
  );
}

function BackgroundShadow1() {
  return (
    <div className="bg-[#898787] drop-shadow-[0px_4px_2px_rgba(0,0,0,0.25)] h-[110px] relative shrink-0 w-[375px]" data-name="Background+Shadow">
      <Container9 />
      <Container11 />
      <Container13 />
    </div>
  );
}

function Container8() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pr-[0.01px] relative size-full">
          <BackgroundShadow1 />
        </div>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col items-start pb-[40px] px-[24px] relative size-full">
        <Container8 />
      </div>
    </div>
  );
}

function Margin1() {
  return (
    <div className="content-stretch flex flex-col h-[168px] items-start justify-end min-h-[152px] pt-[16px] relative shrink-0 w-full" data-name="Margin">
      <Container7 />
    </div>
  );
}

export default function HomeScreenHighFidelity({ 
  onPhotoClick, 
  onTextClick 
}: { 
  onPhotoClick?: () => void; 
  onTextClick?: () => void; 
}) {
  return (
    <div className="bg-[#fbfbf9] content-stretch flex flex-col items-center justify-start relative size-full overflow-hidden pb-[24px]" data-name="Home Screen - High Fidelity">
      <BackgroundShadow />
      <Margin onPhotoClick={onPhotoClick} onTextClick={onTextClick} />
    </div>
  );
}