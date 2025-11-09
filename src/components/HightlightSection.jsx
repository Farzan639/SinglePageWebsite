import LeftDecor from "../assets/highlightSection/Cam.svg"; // (first element)
import RightDecor from "../assets/highlightSection/Footer.png"; // (5th element)
import MainVideo from "../assets/highlightSection/Group.png"; // (4th element)
import LeftArrowImg from "../assets/highlightSection/10.png"; // (6th element inner svg)
import RightArrowImg from "../assets/highlightSection/9.png"; // (7th element inner svg)


export default function HighlightReelSection() {
    return (
        <div className="relative w-full min-h-screen bg-[#FDD0C1] bg-texture bg-cover overflow-hidden">
            {/* ===== Container ===== */}
            <div className="relative w-full h-screen max-w-[2800px] mx-auto mt-20">

                {/* === 1️⃣ Left Decorative Image === */}
                <img
                    src={LeftDecor}
                    alt="Left Decorative"
                    className="absolute hidden lg:block w-[200px] h-[510px] top-[80px] left-[120px] object-contain"
                />

                {/* === Centered Content === */}
                <div className="absolute inset-0 flex flex-col items-center justify-center px-4 lg:px-0">
                    {/* === 2️⃣ Title === */}
                    <h1
                        className="text-[32px] sm:text-[40px] md:text-[48px] lg:text-[56px] text-center mb-4 text-[#252729]"
                        style={{
                            fontFamily: "Halant, serif",
                            fontWeight: 400,
                            lineHeight: "100%",
                        }}
                    >
                        The Highlight Reel
                    </h1>

                    {/* === 3️⃣ Subtitle === */}
                    <p
                        className="text-[18px] sm:text-[20px] md:text-[22px] lg:text-[24px] text-center text-[#252729] mb-12 max-w-[364px]"
                        style={{
                            fontFamily: "Instrument Sans, sans-serif",
                            fontWeight: 400,
                            lineHeight: "100%",
                        }}
                    >
                        Watch the magic we’ve captured.
                    </p>

                    {/* === 5️⃣ Main Video Area with Image === */}
                    <div className="relative w-1/2  px-4 lg:px-0 ml-25 ">
                        {/* Left Navigation Button */}
                        <button
                            className="absolute left-10 lg:-left-0 ml-5 top-1/2 -translate-y-1/2 z-10 w-10 lg:w-20 h-64 lg:h-80 bg-[#0F3255]/80 hover:bg-[#0F3255] rounded-md shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-105"

                            aria-label="Previous"
                        >
                            <img
                                src={LeftArrowImg}
                                alt="Left Arrow"
                                className="w-[40px] lg:w-[60px] h-auto object-contain"
                            />
                        </button>

                        {/* Main Video/Image Display */}
                        <div className="relative w-full aspect-video bg-white rounded-xl shadow-2xl overflow-hidden">
                            <img
                                src={MainVideo}
                                alt="Highlight Video"
                                className="absolute inset-0 w-full h-full object-cover"
                            />
                            {/* Play Button Overlay */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <button className="w-20 h-20 rounded-full bg-[#F15D2B] text-white flex items-center justify-center hover:scale-110 transition-all duration-300 shadow-lg">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="white"
                                        viewBox="0 0 24 24"
                                        width="40"
                                        height="40"
                                    >
                                        <path d="M8 5v14l11-7z" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        {/* Right Navigation Button */}
                        <button
                            className="absolute right-0 lg:-right-24 top-1/2 -translate-y-1/2 z-10 w-16 lg:w-20 h-64 lg:h-80 bg-[#0F3255]/80 hover:bg-[#0F3255] rounded-md shadow-lg flex items-center justify-center transition-all duration-300  mr-30 hover:scale-105"
                            aria-label="Next"
                        >
                            <img
                                src={RightArrowImg}
                                alt="Right Arrow"
                                className="w-[40px] lg:w-[60px] h-auto object-contain"
                            />
                        </button>
                    </div>
                </div>

                {/* === 4️⃣ Right Decorative Circle === */}
                <img
                    src={RightDecor}
                    alt="Right Decorative"
                    className="absolute hidden xl:block w-[1080px] h-[1080px] top-[540px] right-[120px] object-contain opacity-20"
                />
            </div>

            {/* === Mobile Pagination Dots === */}
            <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-2 px-4 lg:hidden">
                <div className="w-2 h-2 rounded-full bg-[#F15D2B]"></div>
                <div className="w-2 h-2 rounded-full bg-[#FDD0C1]/70"></div>
                <div className="w-2 h-2 rounded-full bg-[#FDD0C1]/70"></div>
            </div>

            {/* === Responsive Adjustments === */}
            <style>
                {`
          @media (max-width: 1536px) {
            .absolute-layout { transform: scale(0.95); transform-origin: top center; }
          }

          @media (max-width: 1280px) {
            .absolute-layout { transform: scale(0.85); transform-origin: top center; }
          }

          @media (max-width: 1024px) {
            .absolute { position: static !important; transform: none !important; }
            h1 { font-size: 32px !important; margin-top: 1rem; }
            p { font-size: 20px !important; margin-bottom: 1.5rem; }
            img { width: 80% !important; margin: 0 auto !important; }
            button { width: 60px !important; height: 60px !important; }
            button img { width: 25px !important; height: auto !important; }
          }

          @media (max-width: 640px) {
            h1 { font-size: 24px !important; }
            p { font-size: 18px !important; }
          }
        `}
            </style>
        </div>
    );
}
