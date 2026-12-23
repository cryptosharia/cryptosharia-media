import doc1Img from '$lib/assets/v9/about/documentation-01.png';
import doc2Img from '$lib/assets/v9/about/documentation-02.jpeg';
import doc3Img from '$lib/assets/v9/about/documentation-03.png';

import pillarMediaImg from '$lib/assets/v9/pillars/media-edukasi.jpeg';
import pillarScreeningImg from '$lib/assets/v9/pillars/screening-koin.jpeg';
import pillarKomunitasImg from '$lib/assets/v9/pillars/komunitas.jpeg';
import { COMMUNITY_LINKS } from '$lib/config';

import dps02Img from '$lib/assets/v9/management/dps-02.png';

import bybitImg from '$lib/assets/v9/clients/bybit-indonesia.png';
import fassetImg from '$lib/assets/v9/clients/fasset.png';
import smbHubImg from '$lib/assets/v9/clients/smb-hub-prospera.png';

import mesImg from '$lib/assets/v9/partners/mes.png';
import afsiImg from '$lib/assets/v9/partners/afsi.png';
import halalkultureImg from '$lib/assets/v9/partners/halalkulture.png';
import syariahSahamImg from '$lib/assets/v9/partners/syariah-saham.png';
import berbagiLinkImg from '$lib/assets/v9/partners/berbagi-link.png';
import swaaqunaImg from '$lib/assets/v9/partners/swaaquna.png';
import indodaxImg from '$lib/assets/v9/partners/indodax.png';
import suiImg from '$lib/assets/v9/partners/sui.jpeg';
import xtbImg from '$lib/assets/v9/partners/xtb.jpeg';
import web3WeekAsiaImg from '$lib/assets/v9/partners/web3-week-asia.png';
import ibwImg from '$lib/assets/v9/partners/indonesia-blockchain-week.jpeg';

import masterclassNovImg from '$lib/assets/v9/activities/masterclass-nov-2026.jpeg';
import scofestImg from '$lib/assets/v9/activities/scofest-2026.jpeg';
import masterclassOfflineImg from '$lib/assets/v9/activities/masterclass-offline-2026.jpeg';
import cryptoKultureImg from '$lib/assets/v9/activities/crypto-kulture-2026.jpeg';
import boothPekanHalalImg from '$lib/assets/v9/activities/booth-pekan-halal-2026.jpeg';
import hyperliquidImg from '$lib/assets/v9/activities/hyperliquid-mei-2026.jpeg';
import forexFuturesImg from '$lib/assets/v9/activities/forex-futures-maret-2026.jpeg';
import kopdarPremiumImg from '$lib/assets/v9/activities/kopdar-premium-maret-2026.jpeg';
import kajianHalalHaramImg from '$lib/assets/v9/activities/kajian-halal-haram-2025.jpeg';
import halalkulture2025Img from '$lib/assets/v9/activities/halalkulture-2025.jpeg';
import seminarUstadzImg from '$lib/assets/v9/activities/seminar-ustadz-kok-trading.jpeg';
import nushafestImg from '$lib/assets/v9/activities/nushafest-2025.jpeg';

export const COMPANY_FACTS = [
	{ label: 'Badan hukum', value: 'PT Kripto Syariah Indonesia' },
	{ label: 'Berdiri', value: '2025' },
	{ label: 'Komunitas', value: '10.000+ Anggota' },
	{ label: 'Fokus', value: 'Media · Riset · Komunitas' },
	{ label: 'Kegiatan Tahun Pertama', value: '15 Seminar & Webinar' }
] as const;

export const ABOUT_V9 = {
	eyebrow: 'Tentang Kami',
	headline: 'CryptoSharia Menghubungkan Inovasi Aset Digital dengan Prinsip-Prinsip Keuangan Islam.',
	description:
		'Kami membantu masyarakat Muslim menavigasi ekosistem blockchain dan Web3 secara aman dan terarah — melalui edukasi praktis, screening kehalalan koin yang transparan, serta komunitas yang aktif dan bertanggung jawab.',
	caption: 'Sekilas dokumentasi aktivitas kami',
	photos: [
		{ src: doc1Img, alt: 'Dokumentasi pameran dan konsultasi CryptoSharia' },
		{ src: doc2Img, alt: 'Talkshow dan diskusi publik CryptoSharia' },
		{ src: doc3Img, alt: 'Kegiatan komunitas dan seminar CryptoSharia' }
	]
} as const;

