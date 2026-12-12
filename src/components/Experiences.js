import { Briefcase, GraduationCap } from "lucide-react";
import { FaFilePdf } from "react-icons/fa";
import adu_mezun_pdf from "../docs/adu-yuksekogretim-mezun-belgesi-sorgulama.pdf"
import au_mezun_pdf from "../docs/au-yuksekogretim-mezun-belgesi-sorgulama.pdf"

// resume_en.pdf / resume_tr.pdf içeriğine göre iş deneyimleri
const workExperiences = [
    {
        title: {
            en: "Full-Time Junior DevOps Engineer",
            tr: "Tam Zamanlı Junior DevOps Engineer",
        },
        company: {
            en: "Erkut Savunma, Havacılık ve Uzay Teknolojileri (ASELSAN subcontractor)",
            tr: "Erkut Savunma, Havacılık ve Uzay Teknolojileri (ASELSAN iştiraki)",
        },
        url: "https://www.erkutsavunma.com/",
        date: {
            en: "01/10/2025 - Present",
            tr: "01/10/2025 - Günümüz",
        },
        location: "Ankara, Türkiye",
        current: true,
        points: [
            {
                title: { en: "Infrastructure Provisioning & System Administration", tr: "Altyapı Kurulumu & Sistem Yönetimi" },
                text: {
                    en: "Prepared physical servers end-to-end, from BIOS-level configuration and OS installation to network setup, dependency installation and application runtime preparation. Configured Linux and Windows systems to meet deployment requirements.",
                    tr: "Fiziksel sunucuları BIOS seviyesindeki yapılandırmadan işletim sistemi kurulumuna, ağ ayarlarından bağımlılıkların yüklenmesine ve uygulama çalışma ortamının hazırlanmasına kadar uçtan uca hazırladım. Linux ve Windows sistemlerini dağıtım gereksinimlerine göre yapılandırdım.",
                },
            },
            {
                title: { en: "Infrastructure Automation & Configuration Management", tr: "Altyapı Otomasyonu & Konfigürasyon Yönetimi" },
                text: {
                    en: "Developed and maintained Ansible playbooks that automate system administration across multiple servers using inventories. Built reusable automation with roles, variables, templates and handlers for packages, systemd services, users, files and permissions.",
                    tr: "Envanter dosyalarıyla birden fazla sunucuda sistem yönetimi görevlerini otomatikleştiren Ansible playbook'ları geliştirdim. Paket, systemd servis, kullanıcı, dosya ve izin yönetimini kapsayan; rol, değişken, şablon ve handler içeren yeniden kullanılabilir otomasyon yapıları kurdum.",
                },
            },
            {
                title: { en: "Application Deployment & Environment Management", tr: "Uygulama Dağıtımı & Ortam Yönetimi" },
                text: {
                    en: "Managed YAML-based Azure DevOps pipelines, configured jobs and ran custom Bash scripts. Handled environment-specific deployment workflows triggered both manually and automatically.",
                    tr: "YAML tabanlı Azure DevOps pipeline'larını yönettim, job'ları yapılandırdım ve özel Bash script'leri çalıştırdım. Hem manuel hem otomatik tetiklenen, ortama özgü dağıtım akışlarını yönettim.",
                },
            },
            {
                title: { en: "Kubernetes & Container Orchestration", tr: "Kubernetes & Konteyner Orkestrasyonu" },
                text: {
                    en: "Managed Kubernetes nodes and workloads including Pods, Deployments, Services and Namespaces. Used Helm to install and upgrade applications, customize charts and values.yaml, and manage PV, PVC and storage resources.",
                    tr: "Pod, Deployment, Service ve Namespace dahil Kubernetes düğümlerini ve iş yüklerini yönettim. Uygulamaları kurmak ve yükseltmek, chart'ları ve values.yaml dosyalarını özelleştirmek, PV/PVC ve depolama kaynaklarını yönetmek için Helm kullandım.",
                },
            },
            {
                title: { en: "Monitoring, Log Analysis & Troubleshooting", tr: "İzleme, Log Analizi & Sorun Giderme" },
                text: {
                    en: "Monitored microservice environments with Grafana dashboards and analyzed logs with Kibana and Elasticsearch using KQL. Filtered and correlated logs to identify issues and provide actionable feedback to the development team.",
                    tr: "Mikroservis ortamlarını Grafana panelleriyle izledim; Kibana ve Elasticsearch üzerinde KQL ile log analizi yaptım. Log filtreleme ve korelasyonuyla sorunları tespit edip yazılım ekibine aksiyon alınabilir geri bildirimler sundum.",
                },
            },
            {
                title: { en: "Identity & Access Management", tr: "Kimlik & Erişim Yönetimi" },
                text: {
                    en: "Managed users and access permissions through Keycloak, including user creation, role assignment and authorization configuration.",
                    tr: "Keycloak üzerinden kullanıcıları ve erişim izinlerini yönettim; kullanıcı oluşturma, rol atama ve yetkilendirme yapılandırmasını gerçekleştirdim.",
                },
            },
        ],
    },
    {
        title: {
            en: "Intern Engineer @ ASELSAN",
            tr: "ASELSAN'da Stajyer Mühendis",
        },
        company: {
            en: "ASELSAN",
            tr: "ASELSAN",
        },
        url: "https://www.aselsan.com.tr",
        date: {
            en: "05/08/2024 - 09/09/2024",
            tr: "05/08/2024 - 09/09/2024",
        },
        location: "Ankara, Türkiye",
        points: [
            {
                text: {
                    en: "Developed a real-time media streaming server and client application with WebSocket.",
                    tr: "WebSocket ile gerçek zamanlı medya akışı sağlayan sunucu ve istemci uygulaması geliştirdim.",
                },
            },
        ],
    },
    {
        title: {
            en: "Intern Programmer @ Olimpos",
            tr: "Olimpos'ta Stajyer Programcı",
        },
        company: {
            en: "Olimpos Bilişim",
            tr: "Olimpos Bilişim",
        },
        url: "https://www.olimpos.com.tr/",
        date: {
            en: "24/06/2019 - 02/08/2019",
            tr: "24/06/2019 - 02/08/2019",
        },
        location: "Ankara, Türkiye",
        points: [
            {
                text: {
                    en: "Worked on OOP automation development with C# and improved my basic HTML and CSS knowledge.",
                    tr: "C# ile OOP otomasyon geliştirme üzerinde çalıştım ve temel HTML/CSS bilgimi geliştirdim.",
                },
            },
        ],
    },
];

