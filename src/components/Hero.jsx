import mandala from "../assets/Mandala.png";
import logo from "../assets/VFilms.png";

const Hero = () => {
    return (
        // Section setup: min-height, padding, background, and centered flex column (default)
        <section className="relative min-h-screen flex flex-col md:flex-row items-center justify-center bg-[#FDD0C1] bg-texture bg-cover px-6 py-20 md:py-0">

            {/* Left: Logo & Mandala Container (50% width on desktop) */}
            <div className="flex flex-col items-center justify-center md:w-1/2 relative min-h-[400px]">

                {/* Mandala - Background element (centered, larger on desktop) */}
                <img
                    src={mandala}
                    alt="mandala"
                    // Responsive sizing and opacity
                    className="w-[300px] md:w-[500px] lg:w-[565px] opacity-100 absolute"
                />

                {/* Logo - Foreground element (centered, larger on desktop) */}
                <img
                    src={logo}
                    alt="V Films logo"
                    // Responsive sizing (matched to your specific aspect ratio)
                    className="relative w-[180px] md:w-[300px] lg:w-[388px] h-auto"
                />
            </div>

            {/* Right: Text Container (50% width on desktop) */}
            <div className="md:w-1/2 text-center md:text-left space-y-6 mt-10 md:mt-0 md:ml-12 lg:ml-20">

                {/* Main Heading (Responsive text size) */}
                <h1 className="font-island text-[#0F3255] text-5xl sm:text-6xl lg:text-[100px] leading-none max-w-[825px] mx-auto md:mx-0">
                    Varnan is where stories find<br />their voice and form
                </h1>

                {/* Secondary Heading */}
                <h2 className="font-halant text-[#F15D2B] text-[30px] sm:text-[40px] leading-none">
                    Films . Brands . Art
                </h2>

                {/* Paragraph Text (Max width applied to mimic fixed width constraints responsively) */}
                <p className="font-instrument text-[#252729] text-[18px] max-w-xl md:max-w-[487px] mx-auto md:mx-0">
                    Since 2009, V’ve been telling stories – stories of people, their journeys,
                    and the places that shape them. Some begin in polished boardrooms, others
                    in humble village squares. But every story starts the same way – by listening
                    with intention. V believes it takes trust, patience, and an eye for the unseen
                    to capture what truly matters. V doesn’t just tell stories – V honors them.
                </p>
            </div>
        </section>
    );
};

export default Hero;