export const VISION_MISSION_V9 = {
	eyebrow: 'Visi & Misi',
	title: 'Arah dan Komitmen Kami',
	vision:
		'Menjadi platform media, riset dan komunitas kripto sesuai syariah yang menjadi rujukan utama bagi umat Muslim global dalam memahami dan berpartisipasi di ekosistem ekonomi digital.',
	missions: [
		{
			number: '01',
			text: 'Menyajikan edukasi aset digital dan keuangan syariah yang mudah dipahami.'
		},
		{
			number: '02',
			text: 'Menyediakan analisis riset dan screening kehalalan koin secara independen dan transparan.'
		},
		{
			number: '03',
			text: 'Membangun komunitas investor Muslim yang aktif, etis, dan patuh syariat.'
		}
	]
} as const;

export const MAIN_PILLARS_V9 = [
	{
		number: '01',
		title: 'Media Edukasi',
		caption: 'Edukasi di berbagai platform',
		description: 'Konten edukasi aset digital dan keuangan syariah yang mudah dipahami.',
		bullets: ['Instagram, YouTube, dan kanal lainnya', 'Edukasi muamalah & aset digital'],
		image: pillarMediaImg,
		imageAlt: 'Platform edukasi dan diskusi CryptoSharia di berbagai media'
	},
	{
		number: '02',
		title: 'Riset & Screening Koin',
		caption: 'Contoh hasil screening kehalalan koin',
		description: 'Evaluasi kesesuaian syariah aset kripto, praktis diakses kapan saja.',
		bullets: ['Website cryptosharia.id', 'Bot Telegram @cryptosharia_bot'],
		image: pillarScreeningImg,
		imageAlt: 'Contoh sertifikat hasil screening kehalalan koin CryptoSharia'
	},
	{
		number: '03',
		title: 'Komunitas CryptoSharia',
		caption: 'Kopdar komunitas CryptoSharia',
		description: 'Wadah belajar dan diskusi bersama, terbuka untuk publik.',
		bullets: ['Grup WhatsApp & Discord gratis', 'Kopdar komunitas'],
		image: pillarKomunitasImg,
		imageAlt: 'Dokumentasi kopdar komunitas CryptoSharia'
	}
] as const;

export const SERVICE_SEGMENTS_V9 = [
	{ label: 'Individu', detail: 'belajar, berlangganan, & konsultasi' },
	{ label: 'Institusi', detail: 'pendampingan kepatuhan syariah' },
	{ label: 'Brand & Mitra', detail: 'kolaborasi konten' },
	{ label: 'Komunitas', detail: 'kolaborasi kegiatan' }
] as const;

export const PRODUCTS_SERVICES_V9 = [
	{
		number: '01',
		title: 'Langganan Member Premium',
		segment: 'Individu',
		description: 'Akses riset dan komunitas eksklusif bagi member berlangganan.',
		href: 'https://berbagi.link/cryptosharia?tab=tab-marketplace',
		ctaLabel: 'Info Member Premium'
	},
	{
		number: '02',
		title: 'CryptoSharia Masterclass',
		segment: 'Individu',
		description:
			'Materi lengkap 4 hari: analisa global macro, fundamental, teknikal, analisa syariah, dan manajemen risiko.',
		href: '#hubungi-kami',
		ctaLabel: 'Tanyakan Jadwal'
	},
	{
		number: '03',
		title: 'CryptoSharia Academy',
		segment: 'Individu',
		description: 'Program belajar terstruktur dari dasar hingga lanjut seputar kripto syariah.',
		href: 'https://academy.cryptosharia.id',
		ctaLabel: 'Kunjungi Academy'
	},
	{
		number: '04',
		title: 'E-Book',
		segment: 'Individu',
		description: 'Panduan tertulis untuk belajar mandiri tentang kripto dan keuangan syariah.',
		href: '#hubungi-kami',
		ctaLabel: 'Tanyakan E-Book'
	},
	{
		number: '05',
		title: 'Konsultasi Syariah',
		segment: 'Individu · Institusi',
		description:
			'Individu: konsultasi financial planning syariah. Institusi: pendampingan kepatuhan syariah, contoh: PT SMB Hub Prospera.',
		href: '#hubungi-kami',
		ctaLabel: 'Ajukan Konsultasi'
	},
	{
		number: '06',
		title: 'Kerja Sama Promosi Konten',
		segment: 'Brand & Mitra',
		description: 'Konten promosi bersama brand pilihan, contoh: Fasset dan Bybit Indonesia.',
		href: '#hubungi-kami',
		ctaLabel: 'Ajukan Kolaborasi'
	}
] as const;

