import { useEffect, useRef, useState } from "react";
import ContactForm from "./ContactForm";
import blackHole from "../images/blackhole.mp4";
import SocialLinks from "./SocialLinks";

const Footer = ({ lang }) => {
    const blackHoleWrapperRef = useRef(null);
    const [showBlackHole, setShowBlackHole] = useState(false);

    // Büyük videoyu sadece footer görüş alanına yaklaşınca yükle
    useEffect(() => {
        const el = blackHoleWrapperRef.current;
        if (!el || showBlackHole) return;

        // Çok eski tarayıcılarda doğrudan yükle
        if (typeof IntersectionObserver === "undefined") {
            setShowBlackHole(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setShowBlackHole(true);
                    observer.disconnect();
                }
            },
            { rootMargin: "300px" }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, [showBlackHole]);

    return (
        <section
            className="py-20 px-6 bg-gradient-to-t from-black to-transparent text-gray-200"
            id="contact"
        >
            <div className="max-w-5xl mx-auto flex flex-col items-center text-center gap-12">
                {/* Başlık */}
                <div>
                    <h2 className="text-3xl font-bold mb-2 font-consolas">
                        {lang === "tr" ? "İletişim" : "Contact"}
                    </h2>
                    <p className="text-gray-400 font-consolas">
                        {lang === "tr" ? "Benimle iletişime geçmek için formu doldurabilir veya sosyal hesaplarımı kullanabilirsiniz." : "You can fill out the form or use my social media accounts to contact me."}
                    </p>
                </div>

                {/* İletişim Formu */}
                <ContactForm lang={lang} />

                {/* Sosyal Medya Bağlantıları */}
                <div className="bg-darkBlue/10 w-full h-auto py-8 flex items-center justify-center gap-4 flex-wrap">
                    <SocialLinks lang={lang} gradientId="footer" />
                </div>

                <div className="relative w-full">
                    {/* Copyright */}
                    <div className="pt-10 text-gray-500 text-sm border-t border-white/10 w-full">
                        © {new Date().getFullYear()} Abdulkadir DURMAZ -{" "}
                        {lang === "tr" ? "Tüm hakları saklıdır." : "All rights reserved."}
                    </div>

                    {/* Gif yerine sıkıştırılmış döngü videosu */}
                    <div
                        ref={blackHoleWrapperRef}
                        className="mx-auto mt-4 w-full max-w-[1040px] aspect-[1040/350] opacity-50 pointer-events-none"
                        aria-hidden="true"
                    >
                        {showBlackHole && (
                            <video
                                src={blackHole}
                                autoPlay
                                muted
                                loop
                                playsInline
                                preload="none"
                                className="w-full h-full object-cover"
                            />
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Footer;
