import profileImg from "../images/profileImage.jpg";
import SocialLinks from "./SocialLinks";

const About = ({ lang }) => {
    return (
        <section id="about" className="py-20 bg-darkBlue/60 text-white font-consolas">
            <div className="container mx-auto flex flex-col items-center gap-9 px-6 text-center">

                {/* Profil Görseli */}
                <div className="relative w-40 h-40 md:w-56 md:h-56 rounded-full p-[3px] bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500">
                    <img
                        src={profileImg}
                        alt="Abdulkadir Durmaz"
                        loading="eager"
                        decoding="async"
                        className="rounded-full object-cover w-full h-full"
                    />
                </div>

                {/* Yazılar */}
                <div className="max-w-3xl text-left">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
                        {lang === "tr" ? "Hakkımda" : "About Me"}
                    </h2>
                    <p className="text-l leading-relaxed text-gray-300 text-center">
                        {lang === "tr"
                            ? "Merhabalar! Ben Abdulkadir. Mahallenizin yazılım mühendisiyim. Karmaşık problemleri, sistematik ve analitik bir düşünce yapısıyla ele alarak sade ve etkili çözümlere kavuşturabilirim. Teknik ve teknik olmayan ekip üyeleri arasında köprü kurabilir, fikirleri net bir şekilde aktarabilirim. Esnek ve öğrenmeye son derece açık bir yaklaşımla, yeni metodolojilere ve proje ihtiyaçlarına hızla uyum sağlar, üzerime düşen sorumluluğu en iyi şekilde yerine getirmek için azimle çalışırım. Daima 'nasıl daha iyi yapabilirim' sorusunu sorarak, içinde bulunduğum ekibe ve yürütülen işe aktif bir değer katmayı hedeflerim. Benimle çalışmak isterseniz aşağıdaki bağlantıları kullanabilir veya zaten aşağıda sizin için tasarladığım iletişim alanını kullanabilirsiniz."
                            : "Hi guys! I'm Abdulkadir. I'm your friendly neighborhood software engineer. I can approach complex problems with a systematic and analytical mindset, delivering simple and effective solutions. I can bridge the gap between technical and non-technical team members and clearly convey ideas. With a flexible and highly adaptable approach, I adapt quickly to new methodologies and project needs, and I work diligently to fulfill my responsibilities to the best of my ability. I always ask, \"How can I do it better?\" and aim to actively add value to my team and the work being done. If you'd like to work with me, you can use the links below or use the contact form I've already created for you."}
                    </p>
                </div>

                {/* Sosyal Medya Bağlantıları */}
                <div className="bg-darkBlue/60 w-full h-auto py-8 flex items-center justify-center gap-4 flex-wrap">
                    <SocialLinks
                        lang={lang}
                        showEmail
                        showResume
                        gradientId="about"
                    />
                </div>
            </div>
        </section>
    );
};

export default About;
