import { useState } from "react";
import { motion } from "framer-motion";

const Navbar = () => {
    const [open, setOpen] = useState(false);

    return (
        <div className="relative">
            {/* Hamburger / Close Icon */}
            <div
                className="fixed top-6 right-6 z-50 cursor-pointer "
                onClick={() => setOpen(!open)}
            >
                {open ? (
                    <span className="text-3xl font-bold text-[#0F3255]">✕</span>
                ) : (
                    <span className="text-3xl font-bold text-[#0F3255]">☰</span>
                )}
            </div>

            {/* Desktop Navbar */}
            <motion.div
                initial={{ x: "150%" }}
                animate={{ x: open ? "0%" : "150%" }}
                transition={{ duration: 0.5, ease: "easeInOut" }} 
                className="hidden md:flex fixed top-4 right-6 h-16 bg-transparent items-center justify-end gap-10 px-10   text-[#0F3255] font-halant text-lg z-20">
                <a href="#">Services</a>
                <a href="#">Their Stories</a>
                <a href="#">Our Story</a>
                <a href="#">Varnan</a>
                <button className="bg-[#F15D2B] text-white px-8 py-2 rounded-lg">
                    Let’s Talk
                </button>
            </motion.div>

            {/* Mobile Menu */}
            <motion.div
                initial={{ x: "100%" }}
                animate={{ x: open ? "0%" : "100%" }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="fixed top-0 right-0 h-screen w-2/3 bg-white shadow-lg flex flex-col items-center justify-center gap-8 text-[#0F3255] font-halant text-xl z-40 md:hidden"
            >
                <a href="#" onClick={() => setOpen(false)}>Services</a>
                <a href="#" onClick={() => setOpen(false)}>Their Stories</a>
                <a href="#" onClick={() => setOpen(false)}>Our Story</a>
                <a href="#" onClick={() => setOpen(false)}>Varnan</a>
                <button
                    onClick={() => setOpen(false)}
                    className="bg-[#F15D2B] text-white px-10 py-3 rounded-lg text-lg"
                >
                    Let’s Talk
                </button>
            </motion.div>
        </div>
    );
};

export default Navbar;

