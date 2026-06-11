import { useState } from "react";
import { Camera, MessageSquare, User, Home } from "lucide-react";

import HomeScreenHighFidelity from "../imports/HomeScreenHighFidelity/index";
import PhotoModeHighFidelity from "../imports/PhotoModeHighFidelity/index";
import TextModeHighFidelity from "../imports/TextModeHighFidelity/index";
import ResultScreenGuidance from "../imports/ResultScreenGuidance/index";
import MyPageScreen from "../imports/MyPageScreen/index";
// @ts-ignore
import IPhone17PhotoMode from "../imports/IPhone17사진모드/index";
// @ts-ignore
import IPhone17TextMode from "../imports/IPhone17글모드/index";

type Screen = "home" | "photo-intro" | "photo" | "text-intro" | "text" | "result" | "mypage";

type NavTab = "photo" | "text" | "mypage" | "home";

function getNavTab(screen: Screen): NavTab {
  if (screen === "photo" || screen === "photo-intro") return "photo";
  if (screen === "text" || screen === "text-intro") return "text";
  if (screen === "mypage") return "mypage";
  return "home";
}

export default function App() {
  {/* MARKER-MAKE-KIT-INVOKED */}
  const [screen, setScreen] = useState<Screen>("home");

  const activeTab = getNavTab(screen);

  function navigate(s: Screen) {
    setScreen(s);
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-200">
      <div
        className="relative flex flex-col bg-white overflow-hidden shadow-2xl"
        style={{ width: 390, height: "100dvh", maxHeight: 874 }}
      >
        {/* ── Content area ── */}
        <div className="flex-1 relative overflow-hidden">
          {/* Home screen */}
          {screen === "home" && (
            <div className="absolute inset-0">
              <HomeScreenHighFidelity 
                onPhotoClick={() => navigate("photo")} 
                onTextClick={() => navigate("text")} 
              />
            </div>
          )}

          {/* iPhone wireframe photo intro */}
          {screen === "photo-intro" && (
            <div className="absolute inset-0">
              <IPhone17PhotoMode />
              {/* Capture circle → go to real photo mode */}
              <button
                className="absolute rounded-full cursor-pointer"
                style={{ left: "33%", bottom: "12%", width: 120, height: 120 }}
                onClick={() => navigate("photo")}
                aria-label="사진 찍기"
              />
            </div>
          )}

          {/* High-fidelity photo mode */}
          {screen === "photo" && (
            <div className="absolute inset-0">
              <PhotoModeHighFidelity onCapture={() => navigate("result")} />
            </div>
          )}

          {/* iPhone wireframe text intro */}
          {screen === "text-intro" && (
            <div className="absolute inset-0">
              <IPhone17TextMode />
              {/* 뒤로 가기 button */}
              <button
                className="absolute left-0 right-0 cursor-pointer"
                style={{ top: 28, height: 64 }}
                onClick={() => navigate("home")}
                aria-label="뒤로 가기"
              />
              {/* Input area → go to text mode */}
              <button
                className="absolute left-0 right-0 cursor-pointer"
                style={{ bottom: 0, height: 80 }}
                onClick={() => navigate("text")}
                aria-label="글 모드 시작"
              />
            </div>
          )}

          {/* High-fidelity text mode */}
          {screen === "text" && (
            <div className="absolute inset-0">
              <TextModeHighFidelity />
              {/* 뒤로 가기 */}
              <button
                className="absolute left-0 right-0 cursor-pointer"
                style={{ top: 0, height: 88 }}
                onClick={() => navigate("home")}
                aria-label="뒤로 가기"
              />
              {/* 완료 button (red button at bottom) */}
              <button
                className="absolute left-6 right-6 rounded-[16px] cursor-pointer"
                style={{ bottom: 24, height: 64 }}
                onClick={() => navigate("result")}
                aria-label="완료"
              />
            </div>
          )}

          {/* Result / guidance screen */}
          {screen === "result" && (
            <div className="absolute inset-0">
              <ResultScreenGuidance onHome={() => navigate("home")} />
            </div>
          )}

          {/* My page screen */}
          {screen === "mypage" && (
            <div className="absolute inset-0 overflow-y-auto">
              <MyPageScreen />
            </div>
          )}
        </div>

        {/* ── Fixed Bottom Navigation ── */}
        <nav
          className="shrink-0 bg-[#898787] shadow-[0px_-2px_8px_rgba(0,0,0,0.15)]"
          style={{ height: 80 }}
        >
          <div className="flex items-center justify-around h-full px-4">
            {/* 홈 */}
            <button
              onClick={() => navigate("home")}
              className="flex flex-col items-center justify-center gap-1 rounded-[16px] transition-all"
              style={{
                width: 80,
                height: 60,
                background: activeTab === "home" ? "#000" : "#898787",
              }}
              aria-label="홈"
            >
              <Home size={24} color="white" />
              <span style={{ fontSize: 11, color: "white", fontFamily: "Inter, sans-serif", fontWeight: 600 }}>홈</span>
            </button>

            {/* 사진 */}
            <button
              onClick={() => navigate("photo")}
              className="flex flex-col items-center justify-center gap-1 rounded-[16px] transition-all"
              style={{
                width: 80,
                height: 60,
                background: activeTab === "photo" ? "#000" : "#898787",
              }}
              aria-label="사진"
            >
              <Camera size={24} color="white" />
              <span style={{ fontSize: 11, color: "white", fontFamily: "Inter, sans-serif", fontWeight: 600 }}>사진</span>
            </button>

            {/* 글 */}
            <button
              onClick={() => navigate("text")}
              className="flex flex-col items-center justify-center gap-1 rounded-[16px] transition-all"
              style={{
                width: 80,
                height: 60,
                background: activeTab === "text" ? "#000" : "#898787",
              }}
              aria-label="글"
            >
              <MessageSquare size={24} color="white" />
              <span style={{ fontSize: 11, color: "white", fontFamily: "Inter, sans-serif", fontWeight: 600 }}>글</span>
            </button>

            {/* MY */}
            <button
              onClick={() => navigate("mypage")}
              className="flex flex-col items-center justify-center gap-1 rounded-[16px] transition-all"
              style={{
                width: 80,
                height: 60,
                background: activeTab === "mypage" ? "#000" : "#898787",
              }}
              aria-label="마이페이지"
            >
              <User size={24} color="white" />
              <span style={{ fontSize: 11, color: "white", fontFamily: "Inter, sans-serif", fontWeight: 600 }}>MY</span>
            </button>
          </div>
        </nav>
      </div>
    </div>
  );
}
