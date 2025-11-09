import React, { useState } from "react";
import LeftCircle from "../assets/join/1.png";   // (element 1)
import RightCircle from "../assets/join/2.png"; // (element 3)

export default function JoinTheStorySection() {
        const [formData, setFormData] = useState({
            name: "",
            email: "",
            phone: "",
            message: "",
        });

        const [loading, setLoading] = useState(false);
        const [successMsg, setSuccessMsg] = useState("");
        const [errorMsg, setErrorMsg] = useState("");

        const handleChange = (e) => {
            const { name, value } = e.target;
            setFormData({ ...formData, [name]: value });
            setErrorMsg("");
            setSuccessMsg("");
        };

        const validateEmail = (email) => {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(String(email).toLowerCase());
        };

        const handleSubmit = async (e) => {
            e.preventDefault();

            const { name, email, phone, message } = formData;

            // Frontend validation
            if (!name || !email || !phone || !message) {
                setErrorMsg("All fields are required.");
                return;
            }

            if (!validateEmail(email)) {
                setErrorMsg("Please enter a valid email address.");
                return;
            }

            setLoading(true);
            try {
                const response = await fetch("https://vernanbackend.ezlab.in/api/contact-us/", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(formData),
                });

                if (response.ok) {
                    const data = await response.json();
                    console.log("Form submitted successfully:", data);
                    setSuccessMsg("Form Submitted");
                    setFormData({
                        name: "",
                        email: "",
                        phone: "",
                        message: "",
                    });
                } else {
                    setErrorMsg("Failed to submit form. Please try again later.");
                }
            } catch (error) {
                console.error("Error submitting form:", error);
                setErrorMsg("An error occurred. Please try again later.");
            } finally {
                setLoading(false);
            }
        };
    return (
        <section className="relative w-full min-h-[1200px] bg-[#FDD0C1] bg-texture bg-cover overflow-hidden flex items-center justify-center px-30 py-16">
            {/* ===== Background Circles ===== */}
            <img
                src={LeftCircle}
                alt="Left Decorative"
                className="absolute w-[1080px] h-[1080px] top-[540px] left-[-542px] opacity-80 object- hidden"
            />
            <img
                src={RightCircle}
                alt="Right Decorative"
                className="absolute w-[1080px] h-[1080px] top-[-540px] left-[1380px] opacity-80 object-contain hidden"
            />

            {/* ===== Main Content Container ===== */}
            <div className="relative w-full max-w-[1800px] mx-auto flex flex-col lg:flex-row justify-between items-start lg:items-center gap-12 z-10">
                {/* === Left Text === */}
                <div className="relative lg:w-[45%] text-center lg:text-left">
                    <p
                        className="text-[16px] sm:text-[20px] md:text-[22px] lg:text-[24px] leading-snug text-[#000000] max-w-[600px] mx-auto lg:mx-0"
                        style={{
                            fontFamily: "Instrument Sans, sans-serif",
                            fontWeight: 400,
                        }}
                    >
                        Whether you have an idea, a question, or simply want to explore how
                        V can work together, V’re just a message away.
                        <br />
                        Let’s catch up over coffee.
                        <br />
                        Great stories always begin with a good conversation.
                    </p>
                </div>

                {/* === Form Section === */}
                <div className="relative lg:w-[50%] w-full max-w-[700px] bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-8 flex flex-col justify-center items-center gap-8">
                    {/* Header */}
                    <div className="text-center">
                        <h2
                            className="text-[28px] sm:text-[34px] md:text-[38px] lg:text-[40px] text-[#0F3255]"
                            style={{
                                fontFamily: "Halant, serif",
                                fontWeight: 400,
                            }}
                        >
                            Join the story
                        </h2>
                        <p
                            className="text-[18px] sm:text-[20px] md:text-[22px] text-[#252729] mt-2"
                            style={{
                                fontFamily: "Instrument Sans, sans-serif",
                                fontWeight: 400,
                            }}
                        >
                            Ready to bring your vision to life? Let’s talk.
                        </p>
                    </div>

                    {/* Form Fields */}
                    <form
                        className="flex flex-col justify-center items-center gap-6 w-full"
                        onSubmit={handleSubmit}
                    >
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Name"
                            className="w-full border border-gray-300 rounded-md px-4 py-3 text-[16px] font-instrument focus:outline-none focus:ring-2 focus:ring-[#F15D2B] transition-all"
                        />
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Email"
                            className="w-full border border-gray-300 rounded-md px-4 py-3 text-[16px] font-instrument focus:outline-none focus:ring-2 focus:ring-[#F15D2B] transition-all"
                        />
                        <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="Phone"
                            className="w-full border border-gray-300 rounded-md px-4 py-3 text-[16px] font-instrument focus:outline-none focus:ring-2 focus:ring-[#F15D2B] transition-all"
                        />
                        <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Message"
                            rows="5"
                            className="w-full border border-gray-300 rounded-md px-4 py-3 text-[16px] font-instrument focus:outline-none focus:ring-2 focus:ring-[#F15D2B] transition-all resize-none"
                        ></textarea>

                        {/* Display messages */}
                        {errorMsg && <p className="text-red-500 font-medium">{errorMsg}</p>}
                        {successMsg && <p className="text-green-600 font-medium">{successMsg}</p>}

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className={`mt-2 w-1/3 bg-[#F15D2B] cursor-pointer text-white py-3 rounded-md font-halant text-[18px] transition-all shadow-md ${loading
                                    ? "opacity-70 cursor-not-allowed"
                                    : "hover:bg-[#e24f1c]"
                                }`}
                        >
                            {loading ? "Sending..." : "Send Message"}
                        </button>
                    </form>

                    {/* Footer Contact Info */}
                    <div className="text-center mt-6 space-y-2 flex justify-center items-center gap-2">
                        <p
                            className="text-[17px] font-bold text-[#F15D2B]"
                            style={{
                                fontFamily: "Halant, serif",
                                fontWeight: 700,
                            }}
                        >
                            vernita@varnanfilms.co.in
                        </p>
                        <p
                            className="text-[17px] font-bold text-[#F15D2B]"
                            style={{
                                fontFamily: "Halant, serif",
                                fontWeight: 700,
                            }}
                        >
                            +91 98736 84567
                        </p>
                    </div>
                </div>
            </div>

            {/* === Responsive Adjustments === */}
            <style>
                {`
          @media (max-width: 1280px) {
            section {
              min-height: auto;
              padding: 4rem 1rem;
            }
            img {
              opacity: 0.6 !important;
              transform: scale(0.8);
            }
          }

          @media (max-width: 1024px) {
            section {
              flex-direction: column !important;
            }
            .absolute {
              position: static !important;
            }
          }

          @media (max-width: 640px) {
            p { font-size: 18px !important; }
          }
        `}
            </style>
        </section>
    );
}