export const COMMUNITY_COLLAB_V9 = {
	title: 'Terbuka untuk Kolaborasi dengan Komunitas',
	description:
		'Mengadakan kegiatan online maupun offline bersama, seperti kopdar komunitas, seminar/webinar, dan lainnya.'
} as const;

export const SHARIA_BOARD_V9 = [
	{
		name: 'Ust. Devin Halim Wijaya, B.B.A., M.Sc.',
		role: 'Dewan Pengawas Syariah',
		focus: 'Pengawasan Kepatuhan Syariah & Riset Fundamental Aset Digital',
		image: '/team/board-devin-halim-wijaya.webp',
		credentials: [
			'Alumni Imam Muhammad ibn Saud Islamic University (B.B.A.); Master of Islamic Banking and Finance, IIUM Malaysia',
			'Bersertifikasi standar global AAOIFI',
			'Dewan Pengawas Syariah (DPS) dari MUI; aktif sebagai Sharia Advisor dan praktisi muamalah kontemporer di ekosistem Web3'
		]
	},
	{
		name: 'Dr. KH. Izzuddin Edi Siswanto, Lc.',
		role: 'Dewan Pengawas Syariah',
		focus: 'Pengawasan Kepatuhan Syariah & Pasar Modal Syariah',
		image: dps02Img,
		credentials: [
			'Ph.D. University of Malaya; Master of Islamic Studies, National University of Malaysia; Lc Islamic University of Madinah',
			'Bersertifikasi DPS MUI, anggota DSN MUI, dan Ahli Syariah Pasar Modal (ASPM) OJK',
			'Berpengalaman di dunia financial market, seperti saham syariah dan kripto'
		]
	}
] as const;

export const EXECUTIVE_TEAM_V9 = [
	{
		code: 'CEO',
		name: 'Sholahuddin Al Ayyubi, B.B.A.',
		role: 'Chief Executive Officer',
		focus: 'Visi, strategi & kemitraan',
		description:
			'Memimpin arah perusahaan, membangun kemitraan strategis, dan menjaga hubungan dengan investor.',
		credentials: 'Certified WMI · CTA · AWPS · Certified Coach (ICF)',
		image: '/team/ceo-sholahuddin-al-ayyubi.webp'
	},
	{
		code: 'CSBO',
		name: 'Ghalib Ammar Ahsan, B.B.A.',
		role: 'Chief Sharia Business Officer',
		focus: 'Edukasi syariah & screening koin',
		description:
			'Menyusun materi edukasi syariah dan memimpin penilaian kehalalan koin bersama DPS.',
		credentials: 'AWPS · CSFT · Dai Muda Jawa Barat · Standarisasi Dai MUI Pusat',
		image: '/team/coo-ghalib-ammar-ahsan.webp'
	},
	{
		code: 'CAO',
		name: 'Bintang Fajar Ramadhan, B.B.A.',
		role: 'Chief Analyst and Research Officer',
		focus: 'Analisis & riset pasar kripto',
		description:
			'Menganalisis pergerakan pasar dan menyusun riset serta metrik penilaian aset digital.',
		credentials: 'Trader kripto profesional sejak 2023 · Kandidat CFA',
		image: '/team/cao-bintang-fajar-ramadhan.webp'
	},
	{
		code: 'CMO',
		name: "Rif'atul Widaad Khotibin Tamhid, B.B.A.",
		role: 'Chief Marketing Officer',
		focus: 'Pemasaran & branding',
		description:
			'Merancang strategi pemasaran digital, kampanye, dan penguatan brand CryptoSharia.',
		credentials:
			'Eks Ketua Divisi Media & Komunikasi KSEI AkSES Imam Muhammad ibn Saud Islamic University · Founder Magelang Bertauhid & Pesantren Sunnah.com',
		image: '/team/cmo-rifatul-widaad-khotibin-tamhid.webp'
	},
	{
		code: 'CCO',
		name: 'Mokhamad Axellyo Ghani Adam, B.B.A.',
		role: 'Chief Community Officer',
		focus: 'Komunitas & engagement',
		description:
			'Membangun, menggerakkan, dan menjaga keaktifan komunitas di seluruh platform.',
		credentials: 'Web3 Specialist Certification (Avalanche) · Elevating Web3 Journey (FEB UI)',
		image: '/team/cco-mokhamad-axellyo-ghani-adam.webp'
	}
] as const;

export type ActivityFilterGroup =
	| 'Pelatihan & Bootcamp'
	| 'Seminar & Konferensi'
	| 'Kajian & Diskusi'
	| 'Pameran & Komunitas';

export type CorporateActivityV9 = {
	id: string;
	category: string;
	filterGroup: ActivityFilterGroup;
	title: string;
	dateLabel: string;
	sortKey: string;
	description: string;
	image: string;
};

