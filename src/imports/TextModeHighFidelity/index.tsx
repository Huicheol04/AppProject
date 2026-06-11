import svgPaths from "./svg-sub3zfa5zt";
import imgContainer from "./1221952bb076faa55964cb21e3a51c8f16eaf295.png";
import imgContainer1 from "./3cf2753ae5f47b5bf97c55da4ef06c0305f0a283.png";

function Img() {
  return (
    <div className="h-[20px] relative shrink-0 w-[12.5px]" data-name="Img">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.5 20">
        <g id="Img">
          <path d={svgPaths.p169de300} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Img />
    </div>
  );
}

function BackgroundBorderShadow() {
  return (
    <div className="bg-[#f6f6f3] content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex items-center justify-center relative rounded-[9999px] shrink-0 size-[48px]" data-name="Background+Border+Shadow">
      <div aria-hidden className="absolute border border-[rgba(0,0,0,0.05)] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <Container2 />
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold','Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[20px] text-black w-[85.56px]">
        <p className="leading-[28px]">뒤로 가기</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="Container">
      <BackgroundBorderShadow />
      <Container3 />
    </div>
  );
}

function Group() {
  return (
    <div className="absolute inset-[35.32%_0_37.31%_0]" data-name="Group">
      <div className="absolute inset-[0_-1%_-7.27%_-1%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32.6368 9.39303">
          <g filter="url(#filter0_d_1_403)" id="Group">
            <path d={svgPaths.p24413c00} fill="var(--fill-0, #898787)" id="Vector" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="9.39303" id="filter0_d_1_403" width="32.6368" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dy="0.318408" />
              <feGaussianBlur stdDeviation="0.159204" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_403" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_403" mode="normal" result="shape" />
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Svg() {
  return (
    <div className="overflow-clip relative shrink-0 size-[32px]" data-name="SVG">
      <Group />
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[48px]" data-name="Container">
      <Svg />
    </div>
  );
}

function Container() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between p-[24px] relative size-full">
          <Container1 />
          <Container4 />
        </div>
      </div>
    </div>
  );
}

function OverlayBorder() {
  return (
    <div className="bg-[rgba(217,217,217,0.3)] content-stretch flex h-[64px] items-center p-[16px] relative rounded-bl-[16px] rounded-br-[16px] rounded-tr-[16px] shrink-0 w-[218px]" data-name="Overlay+Border">
      <div aria-hidden className="absolute border border-[rgba(0,0,0,0.05)] border-solid inset-0 pointer-events-none rounded-bl-[16px] rounded-br-[16px] rounded-tr-[16px]" />
      <div className="bg-[#d9d9d9] h-[12px] relative rounded-[9999px] shrink-0 w-[138px]" data-name="Background" />
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <OverlayBorder />
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Container">
      <div className="bg-[rgba(0,0,0,0.1)] h-[12px] relative rounded-[9999px] shrink-0 w-full" data-name="Overlay" />
      <div className="bg-[rgba(0,0,0,0.1)] h-[12px] relative rounded-[9999px] shrink-0 w-[206.94px]" data-name="Overlay" />
      <div className="bg-[rgba(0,0,0,0.1)] h-[12px] relative rounded-[9999px] shrink-0 w-[137.95px]" data-name="Overlay" />
    </div>
  );
}

function Container10() {
  return (
    <div className="opacity-40 relative shrink-0 size-[40px]" data-name="Container">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgContainer} />
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex items-start justify-end relative shrink-0 w-full" data-name="Container">
      <Container10 />
    </div>
  );
}

function BackgroundShadow() {
  return (
    <div className="bg-[#bce3f7] content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col h-[176px] items-start justify-between p-[24px] relative rounded-bl-[32px] rounded-tl-[32px] rounded-tr-[32px] shrink-0 w-[277.94px]" data-name="Background+Shadow">
      <Container8 />
      <Container9 />
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Container">
      <BackgroundShadow />
    </div>
  );
}

function OverlayBorder1() {
  return (
    <div className="bg-[rgba(217,217,217,0.3)] content-stretch flex h-[64px] items-center p-[16px] relative rounded-bl-[16px] rounded-br-[16px] rounded-tr-[16px] shrink-0 w-[218px]" data-name="Overlay+Border">
      <div aria-hidden className="absolute border border-[rgba(0,0,0,0.05)] border-solid inset-0 pointer-events-none rounded-bl-[16px] rounded-br-[16px] rounded-tr-[16px]" />
      <div className="bg-[#d9d9d9] h-[12px] relative rounded-[9999px] shrink-0 w-[92px]" data-name="Background" />
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <OverlayBorder1 />
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium','Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#91918c] text-[20px] w-full">
        <p className="leading-[28px]">글을 입력하세요</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="opacity-50 relative shrink-0 size-[48px]" data-name="Container">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgContainer1} />
    </div>
  );
}

