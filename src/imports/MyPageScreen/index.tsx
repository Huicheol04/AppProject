import svgPaths from "./svg-6duka9eqpq";
import imgContainer from "./3cf2753ae5f47b5bf97c55da4ef06c0305f0a283.png";
import imgContainer1 from "./1221952bb076faa55964cb21e3a51c8f16eaf295.png";

function Img() {
  return (
    <div className="h-[24px] relative shrink-0 w-[15px]" data-name="Img">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 24">
        <g id="Img">
          <path d={svgPaths.p3ec16a00} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Img />
    </div>
  );
}

function Button() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[44px]" data-name="Button">
      <Container />
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-center min-w-px relative" data-name="Heading 1">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold','Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[24px] text-black text-center w-[120.188px]">
        <p className="leading-[32px]">마이페이지</p>
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="relative shrink-0 w-full" data-name="Header">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[24px] pr-[68px] py-[32px] relative size-full">
          <Button />
          <Heading />
        </div>
      </div>
    </div>
  );
}

function Img1() {
  return (
    <div className="h-[48px] relative shrink-0 w-[42px]" data-name="Img">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 42 48">
        <g id="Img">
          <path d={svgPaths.p33ba3a00} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Img1 />
    </div>
  );
}

function Background1() {
  return (
    <div className="bg-[#898787] content-stretch flex items-center justify-center overflow-clip relative rounded-[9999px] shrink-0 size-[128px]" data-name="Background">
      <Container1 />
    </div>
  );
}

function Margin1() {
  return (
    <div className="content-stretch flex flex-col h-[152px] items-start pb-[24px] relative shrink-0 w-[128px]" data-name="Margin">
      <Background1 />
    </div>
  );
}

function Heading2Margin() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[4px] relative shrink-0" data-name="Heading 2:margin">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold','Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[30px] text-black w-[158.464px]">
        <p className="leading-[36px]">사용자 이름</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#898787] text-[18px] tracking-[-0.3867px] whitespace-nowrap">
        <p className="leading-[28px]">user@example.com</p>
      </div>
    </div>
  );
}

function Background() {
  return (
    <div className="bg-[#d9d9d9] relative rounded-[20px] shrink-0 w-full" data-name="Background">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center p-[32px] relative size-full">
          <Margin1 />
          <Heading2Margin />
          <Container2 />
        </div>
      </div>
    </div>
  );
}

function Margin() {
  return (
    <div className="relative shrink-0 w-full" data-name="Margin">
      <div className="content-stretch flex flex-col items-start pt-[16px] px-[32px] relative size-full">
        <Background />
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Container">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgContainer} />
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[48px]" data-name="Container">
      <Container6 />
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium','Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[24px] text-black w-[109.511px]">
        <p className="leading-[32px]">내가 쓴 글</p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-name="Container">
      <Container5 />
      <Container7 />
    </div>
  );
}

function Img2() {
  return (
    <div className="h-[16px] relative shrink-0 w-[10px]" data-name="Img">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 16">
        <g id="Img">
          <path d={svgPaths.p2a458f00} fill="var(--fill-0, #898787)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Img2 />
    </div>
  );
}

function Background2() {
  return (
    <div className="bg-[#d9d9d9] relative rounded-[20px] shrink-0 w-full" data-name="Background">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between p-[24px] relative size-full">
          <Container4 />
          <Container8 />
        </div>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Container">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgContainer1} />
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[48px]" data-name="Container">
      <Container11 />
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium','Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[24px] text-black w-[126.868px]">
        <p className="leading-[32px]">저장한 사진</p>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-name="Container">
      <Container10 />
      <Container12 />
    </div>
  );
}

function Img3() {
  return (
    <div className="h-[16px] relative shrink-0 w-[10px]" data-name="Img">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 16">
        <g id="Img">
          <path d={svgPaths.p2a458f00} fill="var(--fill-0, #898787)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Img3 />
    </div>
  );
}

function Background3() {
  return (
    <div className="bg-[#d9d9d9] relative rounded-[20px] shrink-0 w-full" data-name="Background">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between p-[24px] relative size-full">
          <Container9 />
          <Container13 />
        </div>
      </div>
    </div>
  );
}

function Img4() {
  return (
    <div className="relative shrink-0 size-[30px]" data-name="Img">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
        <g id="Img">
          <path d={svgPaths.p338faa00} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Img4 />
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[48px]" data-name="Container">
      <Container16 />
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium','Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[24px] text-black w-[48.15px]">
        <p className="leading-[32px]">설정</p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-name="Container">
      <Container15 />
      <Container17 />
    </div>
  );
}

