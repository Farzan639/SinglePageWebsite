import montageMain from "../assets/Montage/Group.png";
import montageSide from "../assets/Montage/OBJECTS.png";
import statBox from "../assets/Montage/card.png";

const MontageSection = () => {
    return (
        <section className="relative w-full bg-[#FDD0C1] bg-texture bg-cover  py-20 md:py-32 min-h-screen flex items-center justify-center">
            {/* ---------- Left Content ---------- */}
            <div className="relative w-full max-w-[600px] md:max-w-[45%] flex flex-col items-center text-center md:items-start md:text-left z-10">
                {/* Title */}
                <h2 className="font-halant text-[#252729] text-[6vw] md:text-[2.3vw] leading-tight max-w-[90%] mx-auto md:mx-0">
                    A montage of familiar faces and names.
                </h2>

                {/* Subtitle */}
                <p className="font-instrument text-[#252729] text-[3.5vw] md:text-[1.3vw] mt-6 leading-snug max-w-[85%] mx-auto md:mx-0">
                    Some stories come from the biggest names. Others begin with bold, rising voices.
                    We’ve been fortunate to walk alongside both — listening, creating, and building
                    stories that matter.
                </p>

                {/* Stats Row */}
                <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 place-items-center md:place-items-start">
                    {/* Card 1 */}
                    <div className="relative w-[60vw] sm:w-[35vw] md:w-[13vw] aspect-[1/1] rotate-[10deg]">
                        <img
                            src={statBox}
                            alt="Projects"
                            className="absolute w-full h-full object-contain"
                        />
                        <div className="absolute inset-0 flex flex-col items-center justify-center rotate-[10deg]">
                            <h3 className="font-instrument text-[#252729] text-[10vw] md:text-[3.5vw] leading-none">
                                85+
                            </h3>
                            <p className="font-instrument text-[#252729] text-[5vw] md:text-[1.4vw]">
                                Projects
                            </p>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="relative w-[60vw] sm:w-[35vw] md:w-[13vw] aspect-[1/1] rotate-[10deg]">
                        <img
                            src={statBox}
                            alt="Happy Clients"
                            className="absolute w-full h-full object-contain"
                        />
                        <div className="absolute inset-0 flex flex-col items-center justify-center rotate-[10deg]">
                            <h3 className="font-instrument text-[#252729] text-[10vw] md:text-[3.5vw] leading-none">
                                50+
                            </h3>
                            <p className="font-instrument text-[#252729] text-[5vw] md:text-[1.4vw]">
                                Happy Clients
                            </p>
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div className="relative w-[60vw] sm:w-[35vw] md:w-[13vw] aspect-[1/1] rotate-[10deg]">
                        <img
                            src={statBox}
                            alt="Experts Team"
                            className="absolute w-full h-full object-contain"
                        />
                        <div className="absolute inset-0 flex flex-col items-center justify-center rotate-[10deg]">
                            <h3 className="font-instrument text-[#252729] text-[10vw] md:text-[3.5vw] leading-none">
                                10+
                            </h3>
                            <p className="font-instrument text-[#F15D2B] text-[5vw] md:text-[1.4vw]">
                                Experts Team
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* ---------- Right Content ---------- */}
            <div className="relative w-full md:w-[50%] flex flex-col items-center justify-center mt-20 md:mt-0">
                {/* Artistic Heading */}
                <h2 className="font-island text-[#0F3255] text-[7vw] md:text-[4vw] text-center leading-tight max-w-[90%] md:max-w-[900px] mb-10">
                    Every project is more than just a brief — it’s a new chapter waiting to be written.
                    <br />
                    <span className="block mt-2">
                        Together, we've crafted tales that inspire, connect, and endure.
                    </span>
                </h2>

                {/* Main Image */}
                <div className="relative w-[90%] sm:w-[80%] lg:w-[85%] max-w-[960px]">
                    <img
                        src={montageMain}
                        alt="Montage Main"
                        className="w-full h-auto object-contain"
                    />
                </div>

                {/* Overlay Image */}
                <div className="absolute bottom-[0%] right-[25%] w-[70%] sm:w-[55%] md:w-[45%] max-w-[600px]">
                    <img
                        src={montageSide}
                        alt="Montage Side"
                        className="w-full h-auto object-contain"
                    />
                </div>
            </div>
        </section>
    );
};

export default MontageSection;