export const ACTIVITY_FILTER_GROUPS_V9: readonly ActivityFilterGroup[] = [
	'Pelatihan & Bootcamp',
	'Seminar & Konferensi',
	'Kajian & Diskusi',
	'Pameran & Komunitas'
] as const;

const rawActivitiesV9: CorporateActivityV9[] = [
	{
		id: 'masterclass-nov-2026',
		category: 'PELATIHAN INTENSIF',
		filterGroup: 'Pelatihan & Bootcamp',
		title: 'Crypto Sharia Masterclass',
		dateLabel: 'Nov 2026',
		sortKey: '2026-11-00',
		description:
			'Pelatihan intensif 4 hari untuk investor kripto yang ingin mendalami global macro, analisis fundamental & teknikal, analisis syariah, serta manajemen risiko.',
		image: masterclassNovImg
	},
	{
		id: 'scofest-2026',
		category: 'KONFERENSI SHARIA FINANCE',
		filterGroup: 'Seminar & Konferensi',
		title: 'SCOFEST 2026',
		dateLabel: 'Nov 2026',
		sortKey: '2026-11-00',
		description:
			'Founder CryptoSharia mengupas “Islamic Finance Hacks” di hadapan sekitar 1.000–2.000 peserta: kripto yang patuh syariah.',
		image: scofestImg
	},
	{
		id: 'masterclass-offline-2026',
		category: 'BOOTCAMP OFFLINE PERTAMA',
		filterGroup: 'Pelatihan & Bootcamp',
		title: 'Masterclass Offline di ICE BSD',
		dateLabel: '25 Okt 2026',
		sortKey: '2026-10-25',
		description:
			'Pelatihan lengkap analisa fundamental, teknikal, Web3, dan syariah dalam satu hari, diikuti 30 peserta.',
		image: masterclassOfflineImg
	},
	{
		id: 'crypto-kulture-2026',
		category: 'TALKSHOW EKONOMI SYARIAH',
		filterGroup: 'Seminar & Konferensi',
		title: 'Crypto Kulture – Pekan Halal 2026',
		dateLabel: 'Agu 2026',
		sortKey: '2026-08-00',
		description:
			'Talkshow bersama MES DKI Jakarta soal kepatuhan syariah, risiko, dan profit aset digital, di tengah sekitar 10.000–15.000 pengunjung. JICC Senayan.',
		image: cryptoKultureImg
	},
	{
		id: 'booth-pekan-halal-2026',
		category: 'PEKAN HALAL INDONESIA',
		filterGroup: 'Pameran & Komunitas',
		title: 'Booth CryptoSharia',
		dateLabel: 'Agu 2026',
		sortKey: '2026-08-00',
		description: 'Booth kami dikunjungi artis nasional Ivan Gunawan di Pekan Halal Indonesia.',
		image: boothPekanHalalImg
	},
	{
		id: 'hyperliquid-mei-2026',
		category: 'DISKUSI ONLINE',
		filterGroup: 'Kajian & Diskusi',
		title: 'Hyperliquid (HYPE): Halal atau Tidak?',
		dateLabel: '22 Mei 2026',
		sortKey: '2026-05-22',
		description:
			'Bersama Ketua Komunitas Hyperliquid Indonesia dan Ustadz Devin Halim, praktisi syariah, membahas koin yang sedang viral.',
		image: hyperliquidImg
	},
	{
		id: 'forex-futures-maret-2026',
		category: 'WEBINAR ONLINE',
		filterGroup: 'Kajian & Diskusi',
		title: 'Forex & Futures untuk Trader Muslim',
		dateLabel: '3 Maret 2026',
		sortKey: '2026-03-03',
		description:
			'Membahas hukum forex dan futures bersama Ustadz Tengku Laksamana, bekerja sama dengan Fasset.',
		image: forexFuturesImg
	},
	{
		id: 'kopdar-premium-maret-2026',
		category: 'KOMUNITAS MEMBER PREMIUM',
		filterGroup: 'Pameran & Komunitas',
		title: 'Kopdar & Belajar Bareng',
		dateLabel: 'Maret 2026',
		sortKey: '2026-03-00',
		description: 'Pertemuan member premium CryptoSharia untuk membangun koneksi dan silaturahmi.',
		image: kopdarPremiumImg
	},
	{
		id: 'kajian-halal-haram-2025',
		category: 'KAJIAN PUBLIK',
		filterGroup: 'Kajian & Diskusi',
		title: 'Kajian Halal Haram Crypto',
		dateLabel: 'Okt 2025',
		sortKey: '2025-10-00',
		description:
			'Mengupas definisi kripto, teknologi blockchain, cara menilai kehalalan aset digital, serta pandangan fikih muamalah.',
		image: kajianHalalHaramImg
	},
	{
		id: 'halalkulture-2025',
		category: 'PAMERAN HALAL NASIONAL',
		filterGroup: 'Pameran & Komunitas',
		title: 'HalalKulture 2025',
		dateLabel: 'Okt 2025',
		sortKey: '2025-10-00',
		description:
			'Membuka booth konsultasi langsung soal halal-haram kripto di pameran halal nasional, ICE BSD City, Tangerang.',
		image: halalkulture2025Img
	},
	{
		id: 'seminar-ustadz-kok-trading',
		category: 'SEMINAR · HALALKULTURE',
		filterGroup: 'Seminar & Konferensi',
		title: 'Seminar “Ustadz Kok Trading?”',
		dateLabel: 'Okt 2025',
		sortKey: '2025-10-00',
		description:
			'Berkolaborasi dengan HalalKulture Market Indonesia di ICE BSD, dengan pengunjung event hingga belasan ribu orang.',
		image: seminarUstadzImg
	},
	{
		id: 'nushafest-2025',
		category: 'DIINISIASI CRYPTOSHARIA',
		filterGroup: 'Seminar & Konferensi',
		title: 'Nushafest 2025',
		dateLabel: 'Sep 2025',
		sortKey: '2025-09-00',
		description:
			'Festival yang kami gagas bersama Syariah Saham: sekitar 1.000–2.000 peserta berkumpul membangun investasi dan keuangan syariah era digital.',
		image: nushafestImg
	}
];

