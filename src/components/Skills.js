import { BrainCircuit, Languages, Plus, Server, CodeXml } from "lucide-react";
import { useState } from "react";
import itsme from "../images/itsme.png";

// resume_en.pdf / resume_tr.pdf içeriğine göre kümeler
const clusters = [
    {
        id: "devops",
        icon: Server,
        title: { en: "DevOps", tr: "DevOps" },
        subtitle: {
            en: "Infrastructure & Automation",
            tr: "Altyapı & Otomasyon",
        },
        summary: {
            en: "Building and automating reliable infrastructure, from bare-metal servers to Kubernetes workloads.",
            tr: "Fiziksel sunuculardan Kubernetes iş yüklerine kadar güvenilir altyapı kuruyor ve otomatikleştiriyorum.",
        },
        accent: {
            line: "#38bdf8",
            icon: "bg-sky-400/15 text-sky-300",
            border: "border-sky-400/40",
            text: "text-sky-300",
            dot: "bg-sky-400",
            glow: "shadow-[0_0_45px_-12px_rgba(56,189,248,0.65)]",
        },
        groups: [
            {
                label: { en: "Infrastructure & OS", tr: "Altyapı & İşletim Sistemleri" },
                items: ["Linux", "Windows Server", "Proxmox", "VMware", "VirtualBox"],
            },
            {
                label: { en: "DevOps & Automation", tr: "DevOps & Otomasyon" },
                items: ["Kubernetes", "Helm", "Docker", "Containerd", "Ansible", "Azure DevOps", "GitLab CI/CD", "Argo CD", "Bash"],
            },
            {
                label: { en: "Monitoring", tr: "İzleme" },
                items: ["Grafana", "Elasticsearch", "Kibana", "Prometheus"],
            },
            {
                label: { en: "Identity & Access", tr: "Kimlik & Erişim" },
                items: ["Keycloak"],
            },
        ],
    },
    {
        id: "software",
        icon: CodeXml,
        title: { en: "Software Engineering", tr: "Yazılım Mühendisliği" },
        subtitle: {
            en: "Full-stack development",
            tr: "Full-stack geliştirme",
        },
        summary: {
            en: "Designing and shipping software with a focus on clean architecture, maintainable code and practical tooling.",
            tr: "Temiz mimari, sürdürülebilir kod ve pratik araçlara odaklanarak yazılım tasarlıyor ve geliştiriyorum.",
        },
        accent: {
            line: "#c084fc",
            icon: "bg-fuchsia-400/15 text-fuchsia-300",
            border: "border-fuchsia-400/40",
            text: "text-fuchsia-300",
            dot: "bg-fuchsia-400",
            glow: "shadow-[0_0_45px_-12px_rgba(192,132,252,0.65)]",
        },
        groups: [
            {
                label: { en: "Languages", tr: "Diller" },
                items: ["C", "C#", "Java", "Python", "JavaScript", "PHP", "SQL"],
            },
            {
                label: { en: "Frameworks", tr: "Frameworkler" },
                items: [".NET", "React.js", "Node.js", "TensorFlow", "PyTorch", "Pandas", "NumPy"],
            },
            {
                label: { en: "Databases & Messaging", tr: "Veritabanları & Mesajlaşma" },
                items: ["Microsoft SQL Server", "MySQL", "MongoDB", "Apache Kafka", "Oracle"],
            },
            {
                label: { en: "Practices & Tools", tr: "Pratikler & Araçlar" },
                items: ["OOP", "Agile", "Scrum", "Git", "GitHub", "Postman", "GStreamer", "Mediasoup"],
            },
        ],
    },
    {
        id: "ai",
        icon: BrainCircuit,
        title: { en: "AI & Data", tr: "Yapay Zekâ & Veri" },
        subtitle: {
            en: "Machine learning background",
            tr: "Makine öğrenmesi altyapısı",
        },
        summary: {
            en: "Academic background in algorithms and artificial intelligence, with hands-on model building and data analysis.",
            tr: "Algoritmalar ve yapay zekâ alanında akademik altyapı; model geliştirme ve veri analizi deneyimi.",
        },
        accent: {
            line: "#34d399",
            icon: "bg-emerald-400/15 text-emerald-300",
            border: "border-emerald-400/40",
            text: "text-emerald-300",
            dot: "bg-emerald-400",
            glow: "shadow-[0_0_45px_-12px_rgba(52,211,153,0.65)]",
        },
        groups: [
            {
                label: { en: "Focus Areas", tr: "Odak Alanları" },
                items: ["Machine Learning", "ANN", "CNN", "LLM", "NLP"],
            },
            {
                label: { en: "Libraries", tr: "Kütüphaneler" },
                items: ["TensorFlow", "PyTorch", "Pandas", "NumPy"],
            },
            {
                label: { en: "Tooling", tr: "Araçlar" },
                items: ["Jupyter", "Google Colab"],
            },
        ],
    },
    {
        id: "language",
        icon: Languages,
        title: { en: "Languages", tr: "Diller" },
        subtitle: {
            en: "Communication",
            tr: "İletişim",
        },
        summary: {
            en: "Working comfortably in international teams, with technical documentation and day-to-day collaboration in English.",
            tr: "Uluslararası ekiplerde teknik dokümantasyon ve günlük iletişimi İngilizce yürütebiliyorum.",
        },
        accent: {
            line: "#fbbf24",
            icon: "bg-amber-400/15 text-amber-300",
            border: "border-amber-400/40",
            text: "text-amber-300",
            dot: "bg-amber-400",
            glow: "shadow-[0_0_45px_-12px_rgba(251,191,36,0.65)]",
        },
        groups: [
            {
                label: { en: "Mother Tongue", tr: "Ana Dil" },
                items: ["Turkish"],
            },
            {
                label: { en: "English (B1)", tr: "İngilizce (B1)" },
                items: ["Listening", "Reading", "Writing", "Spoken Production", "Spoken Interaction"],
            },
        ],
    },
];