const education = [
    {
        title: {
            en: "Computer Engineering Bachelor's",
            tr: "Bilgisayar Mühendisliği Lisans",
        },
        school: "Adnan Menderes University",
        url: "https://akademik.adu.edu.tr/bolum/muhendislik/bilgisayar/",
        pdf: adu_mezun_pdf,
        date: "18/09/2021 - 17/07/2025",
        location: {
            en: "Aydın, Türkiye",
            tr: "Aydın, Türkiye",
        },
        details: {
            en: <>Field: Computer Engineering <br />GPA: 3.43 / 4.00 <br />Language: 100% English</>,
            tr: <>Alan: Bilgisayar Mühendisliği <br />GANO: 3.43 / 4.00 <br />Eğitim dili: %100 İngilizce</>,
        },
    },
    {
        title: {
            en: "Computer Programming Associate's",
            tr: "Bilgisayar Programcılığı Ön Lisans",
        },
        school: "Ankara University",
        url: "https://nallihanmyo.ankara.edu.tr/",
        pdf: au_mezun_pdf,
        date: "04/09/2018 - 15/06/2020",
        location: {
            en: "Ankara, Türkiye",
            tr: "Ankara, Türkiye",
        },
        details: {
            en: <>Field: Computer Programming <br />GPA: 3.40 / 4.00</>,
            tr: <>Alan: Bilgisayar Programcılığı <br />GANO: 3.40 / 4.00</>,
        },
    },
];

