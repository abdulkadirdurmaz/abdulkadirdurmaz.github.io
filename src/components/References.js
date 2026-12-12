import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import ContactForm from "../components/ContactForm";

const references = [
    {
        name: "Alper SELEN",
        position_tr: "ASELSAN'da Takım Lideri",
        position_en: "A Team Lead working at ASELSAN",
    },
    {
        name: "Fatih SOYGAZİ",
        position_tr: "Aydın Adnan Menderes Üniversitesi'nde Doç. Dr. Öğretim Üyesi",
        position_en: "Assistant Professor at Aydın Adnan Menderes University",
    },
];

const References = ({ lang }) => {
    const [selectedRef, setSelectedRef] = useState(null);

    // Modal açıkken ESC ile kapatma ve arka plan kaydırmasını kilitleme
    useEffect(() => {
        if (!selectedRef) return;

        const onKeyDown = (event) => {
            if (event.key === "Escape") setSelectedRef(null);
        };

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        document.addEventListener("keydown", onKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener("keydown", onKeyDown);
        };
    }, [selectedRef]);

    return (
        <section
            className="py-20 px-6 bg-gray-900/60 text-white"
            id="references"
        >
            <div className="max-w-5xl mx-auto text-center mb-12">
                <h2 className="text-4xl font-bold text-white mb-4 font-consolas">
                    {lang === "tr" ? "Referanslarım" : "References"}
                </h2>
                <p className="text-gray-300 font-consolas">
                    {lang === "tr"
                        ? "Beraber çalıştığım kişilerden hakkımda bilgi alın."
                        : "Learn about me from the people I work with."}
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                {references.map((ref, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.2, duration: 0.6 }}
                    >
                        <div className="bg-gray-900/60 backdrop-blur-md rounded-3xl shadow-lg border border-white/10 hover:border-blue-400/40 hover:shadow-xl transition-all duration-300 p-6 text-left">
                            <h3 className="text-2xl font-semibold text-white">{ref.name}</h3>
                            <p className="text-gray-300 mb-4">
                                {lang === "tr" ? ref.position_tr : ref.position_en}
                            </p>

                            {/* İletişim butonu */}
                            <button
                                onClick={() => setSelectedRef(ref)}
                                className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition font-semibold"
                            >
                                {lang === "tr" ? "İletişime Geç" : "Contact"}
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Modal */}
            {selectedRef && (
                <div
                    className="fixed inset-0 flex items-center justify-center bg-black/70 z-50 p-4"
                    onClick={() => setSelectedRef(null)}
                >
                    <div
                        className="bg-gray-900/95 backdrop-blur-md border border-white/10 rounded-2xl shadow-xl max-w-lg w-full p-6 relative"
                        onClick={(event) => event.stopPropagation()}
                        role="dialog"
                        aria-modal="true"
                        aria-label={selectedRef.name}
                    >
                        {/* Kapat Butonu */}
                        <button
                            onClick={() => setSelectedRef(null)}
                            aria-label={lang === "tr" ? "Kapat" : "Close"}
                            className="absolute top-3 right-3 text-gray-400 hover:text-white transition"
                        >
                            <X size={20} />
                        </button>

                        <h3 className="text-xl font-semibold mb-4 text-white pr-8">
                            {lang === "tr"
                                ? `${selectedRef.name} ile iletişime geçmek için bana ulaşın.`
                                : `Contact me to get in touch with ${selectedRef.name}`}
                        </h3>

                        <ContactForm lang={lang} referenceName={selectedRef.name} />
                    </div>
                </div>
            )}
        </section>
    );
};

export default References;
