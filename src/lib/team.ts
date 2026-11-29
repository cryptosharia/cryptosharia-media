import dps02Img from '$lib/assets/v9/management/dps-02.png';

export type TeamExpertise = { title: string; description: string };
export type TeamMember = {
	id: string;
	slug?: string | null;
	name: string;
	credentials?: string | null;
	role: string;
	image: string;
	imageUrl?: string | null;
	description: string;
	focus: string;
	contribution?: string | null;
	joined?: string | null;
	expertise: TeamExpertise[];
	orderIndex?: number;
	isActive?: boolean;
};

export const TEAM_MEMBERS: TeamMember[] = [
	{
		id: 'devin',
		name: 'Ust. Devin Halim Wijaya',
		credentials: 'B.B.A., M.Sc.',
		role: 'Dewan Pengawas Syariah',
		image: '/team/board-devin-halim-wijaya.webp',
		description:
			'Alumni Imam Muhammad ibn Saud Islamic University (B.B.A.); Master of Islamic Banking and Finance, IIUM Malaysia. Bersertifikasi standar global AAOIFI dan Dewan Pengawas Syariah (DPS) dari MUI.',
		focus: 'Pengawasan Kepatuhan Syariah & Riset Fundamental Aset Digital',
		expertise: [
			{ title: 'AAOIFI', description: 'Bersertifikasi standar global AAOIFI' },
			{ title: 'DPS MUI', description: 'Dewan Pengawas Syariah (DPS) dari MUI' },
			{ title: 'Web3 Muamalah', description: 'Sharia Advisor dan praktisi muamalah kontemporer di ekosistem Web3' }
		]
	},
	{
		id: 'izzuddin',
		name: 'Dr. KH. Izzuddin Edi Siswanto',
		credentials: 'Lc.',
		role: 'Dewan Pengawas Syariah',
		image: dps02Img,
		description:
			'Ph.D. University of Malaya; Master of Islamic Studies, National University of Malaysia; Lc Islamic University of Madinah. Bersertifikasi DPS MUI, anggota DSN MUI, dan Ahli Syariah Pasar Modal (ASPM) OJK.',
		focus: 'Pengawasan Kepatuhan Syariah & Pasar Modal Syariah',
		expertise: [
			{ title: 'DSN & DPS MUI', description: 'Bersertifikasi DPS MUI dan anggota DSN MUI' },
			{ title: 'ASPM OJK', description: 'Ahli Syariah Pasar Modal (ASPM) OJK' },
			{ title: 'Financial Market', description: 'Berpengalaman di saham syariah dan kripto' }
		]
	},
	{
		id: 'sholahuddin',
		name: 'Sholahuddin Al Ayyubi',
		credentials: 'B.B.A.',
		role: 'Chief Executive Officer',
		image: '/team/ceo-sholahuddin-al-ayyubi.webp',
		description:
			'Memimpin arah perusahaan, membangun kemitraan strategis, dan menjaga hubungan dengan investor.',
		focus: 'Visi, strategi & kemitraan',
		expertise: [
			{ title: 'Certified WMI · CTA · AWPS', description: 'Sertifikasi pasar modal & perencanaan syariah' },
			{ title: 'Certified Coach (ICF)', description: 'Kepemimpinan dan pengembangan organisasi' }
		]
	},
	{
		id: 'ghalib',
		name: 'Ghalib Ammar Ahsan',
		credentials: 'B.B.A.',
		role: 'Chief Sharia Business Officer',
		image: '/team/coo-ghalib-ammar-ahsan.webp',
		description:
			'Menyusun materi edukasi syariah dan memimpin penilaian kehalalan koin bersama DPS.',
		focus: 'Edukasi syariah & screening koin',
		expertise: [
			{ title: 'AWPS · CSFT', description: 'Perencanaan keuangan syariah' },
			{ title: 'Dai MUI', description: 'Dai Muda Jawa Barat · Standarisasi Dai MUI Pusat' }
		]
	},
	{
		id: 'bintang',
		name: 'Bintang Fajar Ramadhan',
		credentials: 'B.B.A.',
		role: 'Chief Analyst and Research Officer',
		image: '/team/cao-bintang-fajar-ramadhan.webp',
		description:
			'Menganalisis pergerakan pasar dan menyusun riset serta metrik penilaian aset digital.',
		focus: 'Analisis & riset pasar kripto',
		expertise: [
			{ title: 'Trader Kripto Profesional', description: 'Aktif sejak 2023' },
			{ title: 'Kandidat CFA', description: 'Riset dan metrik penilaian aset digital' }
		]
	},
	{
		id: 'rifatul',
		name: "Rif'atul Widaad Khotibin Tamhid",
		credentials: 'B.B.A.',
		role: 'Chief Marketing Officer',
		image: '/team/cmo-rifatul-widaad-khotibin-tamhid.webp',
		description:
			'Merancang strategi pemasaran digital, kampanye, dan penguatan brand CryptoSharia.',
		focus: 'Pemasaran & branding',
		expertise: [
			{ title: 'Media & Komunikasi', description: 'Eks Ketua Divisi Media & Komunikasi KSEI AkSES LIPIA' },
			{ title: 'Community Media', description: 'Founder Magelang Bertauhid & Pesantren Sunnah.com' }
		]
	},
	{
		id: 'axellyo',
		name: 'Mokhamad Axellyo Ghani Adam',
		credentials: 'B.B.A.',
		role: 'Chief Community Officer',
		image: '/team/cco-mokhamad-axellyo-ghani-adam.webp',
		description:
			'Membangun, menggerakkan, dan menjaga keaktifan komunitas di seluruh platform.',
		focus: 'Komunitas & engagement',
		expertise: [
			{ title: 'Web3 Specialist', description: 'Web3 Specialist Certification (Avalanche)' },
			{ title: 'Web3 Ecosystem', description: 'Elevating Web3 Journey (FEB UI)' }
		]
	}
];