function Img5() {
  return (
    <div className="h-[16px] relative shrink-0 w-[10px]" data-name="Img">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 16">
        <g id="Img">
          <path d={svgPaths.p2a458f00} fill="var(--fill-0, #898787)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Img5 />
    </div>
  );
}

function Background4() {
  return (
    <div className="bg-[#d9d9d9] relative rounded-[20px] shrink-0 w-full" data-name="Background">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between p-[24px] relative size-full">
          <Container14 />
          <Container18 />
        </div>
      </div>
    </div>
  );
}

function Img6() {
  return (
    <div className="relative shrink-0 size-[30px]" data-name="Img">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
        <g id="Img">
          <path d={svgPaths.p388e9000} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container21() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Img6 />
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[48px]" data-name="Container">
      <Container21 />
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium','Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[24px] text-black w-[72.113px]">
        <p className="leading-[32px]">도움말</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-name="Container">
      <Container20 />
      <Container22 />
    </div>
  );
}

function Img7() {
  return (
    <div className="h-[16px] relative shrink-0 w-[10px]" data-name="Img">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 16">
        <g id="Img">
          <path d={svgPaths.p2a458f00} fill="var(--fill-0, #898787)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Img7 />
    </div>
  );
}

function Background5() {
  return (
    <div className="bg-[#d9d9d9] relative rounded-[20px] shrink-0 w-full" data-name="Background">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between p-[24px] relative size-full">
          <Container19 />
          <Container23 />
        </div>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[24px] items-start px-[32px] relative size-full">
        <Background2 />
        <Background3 />
        <Background4 />
        <Background5 />
      </div>
    </div>
  );
}

function Margin2() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[40px] relative shrink-0 w-full" data-name="Margin">
      <Container3 />
    </div>
  );
}

function Img8() {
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

function Container26() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Img8 />
    </div>
  );
}

function BackgroundShadow1() {
  return (
    <div className="bg-[#898787] content-stretch drop-shadow-[0px_4px_2px_rgba(0,0,0,0.25)] flex h-[110px] items-center justify-center relative rounded-[20px] shrink-0 w-[130px]" data-name="Background+Shadow">
      <Container26 />
    </div>
  );
}

function Container25() {
  return (
    <div className="absolute content-stretch flex inset-[0_250px_0_0] items-center justify-center" data-name="Container">
      <BackgroundShadow1 />
    </div>
  );
}

function Img9() {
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

function Container28() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Img9 />
    </div>
  );
}

function BackgroundShadow2() {
  return (
    <div className="bg-[#898787] content-stretch drop-shadow-[0px_4px_2px_rgba(0,0,0,0.25)] flex h-[110px] items-center justify-center relative rounded-[20px] shrink-0 w-[130px]" data-name="Background+Shadow">
      <Container28 />
    </div>
  );
}

function Container27() {
  return (
    <div className="absolute content-stretch flex inset-[0_125px] items-center justify-center" data-name="Container">
      <BackgroundShadow2 />
    </div>
  );
}

function Img10() {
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

function Container30() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Img10 />
    </div>
  );
}

function BackgroundShadow3() {
  return (
    <div className="bg-black content-stretch drop-shadow-[0px_4px_2px_rgba(0,0,0,0.25)] flex h-[110px] items-center justify-center relative rounded-[20px] shrink-0 w-[130px]" data-name="Background+Shadow">
      <Container30 />
    </div>
  );
}

function Container29() {
  return (
    <div className="absolute content-stretch flex inset-[0_0_0_250px] items-center justify-center" data-name="Container">
      <BackgroundShadow3 />
    </div>
  );
}

function BackgroundShadow() {
  return (
    <div className="bg-[#898787] drop-shadow-[0px_4px_2px_rgba(0,0,0,0.25)] h-[110px] relative shrink-0 w-full" data-name="Background+Shadow">
      <Container25 />
      <Container27 />
      <Container29 />
    </div>
  );
}

function Container24() {
  return (
    <div className="absolute bottom-0 content-stretch flex flex-col items-start left-0 pb-[16px] right-0" data-name="Container">
      <div className="absolute bg-[#d9d9d9] bottom-0 h-[125px] left-0 rounded-tl-[10px] rounded-tr-[10px] w-[375px]" data-name="Background" />
      <BackgroundShadow />
    </div>
  );
}

export default function MyPageScreen() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start pb-[32px] relative w-full min-h-full" data-name="My Page Screen">
      <Header />
      <Margin />
      <Margin2 />
    </div>
  );
}