const Experiences = ({ lang }) => {
    return (
        <section id="experiences" className="py-20 bg-darkBlue/60 text-white font-consolas">
            <div className="container mx-auto px-6">

                {/* Başlık */}
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                    {lang === "tr" ? "Deneyimlerim" : "My Experiences"}
                </h2>

                <div className="grid md:grid-cols-2 gap-12 items-start">

                    {/* İş Deneyimleri */}
                    <div>
                        <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                            <Briefcase className="w-6 h-6 text-blue-400" />
                            {lang === "tr" ? "İş Deneyimleri" : "Work Experiences"}
                        </h3>
                        <div className="flex flex-col space-y-6">

                            {workExperiences.map((job, index) => (
                                <div
                                    key={index}
                                    className={`p-6 rounded-xl shadow hover:shadow-lg transition h-full flex flex-col ${job.current
                                        ? "bg-gradient-to-br from-blue-950/80 to-gray-900/70 ring-1 ring-blue-400/20"
                                        : "bg-gray-900/60"
                                        }`}
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <a
                                            href={job.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-xl font-bold text-blue-400 hover:underline"
                                        >
                                            {job.title[lang]}
                                        </a>
                                        {job.current && (
                                            <span className="shrink-0 rounded-full border border-green-400/30 bg-green-400/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-green-300">
                                                {lang === "tr" ? "Güncel" : "Current"}
                                            </span>
                                        )}
                                    </div>

                                    <p className="mt-1 text-sm text-gray-400">{job.company[lang]}</p>
                                    <p className="mt-1 text-xs font-bold uppercase tracking-wide text-gray-500">
                                        {job.date[lang]} · {job.location}
                                    </p>

                                    <ul className="mt-4 space-y-3 text-sm leading-relaxed text-gray-300">
                                        {job.points.map((point, pointIndex) => (
                                            <li key={pointIndex} className="flex gap-2">
                                                <span className="mt-[2px] text-blue-400">▸</span>
                                                <span>
                                                    {point.title && (
                                                        <span className="font-semibold text-gray-200">
                                                            {point.title[lang]}:{" "}
                                                        </span>
                                                    )}
                                                    {point.text[lang]}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}

                        </div>
                    </div>

                    {/* Eğitim Deneyimleri */}
                    <div>
                        <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                            <GraduationCap className="w-6 h-6 text-green-400" />
                            {lang === "tr" ? "Eğitim" : "Education"}
                        </h3>
                        <div className="flex flex-col space-y-6">

                            {education.map((school, index) => (
                                <div
                                    key={index}
                                    className="bg-gray-900/60 p-6 rounded-xl shadow hover:shadow-lg transition min-h-[256px] flex flex-col"
                                >
                                    <div className="flex justify-between items-start gap-3">
                                        <a
                                            href={school.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-xl font-bold text-green-400 hover:underline"
                                        >
                                            {school.title[lang]}
                                        </a>

                                        {/* PDF Buton */}
                                        <a
                                            href={school.pdf}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex shrink-0 items-center gap-2 bg-green-500 hover:bg-green-600 text-white text-md sm:text-sm px-1 sm:px-3 py-1 rounded-md shadow transition"
                                        >
                                            <FaFilePdf size={16} />
                                            <span className="hidden sm:inline">PDF</span>
                                        </a>
                                    </div>

                                    <p className="text-xl mt-2 text-gray-300">{school.school}</p>
                                    <p className="text-md text-gray-400">
                                        {school.date} <br />
                                        {school.location[lang]}
                                    </p>
                                    <p className="mt-2 text-gray-300">
                                        {school.details[lang]}
                                    </p>
                                </div>
                            ))}

                            {/* Simetri için boş kart */}
                            <div className="bg-transparent p-6 rounded-xl min-h-[200px] hidden md:block"></div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Experiences;