export const CORPORATE_ACTIVITIES_V9: readonly CorporateActivityV9[] = [...rawActivitiesV9].sort(
	(a, b) => b.sortKey.localeCompare(a.sortKey)
);

export const MEDIA_REACH_V9 = {
	communityCount: '10.000+',
	communityLabel: 'anggota komunitas gabungan WhatsApp dan Discord',
	eventsCount: '15',
	eventsLabel: 'kali seminar dan webinar selama setahun berdiri'
} as const;

export const MEDIA_CHANNELS_V9 = [
	{ name: 'Situs Web', handle: 'www.cryptosharia.id', href: 'https://www.cryptosharia.id' },
	{ name: 'Instagram', handle: '@cryptosharia', href: 'https://www.instagram.com/cryptosharia' },
	{ name: 'YouTube', handle: '@cryptosharia', href: 'https://www.youtube.com/@cryptosharia' },
	{
		name: 'WhatsApp Group',
		handle: 'Komunitas gratis',
		href: COMMUNITY_LINKS.whatsapp
	},
	{ name: 'Telegram Bot', handle: '@cryptosharia_bot', href: COMMUNITY_LINKS.screeningBot },
	{ name: 'Discord Server', handle: 'Diskusi komunitas', href: 'https://discord.gg/raBFJtB4ja' }
] as const;

export const CLIENTS_V9 = [
	{ name: 'Bybit Indonesia', logo: bybitImg, darkBg: true },
	{ name: 'Fasset', logo: fassetImg, darkBg: false },
	{ name: 'PT. SMB Hub Prospera', logo: smbHubImg, darkBg: false }
] as const;

/**
 * Partner logo 07 (Pondok Pesantren) is intentionally withheld from public rendering
 * until its official Latin name is confirmed by stakeholders.
 */
export const VERIFIED_PARTNERS_V9 = [
	{ name: 'MES — Masyarakat Ekonomi Syariah', logo: mesImg, darkBg: false },
	{ name: 'AFSI — Asosiasi Fintech Syariah Indonesia', logo: afsiImg, darkBg: false },
	{ name: 'HalalKulture Market Indonesia', logo: halalkultureImg, darkBg: true },
	{ name: 'Syariah Saham', logo: syariahSahamImg, darkBg: false },
	{ name: 'Berbagi.link', logo: berbagiLinkImg, darkBg: false },
	{ name: 'Swaaquna', logo: swaaqunaImg, darkBg: true },
	{ name: 'INDODAX', logo: indodaxImg, darkBg: false },
	{ name: 'Sui', logo: suiImg, darkBg: false },
	{ name: 'XTB Online Trading', logo: xtbImg, darkBg: false },
	{ name: 'Web3 Week Asia 2026', logo: web3WeekAsiaImg, darkBg: true },
	{ name: 'Indonesia Blockchain Week 2026', logo: ibwImg, darkBg: false }
] as const;