// Kartların merkez noktaları (viewBox 1000 x 1000)
const cardPositions = [
    { x: 240, y: 185 },
    { x: 760, y: 185 },
    { x: 240, y: 815 },
    { x: 760, y: 815 },
];

const Skills = ({ lang }) => {
    const [active, setActive] = useState("devops");

    const activate = (id) => setActive(id);

    const handleKeyDown = (event, id) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            activate(id);
        }
    };

    const renderCard = (cluster, placement = "") => {
        const isActive = active === cluster.id;
        const Icon = cluster.icon;

        return (
            <div
                key={cluster.id}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                aria-label={lang === "tr" ? `${cluster.title.tr} kümesi` : `${cluster.title.en} cluster`}
                onMouseEnter={() => activate(cluster.id)}
                onFocus={() => activate(cluster.id)}
                onClick={() => activate(cluster.id)}
                onKeyDown={(event) => handleKeyDown(event, cluster.id)}
                className={`group cursor-pointer rounded-2xl border bg-slate-950/90 p-4 text-left shadow-xl backdrop-blur-md outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-white/70 ${isActive
                    ? `w-full ${cluster.accent.border} ${cluster.accent.glow} lg:w-[380px]`
                    : "w-full border-white/10 lg:w-[300px] hover:border-white/25"
                    } ${placement}`}
            >
                <div className="flex items-center gap-3">
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${cluster.accent.icon}`}>
                        <Icon className="h-5 w-5" />
                    </span>

                    <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                            <h3 className="truncate text-[15px] font-bold text-white">
                                {cluster.title[lang]}
                            </h3>
                            <span
                                className={`h-1.5 w-1.5 shrink-0 rounded-full ${cluster.accent.dot} ${isActive ? "animate-pulse" : "opacity-40"}`}
                            />
                        </div>
                        <p className="truncate text-[11px] text-gray-400">
                            {cluster.subtitle[lang]}
                        </p>
                    </div>

                    <Plus
                        className={`h-4 w-4 shrink-0 transition-transform duration-300 ${isActive ? "rotate-45 text-white" : "text-gray-500"}`}
                    />
                </div>

                <div
                    className={`grid transition-all duration-300 ease-out ${isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                >
                    <div className="overflow-hidden">
                        <p className="mt-3 text-xs leading-relaxed text-gray-400">
                            {cluster.summary[lang]}
                        </p>

                        <div className="mt-3 space-y-2 border-t border-white/10 pt-3">
                            {cluster.groups.map((group, index) => (
                                <p key={index} className="text-xs leading-relaxed">
                                    <span className={`font-semibold ${cluster.accent.text}`}>
                                        {group.label[lang]}:{" "}
                                    </span>
                                    <span className="text-gray-300">
                                        {group.items.join(" · ")}
                                    </span>
                                </p>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    const hub = (sizeClasses) => (
        <div className={`relative flex items-center justify-center ${sizeClasses}`}>
            <div className="absolute inset-0 rounded-full border border-dashed border-white/15 animate-skill-orbit" />
            <div className="absolute inset-6 rounded-full bg-gradient-to-br from-sky-500/25 via-fuchsia-500/20 to-amber-400/20 blur-2xl" />
            <div className="relative h-[78%] w-[78%] rounded-full bg-gradient-to-br from-white via-slate-100 to-slate-300 p-2 shadow-[0_0_70px_-10px_rgba(56,189,248,0.55)]">
                <img
                    src={itsme}
                    alt="Abdulkadir Durmaz"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full rounded-full object-contain"
                />
            </div>
            <span className="absolute -bottom-2 whitespace-nowrap rounded-full border border-white/10 bg-slate-950/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-gray-300 backdrop-blur">
                {lang === "tr" ? "Yazılım Mühendisi" : "Software Engineer"}
            </span>
        </div>
    );

    return (
        <section
            id="skills"
            className="py-20 bg-darkBlue/70 text-white font-consolas text-center"
        >
            <div className="container mx-auto px-6 max-w-6xl">
                {/* Başlık */}
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    {lang === "tr" ? "Yeteneklerim" : "My Skills"}
                </h2>
                <p className="mx-auto mb-6 max-w-2xl text-sm text-gray-400">
                    {lang === "tr"
                        ? "Merkezden dallanan kümelerin üzerine gelin veya dokunun; her dal, CV'mdeki ilgili yetenek grubunu açar."
                        : "Hover over or tap the clusters branching out from the center; each branch expands into the related skill set from my CV."}
                </p>

                {/* Masaüstü: merkezden dallanan harita */}
                <div className="relative mx-auto mt-10 hidden aspect-square w-full max-w-5xl lg:block">
                    <svg
                        className="absolute inset-0 h-full w-full"
                        viewBox="0 0 1000 1000"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                    >
                        {/* Dekoratif yörüngeler */}
                        <circle cx="500" cy="500" r="260" fill="none" stroke="rgba(255,255,255,0.05)" strokeDasharray="3 12" />
                        <circle cx="500" cy="500" r="350" fill="none" stroke="rgba(255,255,255,0.035)" strokeDasharray="3 16" />

                        {clusters.map((cluster, index) => {
                            const position = cardPositions[index];
                            const isActive = active === cluster.id;

                            return (
                                <g key={cluster.id}>
                                    <line
                                        x1="500"
                                        y1="500"
                                        x2={position.x}
                                        y2={position.y}
                                        stroke="rgba(148,163,184,0.35)"
                                        strokeWidth="1.3"
                                    />
                                    {isActive && (
                                        <>
                                            <line
                                                x1="500"
                                                y1="500"
                                                x2={position.x}
                                                y2={position.y}
                                                stroke={cluster.accent.line}
                                                strokeWidth="2.2"
                                                strokeLinecap="round"
                                                className="skill-line-active"
                                                style={{ filter: `drop-shadow(0 0 6px ${cluster.accent.line})` }}
                                            />
                                            <circle r="3.5" fill={cluster.accent.line}>
                                                <animateMotion
                                                    dur="1.8s"
                                                    repeatCount="indefinite"
                                                    path={`M500,500 L${position.x},${position.y}`}
                                                />
                                            </circle>
                                        </>
                                    )}
                                </g>
                            );
                        })}
                    </svg>

                    {/* Merkez görsel */}
                    <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
                        {hub("h-[230px] w-[230px]")}
                    </div>

                    {/* Küme kartları */}
                    {clusters.map((cluster, index) => {
                        const x = index % 2 === 0 ? "left-[24%]" : "left-[76%]";
                        const y = index < 2 ? "top-[18.5%]" : "top-[81.5%]";

                        return renderCard(
                            cluster,
                            `absolute z-20 -translate-x-1/2 -translate-y-1/2 ${x} ${y}`
                        );
                    })}
                </div>

                {/* Mobil / tablet: dikey düzen */}
                <div className="mt-10 lg:hidden">
                    <div className="mx-auto mb-8 flex flex-col items-center">
                        {hub("h-48 w-48")}
                        <span className="mt-8 h-12 w-px bg-gradient-to-b from-white/30 to-transparent" aria-hidden="true" />
                    </div>

                    <div className="grid items-start gap-4 text-left sm:grid-cols-2">
                        {clusters.map((cluster) => renderCard(cluster))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