function Container14() {
  return (
    <div className="absolute bottom-[24px] content-stretch flex flex-col items-start right-[24px]" data-name="Container">
      <Container15 />
    </div>
  );
}

function BackgroundShadow1() {
  return (
    <div className="bg-[#bce3f7] content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col h-[224px] items-start p-[24px] relative rounded-bl-[32px] rounded-tl-[32px] rounded-tr-[32px] shrink-0 w-[277.94px]" data-name="Background+Shadow">
      <Container13 />
      <Container14 />
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Container">
      <BackgroundShadow1 />
    </div>
  );
}

function Container5() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[24px] items-start px-[24px] relative size-full">
        <Container6 />
        <Container7 />
        <Container11 />
        <Container12 />
      </div>
    </div>
  );
}

function Img1() {
  return (
    <div className="h-[16px] relative shrink-0 w-[18px]" data-name="Img">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 16">
        <g id="Img">
          <path d={svgPaths.p333b5300} fill="var(--fill-0, #91918C)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Img1 />
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium','Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#91918c] text-[16px] w-[120.89px]">
        <p className="leading-[24px]">질문을 해주세요.</p>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Container">
      <Container18 />
      <Container19 />
    </div>
  );
}

function Img2() {
  return (
    <div className="h-[20px] relative shrink-0 w-[15px]" data-name="Img">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 20">
        <g id="Img">
          <path d={svgPaths.p37303d00} fill="var(--fill-0, #91918C)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container21() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Img2 />
    </div>
  );
}

function Svg1() {
  return (
    <div className="absolute h-[24px] left-0 top-[-2px] w-[40px]" data-name="SVG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="SVG" opacity="0">
          <path d={svgPaths.p3d74d480} fill="var(--fill-0, #D9D9D9)" id="Vector" stroke="var(--stroke-0, #898787)" strokeWidth="0.315789" />
        </g>
      </svg>
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <Container21 />
      <Svg1 />
    </div>
  );
}

function BackgroundBorder() {
  return (
    <div className="bg-[#f6f6f3] h-[64px] relative rounded-[16px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[rgba(0,0,0,0.05)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between px-[24px] relative size-full">
          <Container17 />
          <Container20 />
        </div>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold','Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[20px] text-center text-white w-[40px]">
        <p className="leading-[28px]">완료</p>
      </div>
    </div>
  );
}

function Img3() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Img">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.0003 16.0033">
        <g id="Img">
          <path d={svgPaths.p39273500} fill="var(--fill-0, white)" fillOpacity="0.8" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Img3 />
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#e60023] content-stretch flex gap-[12px] h-[64px] items-center justify-center relative rounded-[16px] shrink-0 w-full" data-name="Button">
      <div className="absolute bg-[rgba(255,255,255,0)] h-[64px] left-0 right-0 rounded-[16px] shadow-[0px_10px_15px_-3px_rgba(230,0,35,0.2),0px_4px_6px_-4px_rgba(230,0,35,0.2)] top-0" data-name="Button:shadow" />
      <Container22 />
      <Container23 />
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Container">
      <BackgroundBorder />
      <Button />
    </div>
  );
}

function BackgroundHorizontalBorderShadow() {
  return (
    <div className="bg-white drop-shadow-[0px_-10px_15px_rgba(0,0,0,0.03)] relative rounded-tl-[40px] rounded-tr-[40px] shrink-0 w-full" data-name="Background+HorizontalBorder+Shadow">
      <div aria-hidden className="absolute border-[rgba(0,0,0,0.05)] border-solid border-t inset-0 pointer-events-none rounded-tl-[40px] rounded-tr-[40px]" />
      <div className="content-stretch flex flex-col items-start p-[24px] relative size-full">
        <Container16 />
      </div>
    </div>
  );
}

export default function TextModeHighFidelity() {
  return (
    <div className="bg-[#fbfbf9] content-stretch flex flex-col items-start relative size-full" data-name="Text Mode - High Fidelity">
      <Container />
      <Container5 />
      <BackgroundHorizontalBorderShadow />
    </div>
  );
}