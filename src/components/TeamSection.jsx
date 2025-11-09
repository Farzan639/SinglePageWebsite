import group9 from "../assets/aboutTeam/Group.png";
import svg1 from "../assets/aboutTeam/1.svg";
import svg2 from "../assets/aboutTeam/2.svg";
import svg3 from "../assets/aboutTeam/3.svg";
import svg4 from "../assets/aboutTeam/4.svg";



const TeamSection = () => {
    return (
        <section className="relative h-full w-full bg-[#FDD0C1] bg-texture bg-cover overflow-hidden flex items-center justify-center py-20 px-4 md:py-32">
            {/* ========== DESKTOP LAYOUT ========== */}
            <div className="hidden lg:block relative min-h-[1005px] w-full max-w-[1800px] mx-auto">
                {/* Group9 Image */}
                <img
                    src={group9}
                    alt="Group 9"
                    className="absolute w-[34vw] max-w-[620px] h-auto top-[-1%] left-[10%] object-contain"
                />

                {/* SVG 1 */}
                <img
                    src={svg1}
                    alt="Decoration 1"
                    className="absolute w-[24vw] max-w-[442px] h-auto top-[55%] left-[3%] opacity-100"
                />

                {/* Branding Experts Text */}
                <h2 className="absolute font-island text-[#103255] text-[2.2vw] top-[68%] left-[30%] whitespace-nowrap">
                    Branding Experts
                </h2>

                {/* SVG 2 */}
                <img
                    src={svg2}
                    alt="Decoration 2"
                    className="absolute w-[11vw] max-w-[198px] h-auto top-[47%] left-[38%] border-2 border-[#103255] opacity-100"
                />

                {/* Film Makers Text */}
                <h2 className="absolute font-island text-[#103255] text-[2.2vw] top-[15%] left-[56%] whitespace-nowrap">
                    Film Makers
                </h2>

                {/* SVG 3 */}
                <img
                    src={svg3}
                    alt="Decoration 3"
                    className="absolute w-[8vw] max-w-[151px] h-auto top-[21%] left-[61%] border-2 border-[#103255] opacity-100"
                />

                {/* SVG 4 */}
                <img
                    src={svg4}
                    alt="Decoration 4"
                    className="absolute w-[35vw] max-w-[648px] h-auto top-[32%] left-[54%]"
                />

                {/* Art Curators */}
                <h2 className="absolute font-island text-[#103255] text-[2.2vw] top-[25%] left-[82%] whitespace-nowrap">
                    Art Curators
                </h2>

                {/* Subtitle */}
                <p className="absolute font-halant text-[#252729] text-[2vw] text-center w-[45vw] top-[76%] left-[50%] -translate-x-1/2 leading-snug">
                    Take a closer look at the stories V bring to life.
                </p>

                {/* CTA Button */}
                <button className="absolute top-[85%] left-[50%] -translate-x-1/2 px-8 py-3 rounded-[24px] bg-[#F15D2B] text-white font-halant text-[1.1vw] shadow-[0px_4px_12px_0px_rgba(0,0,0,0.2)] hover:bg-[#d94f20] transition-all">
                    View Portfolio
                </button>
            </div>

            {/* ========== MOBILE + TABLET LAYOUT ========== */}
            <div className="lg:hidden flex flex-col items-center text-center space-y-6 max-w-[95%] mx-auto">
                {/* Main Image */}
                <img
                    src={group9}
                    alt="Group 9"
                    className="w-[80%] max-w-[420px] object-contain"
                />

                {/* Roles */}
                <div className="space-y-2">
                    <h2 className="font-island text-[#103255] text-[36px] sm:text-[40px]">
                        Film Makers
                    </h2>
                    <h2 className="font-island text-[#103255] text-[36px] sm:text-[40px]">
                        Branding Experts
                    </h2>
                    <h2 className="font-island text-[#103255] text-[36px] sm:text-[40px]">
                        Art Curators
                    </h2>
                </div>

                {/* Subtitle */}
                <p className="font-halant text-[#252729] text-[20px] sm:text-[24px] leading-snug max-w-[90%] mx-auto">
                    Take a closer look at the stories V bring to life.
                </p>

                {/* Button */}
                <button className="mt-4 px-6 py-3 rounded-[24px] bg-[#F15D2B] text-white font-halant text-lg shadow-[0px_4px_12px_0px_rgba(0,0,0,0.2)] hover:bg-[#d94f20] transition-all duration-300">
                    View Portfolio
                </button>
            </div>
        </section>
    );
};

export default TeamSection;