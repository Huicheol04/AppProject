import svgPaths from "./svg-efltuwt7su";
import imgImage2 from "./f5558d35a88ca882402eb144f1ffe9150a6b55fb.png";
import imgImage5 from "./1221952bb076faa55964cb21e3a51c8f16eaf295.png";

export default function IPhone() {
  return (
    <div className="bg-white relative size-full" data-name="iPhone 17 - 사진 모드">
      <div className="absolute h-[874px] left-[-93px] top-0 w-[540.513px]" data-name="image 2">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage2} />
      </div>
      <div className="absolute h-[344px] left-[72px] top-[265px] w-[258px]" data-name="Union">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 258 344">
          <path d={svgPaths.p1367b400} fill="var(--fill-0, black)" id="Union" />
        </svg>
      </div>
      <div className="absolute h-[88px] left-[11px] top-[25px] w-[380px]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 380 88">
          <path d={svgPaths.p60db500} id="Rectangle 9" stroke="var(--stroke-0, #585757)" strokeWidth="5" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Lemon:Regular','Noto_Sans_KR:Regular',sans-serif] justify-center leading-[0] left-[200.5px] text-[40px] text-black text-center top-[69px] whitespace-nowrap" style={{ fontVariationSettings: '"wght" 400' }}>
        <p className="leading-[normal]">사진을 찍어주세요</p>
      </div>
      <div className="absolute left-[149px] size-[83px] top-[690px]" data-name="image 5">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage5} />
      </div>
      <div className="absolute left-[130px] size-[120px] top-[671px]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 120 120">
          <circle cx="60" cy="60" id="Ellipse 11" r="57.5" stroke="var(--stroke-0, black)" strokeWidth="5" />
        </svg>
      </div>
    </div>
  );
}