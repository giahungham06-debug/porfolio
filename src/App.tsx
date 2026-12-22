import { useState, useEffect, useRef, type MouseEvent } from 'react'

const NAV_LINKS = [
  { label: 'Về tôi', href: '#about' },
  { label: 'Dự án', href: '#projects' },
  { label: 'Chứng chỉ', href: '#certificates' },
  { label: 'Kỹ năng', href: '#skills' },
  { label: 'Sở thích', href: '#hobbies' },
  { label: 'Liên hệ', href: '#contact' },
]

const CV_URL = '/hoang-gia-hung-cv.pdf'
const THANH_NIEN_PROPOSAL_URL = '/proposal-thanh-nien.pdf'
const DAI_NAM_IMAGE_URL = 'https://porfolio1-nine.vercel.app/assets/award-dai-nam.jpg'

type Project = {
  id: number
  title: string
  category: string
  year: string
  role?: string
  unit?: string
  desc: string
  work?: string
  scale?: string
  result?: string
  supplemental?: string
  tags: string[]
  img: string
  images?: string[]
  imagePosition?: string
  coverFit?: 'cover' | 'contain'
  alt: string
  color: string
  links?: Array<{ label: string; href: string }>
  proposalUrl?: string
}

const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Nhịp Sống Thanh Niên',
    category: 'Event Planning / Communication / Content',
    year: '2024',
    role: 'Ban Hoạch định Chiến lược',
    unit: 'CLB/đội nhóm truyền thông tại Đại học Đại Nam',
    desc: 'Thu thập thông tin, xây dựng proposal, lập timeline, lên kế hoạch và tham gia triển khai chương trình.',
    tags: ['Event Planning', 'Communication', 'Content'],
    img: '/assets/nhip-song-poster.jpg',
    images: ['/assets/nhip-song-poster.jpg', '/assets/nhip-song-fanpage.png'],
    alt: 'Hoàng Gia Hưng tại Đại học Đại Nam',
    color: '#2A1A2A',
    links: [
      {
        label: 'Masterplan',
        href: 'https://docs.google.com/spreadsheets/d/1ELbwM-QT0pwmb2iDiSCKxQgU7L-YTTlpVAoBkMcAEGs/edit?usp=sharing',
      },
    ],
  },
  {
    id: 2,
    title: 'Z City Event',
    category: 'Event / Event Operations',
    year: '2024',
    role: 'Hậu cần (Event Logistics)',
    desc: 'Tham gia công tác hậu cần và được điều phối làm việc trực tiếp với đạo diễn sân khấu trong quá trình vận hành sự kiện.',
    tags: ['Event', 'Event Operations', 'Logistics'],
    img: '/assets/z-city-event.jpg',
    images: ['/assets/z-city-event.jpg', '/assets/z-city-poster.png', '/assets/z-city-badge.png'],
    alt: 'Sân khấu sự kiện Z City',
    color: '#1A1A3A',
  },
  {
    id: 5,
    title: 'SCC Pilates',
    category: 'Content & Social Media',
    year: '08/2025 — 10/2025',
    role: 'Content & Social Media',
    desc: 'Quản lý truyền thông trên TikTok và Facebook; tự lên ý tưởng, quay, sản xuất, chỉnh sửa, viết caption và đăng tải nội dung.',
    scale: 'Khoảng 80 video trong 2 tháng, duy trì tối thiểu 1 video/ngày.',
    result: 'Góp phần thu hút 10 khách hàng đăng ký mới trong 1 tháng.',
    tags: ['TikTok', 'Facebook', 'Video', 'Social Media'],
    img: '/assets/scc-pilates.jpg',
    images: ['/assets/scc-pilates.jpg', '/assets/scc-pilates-feed-1.png', '/assets/scc-pilates-feed-2.png'],
    imagePosition: 'center 32%',
    alt: 'Hoàng Gia Hưng quay nội dung bằng Pocket 3 tại SCC Pilates',
    color: '#2A4A2A',
  },
  {
    id: 3,
    title: 'Bài báo trên Báo Thanh Niên',
    category: 'Content & Design',
    year: '04/2026',
    role: 'Content & Design',
    desc: '"Từ bỏ nghề y và ngã rẽ cuộc đời của võ sĩ quyền Anh chuyên nghiệp"',
    work: 'Tham gia thực hiện nội dung và thiết kế.',
    result: 'Bài viết được đăng tải trên Báo Thanh Niên.',
    tags: ['Content', 'Design', 'Press'],
    img: '/assets/thanh-nien-cover.jpg',
    images: ['/assets/thanh-nien-cover.jpg', '/assets/thanh-nien-boxer-1.jpg', '/assets/thanh-nien-boxer-2.jpg'],
    imagePosition: 'center 30%',
    alt: 'Ảnh minh họa bài báo trên Báo Thanh Niên',
    color: '#24383A',
    proposalUrl: THANH_NIEN_PROPOSAL_URL,
    links: [
      {
        label: 'Xem bài báo',
        href: 'https://thanhnien.vn/tu-bo-nghe-y-va-nga-re-cuoc-doi-cua-vo-si-quyen-anh-chuyen-nghiep-185260508103126758.htm',
      },
    ],
  },
  {
    id: 4,
    title: 'Bài báo trên Báo Quân đội Nhân dân',
    category: 'Media',
    year: '05/2026',
    role: 'Media',
    desc: '"Chinh phục và phát triển trong nghề bếp thời kỳ nguyên số"',
    work: 'Tham gia thực hiện nội dung và media.',
    result: 'Bài viết được đăng tải trên Báo Quân đội Nhân dân.',
    tags: ['Media', 'Content', 'Press'],
    img: '/assets/qdnd-cover.jpg',
    images: ['/assets/qdnd-cover.jpg', '/assets/qdnd-article-1.jpg', '/assets/qdnd-article-2.jpg'],
    imagePosition: 'center 73%',
    alt: 'Ảnh minh họa bài báo trên Báo Quân đội Nhân dân',
    color: '#3A2A1A',
    links: [
      {
        label: 'Xem bài báo',
        href: 'https://www.qdnd.vn/van-hoa/doi-song/chinh-phuc-va-phat-trien-trong-nghe-bep-thoi-ky-nguyen-so-1041980',
      },
    ],
  },
  {
    id: 7,
    title: 'MMD Holdings (IELTS Arena)',
    category: 'Customer Consultant',
    year: '12/2025 — 02/2026',
    role: 'Customer Consultant',
    desc: 'Tham gia tư vấn và hỗ trợ khách hàng tại IELTS Arena, cung cấp thông tin về chương trình học và giải đáp các thắc mắc liên quan đến lộ trình đào tạo.',
    supplemental: 'Ngoài công việc tư vấn khách hàng, tôi còn được giao lên ý tưởng và sản xuất các video seeding phục vụ hoạt động truyền thông của cơ sở.',
    tags: ['Customer Consulting', 'Education', 'Communication'],
    img: '/assets/mmd-arena-nextgen.jpg',
    images: ['/assets/mmd-arena-nextgen.jpg', '/assets/mmd-seeding-2.png', '/assets/mmd-seeding-1.png', '/assets/mmd-seeding-3.png'],
    imagePosition: 'center 48%',
    alt: 'Ảnh minh họa MMD Holdings IELTS Arena',
    color: '#24343A',
  },
  {
    id: 6,
    title: 'Sản phẩm chuyên ngành',
    category: 'Film / University Projects',
    year: 'Đang cập nhật',
    role: 'Quay phim & sản xuất nội dung',
    desc: 'Các sản phẩm quay phim đã thực hiện trong các môn chuyên ngành tại trường đại học.',
    scale: 'Dự kiến khoảng 5 phim, sẽ gắn link Drive sau khi tổng hợp.',
    tags: ['Film', 'University', 'Production'],
    img: '/assets/mmd-ielts-arena.jpg',
    alt: 'Ảnh minh họa sản phẩm quay phim chuyên ngành',
    color: '#1F2E2A',
  },
]

const SKILLS = [
  {
    group: 'Content & Media',
    items: [
      { name: 'Content Creation', level: 92 },
      { name: 'Social Media', level: 90 },
      { name: 'Multimedia Storytelling', level: 88 },
    ],
  },
  {
    group: 'Events & Production',
    items: [
      { name: 'Event Logistics', level: 88 },
      { name: 'Stage Coordination', level: 84 },
      { name: 'Production Planning', level: 88 },
      { name: 'Guest Support', level: 82 },
    ],
  },
  {
    group: 'Digital & Strategy',
    items: [
      { name: 'Campaign Planning', level: 82 },
      { name: 'Audience Growth', level: 78 },
      { name: 'Social Strategy', level: 82 },
    ],
  },
  {
    group: 'Tools',
    items: [
      { name: 'Adobe Premiere Pro', level: 88 },
      { name: 'Canva', level: 92 },
      {
        name: 'AI (ChatGPT, Claude, Gemini, Visual Code, ...)',
        shortName: 'AI Tools',
        helper: 'ChatGPT, Claude, Gemini, Visual Code',
        level: 90,
        details: [
          { name: 'ChatGPT', level: 98 },
          { name: 'Claude', level: 94 },
          { name: 'Gemini', level: 88 },
          { name: 'Visual Code', level: 80 },
        ],
      },
      { name: 'CapCut', level: 84 },
    ],
  },
]

const CERTIFICATES = [
  {
    title: 'Graphic Design Certificate (CUWC)',
    status: 'Đã hoàn thành',
    desc: 'Nền tảng thiết kế đồ họa, bố cục, màu sắc và tư duy thị giác ứng dụng trong truyền thông.',
  },
  {
    title: 'MOS – Microsoft Office Specialist',
    status: 'Đã hoàn thành',
    desc: 'Chứng chỉ kỹ năng tin học văn phòng, hỗ trợ xử lý tài liệu, bảng tính và trình bày nội dung.',
  },
  {
    title: 'IELTS',
    status: 'Đang học',
    note: 'Mục tiêu IELTS 6.5',
    desc: 'Đang rèn luyện năng lực tiếng Anh học thuật và giao tiếp để phục vụ học tập, truyền thông và công việc.',
  },
]

const HOBBIES = [
  { name: 'Thể thao', detail: 'Bóng đá, Pickleball', image: '/assets/interest-07.jpg', color: '#E8321A' },
  { name: 'Điện ảnh', image: '/assets/interest-01.jpg', color: '#F59E0B' },
  { name: 'Chơi game', image: '/assets/interest-05.jpg', color: '#22D3EE' },
  { name: 'Thời trang', image: '/assets/interest-04.jpg', color: '#F472B6' },
  { name: 'Kinh doanh', image: '/assets/interest-02.jpg', color: '#34D399' },
  { name: 'Giao lưu, kết nối với mọi người', image: '/assets/interest-03.jpg', color: '#A78BFA' },
  { name: 'Âm nhạc', detail: 'Pop & Ballad', image: '/assets/interest-06.jpg', color: '#FACC15' },
]

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold })
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, inView }
}

function SectionLabel({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center gap-2 text-[11px] font-sans font-medium tracking-[0.18em] uppercase text-[#E8321A]">
      <span className="w-5 h-px bg-[#E8321A]" />
      {children}
    </span>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const [cvPreviewOpen, setCvPreviewOpen] = useState(false)
  const [proposalPreviewOpen, setProposalPreviewOpen] = useState(false)
  const [daiNamPreviewOpen, setDaiNamPreviewOpen] = useState(false)
  const [selectedHobbyImage, setSelectedHobbyImage] = useState<(typeof HOBBIES)[number] | null>(null)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [projectImageIndex, setProjectImageIndex] = useState(0)
  const [selectedCertificate, setSelectedCertificate] = useState<(typeof CERTIFICATES)[number] | null>(null)
  const [selectedSkill, setSelectedSkill] = useState<(typeof SKILLS)[number]['items'][number] | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Sections
  const about = useInView()
  const projects = useInView()
  const certificates = useInView()
  const skills = useInView()
  const hobbies = useInView()
  const contact = useInView()

  function handleNavClick(event: MouseEvent<HTMLAnchorElement>, href: string) {
    event.preventDefault()
    setMenuOpen(false)

    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      window.history.pushState(null, '', window.location.pathname)
      return
    }

    const target = document.querySelector<HTMLElement>(href)
    if (!target) return

    const headerOffset = 72
    const top = target.getBoundingClientRect().top + window.scrollY - headerOffset
    window.scrollTo({ top, behavior: 'smooth' })
    window.history.pushState(null, '', href)
  }

  return (
    <div className="min-h-screen bg-app text-[#F0EBE0] overflow-x-hidden">

      {/* ── NAV ── */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#0D0D0D]/90 backdrop-blur-md border-b border-[rgba(240,235,224,0.08)]' : ''}`}>
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" onClick={(event) => handleNavClick(event, '#')} className="font-display text-lg font-bold tracking-tight">
            HGH<span className="text-[#E8321A]">.</span>
          </a>
          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(l => (
              <a
                key={l.href}
                href={l.href}
                onClick={(event) => handleNavClick(event, l.href)}
                className="text-sm font-sans text-[#D8D0C2] hover:text-[#E8321A] transition-colors duration-200"
              >
                {l.label}
              </a>
            ))}
            <a
              href={CV_URL}
              onClick={(event) => {
                event.preventDefault()
                setCvPreviewOpen(true)
              }}
              className="ml-2 px-4 py-1.5 border border-[#E8321A] text-[#E8321A] text-sm font-sans font-medium hover:bg-[#E8321A] hover:text-[#F0EBE0] transition-all duration-200"
            >
              Xem CV
            </a>
          </div>
          {/* Mobile menu button */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Menu"
          >
            <span className={`block w-5 h-px bg-[#F0EBE0] transition-all duration-200 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-5 h-px bg-[#F0EBE0] transition-all duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-5 h-px bg-[#F0EBE0] transition-all duration-200 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
        {/* Mobile menu */}
        <div className={`md:hidden transition-all duration-300 overflow-hidden ${menuOpen ? 'max-h-80' : 'max-h-0'}`}>
          <div className="px-6 pb-6 flex flex-col gap-4 bg-[#0D0D0D] border-b border-[rgba(240,235,224,0.08)]">
            {NAV_LINKS.map(l => (
              <a
                key={l.href}
                href={l.href}
                onClick={(event) => handleNavClick(event, l.href)}
                className="text-sm font-sans text-[#D8D0C2] hover:text-[#E8321A] transition-colors"
              >
                {l.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false)
                setCvPreviewOpen(true)
              }}
              className="w-fit px-4 py-2 border border-[#E8321A] text-[#E8321A] text-sm font-sans font-medium hover:bg-[#E8321A] hover:text-[#F0EBE0] transition-all duration-200"
            >
              Xem CV
            </button>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex flex-col justify-center pt-16 overflow-hidden">
        {/* Background texture */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'repeating-linear-gradient(0deg, #F0EBE0 0px, #F0EBE0 1px, transparent 1px, transparent 40px), repeating-linear-gradient(90deg, #F0EBE0 0px, #F0EBE0 1px, transparent 1px, transparent 40px)' }} />

        <div className="max-w-6xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0 items-center">
          {/* Left — typography */}
          <div className="lg:col-span-8 animate-fade-up">
            <SectionLabel>Portfolio</SectionLabel>
            <h1 className="font-display text-[clamp(3.2rem,8vw,7rem)] font-bold leading-[1.02] tracking-tight mt-5 mb-6">
              Hoàng<br />
              Gia <span className="italic text-[#E8321A]">Hưng</span>
            </h1>
            <p className="text-[#8A8A7A] font-sans text-base lg:text-lg leading-relaxed max-w-md mb-10">
              Tôi làm truyền thông bằng sự sáng tạo và khả năng thích nghi.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#projects" className="px-6 py-3 bg-[#E8321A] text-[#F0EBE0] font-sans font-medium text-sm hover:bg-[#cc2a15] transition-colors duration-200">
                Xem dự án →
              </a>
              <button
                type="button"
                onClick={() => setCvPreviewOpen(true)}
                className="px-6 py-3 border border-[rgba(240,235,224,0.2)] text-[#F0EBE0] font-sans font-medium text-sm hover:border-[rgba(240,235,224,0.5)] transition-colors duration-200"
              >
                Xem CV
              </button>
            </div>
          </div>

        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <span className="text-[10px] font-sans tracking-[0.2em] uppercase text-[#8A8A7A]">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-[#8A8A7A] to-transparent" />
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div className="border-y border-[rgba(240,235,224,0.08)] py-3 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {Array(8).fill(['Truyền thông', '—', 'Content Strategy', '—', 'PR', '—', 'Podcast', '—', 'Video Production', '—', 'Social Media', '—']).flat().map((w, i) => (
            <span key={i} className={`mx-4 font-sans text-xs tracking-widest uppercase ${w === '—' ? 'text-[#E8321A]' : 'text-[#8A8A7A]'}`}>{w}</span>
          ))}
        </div>
      </div>

      {/* ── ABOUT ── */}
      <section id="about" className="max-w-6xl mx-auto px-6 py-24 lg:py-32">
        <div ref={about.ref} className={`grid grid-cols-1 lg:grid-cols-12 gap-12 transition-all duration-700 ${about.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="lg:col-span-5">
            <SectionLabel>Về tôi</SectionLabel>
            <h2 className="font-display text-4xl lg:text-5xl font-bold mt-4 leading-tight">
              Tôi tạo ra<br />nội dung từ<br />những trải nghiệm thật
            </h2>
          </div>
          <div className="lg:col-span-7 lg:pt-16 space-y-5">
            <p className="font-sans text-[#8A8A7A] leading-loose">
              Tôi là sinh viên Truyền thông Đa phương tiện, có kinh nghiệm thực tế trong sản xuất nội dung, quản lý mạng xã hội, báo chí và tổ chức sự kiện. Tôi thích khám phá nhiều khía cạnh của truyền thông, từ một ý tưởng ban đầu đến khi trở thành sản phẩm hoàn chỉnh.
            </p>
            <p className="font-sans text-[#8A8A7A] leading-loose">
              Với tinh thần chủ động và khả năng học hỏi nhanh, tôi luôn sẵn sàng thử sức ở những vai trò mới, không ngừng hoàn thiện kỹ năng và tìm ra cách để mỗi nội dung mình tạo ra có thể tiếp cận đúng người.
            </p>
            <button
              type="button"
              onClick={() => setDaiNamPreviewOpen(true)}
              className="group block w-full text-left p-5 border border-[rgba(232,50,26,0.42)] bg-[rgba(232,50,26,0.06)] hover:bg-[rgba(232,50,26,0.10)] hover:border-[#E8321A] focus:outline-none focus:border-[#E8321A] transition-colors duration-200"
            >
              <div className="flex items-center justify-between gap-4 mb-2">
                <div className="text-[10px] font-sans tracking-[0.15em] uppercase text-[#E8321A]">Học vấn</div>
                <span className="text-[10px] font-sans tracking-[0.14em] uppercase text-[#8A8A7A] group-hover:text-[#E8321A] transition-colors duration-200">
                  Xem ảnh →
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold text-[#F0EBE0]">Đại học Đại Nam</h3>
              <p className="font-sans text-sm text-[#8A8A7A] leading-relaxed mt-2">
                Sinh viên ngành Truyền thông Đa phương tiện, phát triển bài viết và sản phẩm truyền thông đa nền tảng.
              </p>
            </button>
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" className="border-t border-[rgba(240,235,224,0.08)]">
        <div className="max-w-6xl mx-auto px-6 py-24 lg:py-32">
          <div ref={projects.ref} className={`transition-all duration-700 ${projects.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="flex items-end justify-between mb-12">
              <div>
                <SectionLabel>Dự án nổi bật</SectionLabel>
                <h2 className="font-display text-4xl lg:text-5xl font-bold mt-4">Featured Projects</h2>
              </div>
              <span className="hidden lg:block font-sans text-[#8A8A7A] text-sm">7 projects</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {PROJECTS.map((p, i) => (
                <ProjectCard
                  key={p.id}
                  project={p}
                  index={i}
                  onOpen={() => {
                    setProjectImageIndex(0)
                    setSelectedProject(p)
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CERTIFICATES ── */}
      <section id="certificates" className="border-t border-[rgba(240,235,224,0.08)]">
        <div className="max-w-6xl mx-auto px-6 py-[72px] lg:py-24">
          <div ref={certificates.ref} className={`transition-all duration-700 ${certificates.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="relative flex flex-col items-stretch gap-5 lg:block lg:min-h-[620px]">
              <div className="absolute inset-0 opacity-[0.08] pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(circle at center, #F0EBE0 1px, transparent 1px)', backgroundSize: '28px 28px' }} />

              <div className="relative z-20 self-center w-44 h-44 sm:w-48 sm:h-48 rounded-full border border-[rgba(232,50,26,0.45)] bg-[#101416]/95 flex flex-col items-center justify-center text-center px-5 shadow-2xl lg:absolute lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2">
                <SectionLabel>Chứng chỉ</SectionLabel>
                <h2 className="font-display text-2xl font-bold mt-4 leading-tight">
                  Certifications
                </h2>
              </div>

              <div className="relative w-full space-y-5 pointer-events-none lg:absolute lg:inset-0 lg:space-y-0">
                {CERTIFICATES.map((certificate, index) => (
                  <button
                    key={certificate.title}
                    type="button"
                    onClick={() => setSelectedCertificate(certificate)}
                    className={`group pointer-events-auto block w-full p-4 border border-[rgba(232,50,26,0.38)] bg-[rgba(232,50,26,0.06)] text-left hover:bg-[rgba(232,50,26,0.10)] hover:border-[#E8321A] focus:outline-none focus:border-[#E8321A] transition-all duration-200 lg:absolute lg:w-[240px] ${index === 0 ? 'lg:left-16 lg:top-6' : index === 1 ? 'lg:right-16 lg:top-6' : 'lg:left-1/2 lg:top-[450px] lg:-translate-x-1/2'}`}
                  >
                    <div className="font-display text-3xl font-bold text-[#F0EBE0]/20 group-hover:text-[#E8321A] transition-colors duration-200 mb-4">
                      {String(index + 1).padStart(2, '0')}
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#F0EBE0] leading-tight">{certificate.title}</h3>
                    <div className={`mt-4 w-fit font-sans text-[10px] tracking-[0.14em] uppercase px-2 py-1 border ${certificate.status === 'Đã hoàn thành' ? 'border-[rgba(232,50,26,0.45)] text-[#E8321A]' : 'border-[rgba(240,235,224,0.16)] text-[#8A8A7A]'}`}>
                      {certificate.status}
                    </div>
                    {certificate.note && (
                      <p className="font-sans text-sm text-[#8A8A7A] leading-relaxed mt-3">
                        {certificate.note}
                      </p>
                    )}
                    <div className="font-sans text-[10px] tracking-[0.14em] uppercase text-[#8A8A7A] group-hover:text-[#E8321A] transition-colors duration-200 mt-5">
                      Mở chi tiết →
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="skills" className="border-t border-[rgba(240,235,224,0.08)]">
        <div className="max-w-6xl mx-auto px-6 py-[72px] lg:py-24">
          <div ref={skills.ref} className={`transition-all duration-700 ${skills.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <SectionLabel>Kỹ năng</SectionLabel>
            <h2 className="font-display text-4xl lg:text-5xl font-bold mt-4 mb-10">My skills</h2>
            <div className="border-y border-[rgba(240,235,224,0.10)]">
              {SKILLS.map(g => (
                <div key={g.group} className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-4 py-4 border-b border-[rgba(240,235,224,0.10)] last:border-b-0">
                  <div>
                    <div className="text-[10px] font-sans tracking-[0.15em] uppercase text-[#E8321A] mb-2">Nhóm kỹ năng</div>
                    <h3 className="font-display text-2xl font-bold text-[#F0EBE0]">{g.group}</h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {g.items.map(item => {
                      const isFeaturedTool = g.group === 'Tools' && ((item.shortName ?? item.name) === 'AI Tools' || item.name === 'CapCut')

                      return (
                        <button
                          key={item.name}
                          type="button"
                          onClick={() => item.details && setSelectedSkill(item)}
                          className={`group border text-left transition-colors duration-200 flex flex-col ${isFeaturedTool ? 'min-h-[96px] p-2 sm:min-h-[128px] sm:p-3' : 'min-h-[72px] p-2 sm:min-h-[96px] sm:p-3'} ${item.details ? 'cursor-pointer border-[rgba(232,50,26,0.42)] bg-[rgba(232,50,26,0.06)] hover:bg-[rgba(232,50,26,0.10)] hover:border-[#E8321A] focus:outline-none focus:border-[#E8321A]' : 'cursor-default border-[rgba(240,235,224,0.10)] hover:border-[rgba(240,235,224,0.22)]'}`}
                        >
                          <div className={`grid items-start gap-3 mb-1 sm:mb-2 ${isFeaturedTool ? 'grid-cols-[minmax(0,1fr)_64px]' : 'grid-cols-[minmax(0,1fr)_48px]'}`}>
                            <div className="min-w-0">
                              <span className={`block font-sans text-[#F0EBE0] ${isFeaturedTool ? 'text-base font-medium' : 'text-sm'}`}>{item.shortName ?? item.name}</span>
                              <p className={`font-sans text-xs text-[#8A8A7A] leading-relaxed mt-1 ${item.helper ? '' : 'hidden sm:block invisible'}`}>
                                {item.helper ?? 'Placeholder'}
                              </p>
                            </div>
                            <span className={`font-sans tracking-[0.12em] uppercase text-[#8A8A7A] group-hover:text-[#E8321A] transition-colors duration-200 text-right ${isFeaturedTool ? 'text-sm' : 'text-xs'}`}>
                              {item.level}%
                            </span>
                          </div>
                          <div className="h-[2px] bg-[rgba(240,235,224,0.12)] sm:h-px">
                            <div className="h-[2px] bg-[#E8321A] transition-all duration-500 sm:h-px" style={{ width: `${item.level}%` }} />
                          </div>
                          <div className={`font-sans text-[10px] tracking-[0.14em] uppercase transition-colors duration-200 mt-auto pt-1 sm:pt-2 ${item.details ? 'text-[#8A8A7A] group-hover:text-[#E8321A]' : 'hidden sm:block invisible'}`}>
                            Mở chi tiết →
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── HOBBIES ── */}
      <section id="hobbies" className="border-t border-[rgba(240,235,224,0.08)]">
        <div className="max-w-6xl mx-auto px-6 py-24 lg:py-32">
          <div ref={hobbies.ref} className={`grid grid-cols-1 lg:grid-cols-12 gap-12 transition-all duration-700 ${hobbies.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="lg:col-span-4">
              <SectionLabel>Sở thích</SectionLabel>
              <h2 className="font-display text-4xl lg:text-5xl font-bold mt-4 mb-10 leading-tight">Interests</h2>
              <div className="space-y-3">
                {HOBBIES.map(hobby => (
                  <div key={hobby.name} className="border-b border-[rgba(240,235,224,0.10)] pb-3 last:border-b-0">
                    <h3 className="font-sans text-base font-semibold tracking-wide" style={{ color: hobby.color }}>{hobby.name}</h3>
                    {hobby.detail && (
                      <p className="font-sans text-sm text-[#8A8A7A] mt-1">{hobby.detail}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="relative min-h-[520px] sm:min-h-[620px]">
                {HOBBIES.map((hobby, index) => (
                  <button
                    type="button"
                    key={hobby.name}
                    onClick={() => setSelectedHobbyImage(hobby)}
                    className={`group absolute overflow-hidden border-2 bg-[#0D0D0D] shadow-2xl cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#E8321A] transition-all duration-300 hover:z-30 hover:-translate-y-1 ${index === 0 ? 'left-0 top-6 z-[2] w-[48%] sm:w-[45%] aspect-[4/3]' : index === 1 ? 'right-2 sm:right-4 top-0 z-[3] w-[34%] sm:w-[30%] aspect-[3/4]' : index === 2 ? 'left-[36%] sm:left-[38%] top-[118px] sm:top-[130px] z-[4] w-[32%] sm:w-[28%] aspect-square' : index === 3 ? 'right-0 top-[220px] sm:top-[250px] z-[5] w-[42%] sm:w-[38%] aspect-[4/3]' : index === 4 ? 'left-4 sm:left-8 top-[290px] sm:top-[330px] z-[4] w-[34%] sm:w-[30%] aspect-[3/4]' : index === 5 ? 'left-[22%] sm:left-[28%] top-[350px] sm:top-[382px] z-[12] w-[54%] sm:w-[48%] aspect-[16/10]' : 'right-0 sm:right-4 top-[500px] sm:top-[535px] z-[1] w-[28%] sm:w-[24%] aspect-square'}`}
                    style={{ borderColor: `${hobby.color}CC` }}
                  >
                    <img
                      src={hobby.image}
                      alt={hobby.name}
                      className="absolute inset-0 w-full h-full object-contain"
                    />
                    <span className="absolute right-3 bottom-3 bg-[#0D0D0D]/80 border border-[rgba(240,235,224,0.18)] px-3 py-1 font-sans text-[10px] tracking-[0.14em] uppercase text-[#F0EBE0] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      Xem ảnh
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="border-t border-[rgba(240,235,224,0.08)] bg-[#161616]">
        <div className="max-w-6xl mx-auto px-6 py-24 lg:py-32">
          <div ref={contact.ref} className={`transition-all duration-700 ${contact.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="max-w-none">
              <div>
                <SectionLabel>Liên hệ</SectionLabel>
                <p className="font-display text-3xl lg:text-5xl font-bold text-[#F0EBE0] leading-tight mt-4 mb-10 max-w-5xl">
                  Sẵn sàng đồng hành và tạo ra những giá trị tích cực cùng <span className="text-[#E8321A] whitespace-nowrap">Quý công ty</span>.
                </p>
                <div className="space-y-3">
                  {[
                    { label: 'Email', display: 'giahungham06@gmail.com' },
                    { label: 'SĐT', display: '0845802889' },
                    { label: 'Facebook', display: 'Hoàng Hưng', href: 'https://www.facebook.com/share/1HD4KQ9rHs/?mibextid=wwXIfr', icon: 'f' },
                    { label: 'TikTok', display: 'hhungthebest', href: 'https://www.tiktok.com/@hoangjhung?_r=1&_t=ZS-98MN6ejcczN', icon: '♪' },
                  ].map(c => (
                    <div key={c.label} className="flex items-center gap-3 font-sans text-sm">
                      <span className="text-[#E8321A] text-[10px] tracking-widest uppercase w-20 flex-shrink-0">{c.label}</span>
                      {c.href ? (
                        <a href={c.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[#F0EBE0] hover:text-[#E8321A] transition-colors duration-200">
                          <span className="w-6 h-6 border border-[rgba(240,235,224,0.16)] text-[#E8321A] flex items-center justify-center font-sans text-xs font-bold">
                            {c.icon}
                          </span>
                          {c.display}
                        </a>
                      ) : (
                        <span className="text-[#F0EBE0] break-all">{c.display}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-[rgba(240,235,224,0.08)]">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-display font-bold text-lg">HGH<span className="text-[#E8321A]">.</span></span>
          <span className="font-sans text-xs text-[#8A8A7A]">© 2025 Hoàng Gia Hưng — Content Creator, Social Media & Event</span>
          <span className="font-sans text-xs text-[#8A8A7A]">Long Biên, Hà Nội</span>
        </div>
      </footer>

      {cvPreviewOpen && (
        <div
          className="cv-preview-modal fixed inset-0 z-[80] bg-[#0D0D0D]/85 backdrop-blur-sm px-4 py-6 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label="Preview CV"
          onClick={() => setCvPreviewOpen(false)}
        >
          <div
            className="w-full max-w-5xl h-[86vh] border border-[rgba(240,235,224,0.14)] bg-[#101416] shadow-2xl flex flex-col"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-4 border-b border-[rgba(240,235,224,0.10)]">
              <div>
                <div className="text-[10px] font-sans tracking-[0.16em] uppercase text-[#E8321A]">Preview CV</div>
                <h2 className="font-display text-xl font-bold text-[#F0EBE0]">Hoàng Gia Hưng CV</h2>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={CV_URL}
                  download="Hoang_Gia_Hung_CV.pdf"
                  className="px-4 py-2 bg-[#E8321A] text-[#F0EBE0] font-sans font-medium text-sm hover:bg-[#cc2a15] transition-colors duration-200"
                >
                  Tải xuống
                </a>
                <button
                  type="button"
                  onClick={() => setCvPreviewOpen(false)}
                  className="w-10 h-10 border border-[rgba(240,235,224,0.16)] text-[#F0EBE0] font-sans text-xl leading-none hover:border-[rgba(240,235,224,0.45)] transition-colors duration-200"
                  aria-label="Đóng preview CV"
                >
                  ×
                </button>
              </div>
            </div>
            <iframe
              title="Hoàng Gia Hưng CV"
              src={CV_URL}
              className="flex-1 w-full bg-[#F0EBE0]"
            />
          </div>
        </div>
      )}

      {daiNamPreviewOpen && (
        <div
          className="cv-preview-modal fixed inset-0 z-[80] bg-[#0D0D0D]/85 backdrop-blur-sm px-4 py-6 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label="Preview Đại học Đại Nam"
          onClick={() => setDaiNamPreviewOpen(false)}
        >
          <div
            className="w-full max-w-5xl h-[86vh] border border-[rgba(240,235,224,0.14)] bg-[#101416] shadow-2xl flex flex-col"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-4 border-b border-[rgba(240,235,224,0.10)]">
              <div>
                <div className="text-[10px] font-sans tracking-[0.16em] uppercase text-[#E8321A]">Preview ảnh</div>
                <h2 className="font-display text-xl font-bold text-[#F0EBE0]">Đại học Đại Nam</h2>
              </div>
              <button
                type="button"
                onClick={() => setDaiNamPreviewOpen(false)}
                className="w-10 h-10 border border-[rgba(240,235,224,0.16)] text-[#F0EBE0] font-sans text-xl leading-none hover:border-[rgba(240,235,224,0.45)] transition-colors duration-200"
                aria-label="Đóng preview Đại học Đại Nam"
              >
                ×
              </button>
            </div>
            <div className="flex-1 min-h-0 bg-[#0D0D0D] p-4 sm:p-6 flex items-center justify-center">
              <img
                src={DAI_NAM_IMAGE_URL}
                alt="Hoàng Gia Hưng tại sự kiện Đại học Đại Nam"
                className="max-w-full max-h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}

      {selectedHobbyImage && (
        <div
          className="cv-preview-modal fixed inset-0 z-[80] bg-[#0D0D0D]/90 backdrop-blur-sm px-4 py-6 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label={`Xem ảnh ${selectedHobbyImage.name}`}
          onClick={() => setSelectedHobbyImage(null)}
        >
          <div
            className="w-full max-w-5xl h-[86vh] border border-[rgba(240,235,224,0.14)] bg-[#101416] shadow-2xl flex flex-col"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-4 border-b border-[rgba(240,235,224,0.10)]">
              <div>
                <div className="text-[10px] font-sans tracking-[0.16em] uppercase text-[#E8321A]">Interests</div>
                <h2 className="font-display text-xl font-bold text-[#F0EBE0]">{selectedHobbyImage.name}</h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedHobbyImage(null)}
                className="w-10 h-10 border border-[rgba(240,235,224,0.16)] text-[#F0EBE0] font-sans text-xl leading-none hover:border-[rgba(240,235,224,0.45)] transition-colors duration-200"
                aria-label="Đóng ảnh sở thích"
              >
                ×
              </button>
            </div>
            <div className="flex-1 min-h-0 bg-[#0D0D0D] p-3 sm:p-5 flex items-center justify-center">
              <img
                src={selectedHobbyImage.image}
                alt={selectedHobbyImage.name}
                className="max-w-full max-h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}

      {selectedProject && (
        <div
          className="cv-preview-modal fixed inset-0 z-[80] bg-[#0D0D0D]/85 backdrop-blur-sm px-4 py-6 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label={`Chi tiết dự án ${selectedProject.title}`}
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-5xl max-h-[86vh] overflow-hidden border border-[rgba(240,235,224,0.14)] bg-[#101416] shadow-2xl grid grid-cols-1 lg:grid-cols-2"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative min-h-72 lg:min-h-[640px] bg-[#0D0D0D]" style={{ backgroundColor: selectedProject.color }}>
              <img
                src={selectedProject.images?.[projectImageIndex] ?? selectedProject.img}
                alt={selectedProject.alt}
                className="absolute inset-0 w-full h-full object-contain p-3 sm:p-5"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/85 via-transparent to-transparent" />
              {selectedProject.images && selectedProject.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => setProjectImageIndex(index => (index - 1 + selectedProject.images!.length) % selectedProject.images!.length)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 border border-[rgba(240,235,224,0.20)] bg-[#0D0D0D]/70 text-[#F0EBE0] font-sans text-xl hover:border-[#E8321A] transition-colors duration-200"
                    aria-label="Ảnh trước"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={() => setProjectImageIndex(index => (index + 1) % selectedProject.images!.length)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 border border-[rgba(240,235,224,0.20)] bg-[#0D0D0D]/70 text-[#F0EBE0] font-sans text-xl hover:border-[#E8321A] transition-colors duration-200"
                    aria-label="Ảnh tiếp theo"
                  >
                    ›
                  </button>
                  <div className="absolute left-5 top-5 flex gap-2">
                    {selectedProject.images.map((image, index) => (
                      <button
                        key={image}
                        type="button"
                        onClick={() => setProjectImageIndex(index)}
                        className={`w-2 h-2 rounded-full transition-colors duration-200 ${projectImageIndex === index ? 'bg-[#E8321A]' : 'bg-[#F0EBE0]/40'}`}
                        aria-label={`Xem ảnh ${index + 1}`}
                      />
                    ))}
                  </div>
                </>
              )}
              <div className="absolute left-5 bottom-5 right-5">
                <div className="text-[10px] font-sans tracking-[0.16em] uppercase text-[#E8321A] mb-2">{selectedProject.category}</div>
                <h2 className="font-display text-3xl lg:text-4xl font-bold text-[#F0EBE0] leading-tight">{selectedProject.title}</h2>
              </div>
            </div>

            <div className="max-h-[86vh] overflow-y-auto p-5 sm:p-7">
              <div className="flex items-start justify-between gap-4 mb-6">
                <span className="font-sans text-xs text-[#E8321A] tracking-wide border border-[rgba(232,50,26,0.3)] px-2 py-0.5">
                  {selectedProject.year}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="w-10 h-10 border border-[rgba(240,235,224,0.16)] text-[#F0EBE0] font-sans text-xl leading-none hover:border-[rgba(240,235,224,0.45)] transition-colors duration-200"
                  aria-label="Đóng chi tiết dự án"
                >
                  ×
                </button>
              </div>

              <div className="space-y-5">
                {selectedProject.role && <ProjectDetail label="Vai trò" value={selectedProject.role} />}
                {selectedProject.unit && <ProjectDetail label="Đơn vị" value={selectedProject.unit} />}
                <ProjectDetail label="Công việc" value={selectedProject.work ?? selectedProject.desc} />
                {selectedProject.supplemental && <ProjectDetail label="Nhiệm vụ bổ sung" value={selectedProject.supplemental} />}
                {selectedProject.scale && <ProjectDetail label="Quy mô" value={selectedProject.scale} />}
                {selectedProject.result && <ProjectDetail label="Kết quả" value={selectedProject.result} />}
                <ProjectDetail label="Mảng" value={selectedProject.category} />
              </div>

              {selectedProject.links && (
                <div className="mt-7 flex flex-wrap gap-3">
                  {selectedProject.links.map(link => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2 bg-[#E8321A] text-[#F0EBE0] font-sans font-medium text-sm hover:bg-[#cc2a15] transition-colors duration-200"
                    >
                      {link.label} →
                    </a>
                  ))}
                  {selectedProject.proposalUrl && (
                    <button
                      type="button"
                      onClick={() => setProposalPreviewOpen(true)}
                      className="px-4 py-2 border border-[#E8321A] text-[#E8321A] font-sans font-medium text-sm hover:bg-[#E8321A] hover:text-[#F0EBE0] transition-colors duration-200"
                    >
                      Mở Proposal →
                    </button>
                  )}
                </div>
              )}

              <div className="mt-7 flex flex-wrap gap-2">
                {selectedProject.tags.map(tag => (
                  <span key={tag} className="font-sans text-[10px] tracking-wide px-2 py-1 border border-[rgba(240,235,224,0.10)] text-[#8A8A7A]">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {proposalPreviewOpen && (
        <div
          className="cv-preview-modal fixed inset-0 z-[90] bg-[#0D0D0D]/90 backdrop-blur-sm px-4 py-6 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label="Preview Proposal"
          onClick={() => setProposalPreviewOpen(false)}
        >
          <div
            className="w-full max-w-5xl h-[86vh] border border-[rgba(240,235,224,0.14)] bg-[#101416] shadow-2xl flex flex-col"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-4 border-b border-[rgba(240,235,224,0.10)]">
              <div>
                <div className="text-[10px] font-sans tracking-[0.16em] uppercase text-[#E8321A]">Preview PDF</div>
                <h2 className="font-display text-xl font-bold text-[#F0EBE0]">Proposal Báo Thanh Niên</h2>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={THANH_NIEN_PROPOSAL_URL}
                  download="Proposal_Bao_Thanh_Nien.pdf"
                  className="px-4 py-2 bg-[#E8321A] text-[#F0EBE0] font-sans font-medium text-sm hover:bg-[#cc2a15] transition-colors duration-200"
                >
                  Tải xuống
                </a>
                <button
                  type="button"
                  onClick={() => setProposalPreviewOpen(false)}
                  className="w-10 h-10 border border-[rgba(240,235,224,0.16)] text-[#F0EBE0] font-sans text-xl leading-none hover:border-[rgba(240,235,224,0.45)] transition-colors duration-200"
                  aria-label="Đóng preview Proposal"
                >
                  ×
                </button>
              </div>
            </div>
            <iframe
              title="Proposal Báo Thanh Niên"
              src={THANH_NIEN_PROPOSAL_URL}
              className="flex-1 w-full bg-[#F0EBE0]"
            />
          </div>
        </div>
      )}

      {selectedCertificate && (
        <div
          className="cv-preview-modal fixed inset-0 z-[80] bg-[#0D0D0D]/85 backdrop-blur-sm px-4 py-6 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label={`Chi tiết chứng chỉ ${selectedCertificate.title}`}
          onClick={() => setSelectedCertificate(null)}
        >
          <div
            className="w-full max-w-xl border border-[rgba(240,235,224,0.14)] bg-[#101416] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 p-6 border-b border-[rgba(240,235,224,0.10)]">
              <div>
                <div className="text-[10px] font-sans tracking-[0.16em] uppercase text-[#E8321A] mb-2">Chứng chỉ</div>
                <h2 className="font-display text-3xl font-bold text-[#F0EBE0] leading-tight">{selectedCertificate.title}</h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCertificate(null)}
                className="w-10 h-10 border border-[rgba(240,235,224,0.16)] text-[#F0EBE0] font-sans text-xl leading-none hover:border-[rgba(240,235,224,0.45)] transition-colors duration-200 flex-shrink-0"
                aria-label="Đóng chi tiết chứng chỉ"
              >
                ×
              </button>
            </div>
            <div className="p-6 space-y-5">
              <ProjectDetail label="Trạng thái" value={selectedCertificate.status} />
              {selectedCertificate.note && <ProjectDetail label="Mục tiêu" value={selectedCertificate.note} />}
              <ProjectDetail label="Mô tả" value={selectedCertificate.desc} />
            </div>
          </div>
        </div>
      )}

      {selectedSkill?.details && (
        <div
          className="cv-preview-modal fixed inset-0 z-[80] bg-[#0D0D0D]/85 backdrop-blur-sm px-4 py-6 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label={`Chi tiết kỹ năng ${selectedSkill.name}`}
          onClick={() => setSelectedSkill(null)}
        >
          <div
            className="w-full max-w-xl border border-[rgba(240,235,224,0.14)] bg-[#101416] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 p-6 border-b border-[rgba(240,235,224,0.10)]">
              <div>
                <div className="text-[10px] font-sans tracking-[0.16em] uppercase text-[#E8321A] mb-2">Chi tiết kỹ năng</div>
                <h2 className="font-display text-3xl font-bold text-[#F0EBE0] leading-tight">AI Tools</h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                className="w-10 h-10 border border-[rgba(240,235,224,0.16)] text-[#F0EBE0] font-sans text-xl leading-none hover:border-[rgba(240,235,224,0.45)] transition-colors duration-200 flex-shrink-0"
                aria-label="Đóng chi tiết kỹ năng"
              >
                ×
              </button>
            </div>
            <div className="p-6 space-y-4">
              {selectedSkill.details.map(tool => (
                <div key={tool.name} className="border border-[rgba(240,235,224,0.10)] p-4">
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <h3 className="font-display text-xl font-bold text-[#F0EBE0]">{tool.name}</h3>
                    <span className="font-sans text-xs text-[#E8321A] tracking-wide border border-[rgba(232,50,26,0.3)] px-2 py-0.5">
                      {tool.level}%
                    </span>
                  </div>
                  <div className="h-px bg-[rgba(240,235,224,0.12)]">
                    <div className="h-px bg-[#E8321A]" style={{ width: `${tool.level}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function ProjectDetail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[10px] font-sans tracking-[0.15em] uppercase text-[#E8321A] mb-1">{label}</div>
      <p className="font-sans text-sm sm:text-base text-[#8A8A7A] leading-relaxed">{value}</p>
    </div>
  )
}

function ProjectCard({ project: p, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  return (
    <button
      type="button"
      className="group relative overflow-hidden border border-[rgba(232,50,26,0.32)] bg-[rgba(232,50,26,0.04)] cursor-pointer transition-all duration-300 hover:bg-[rgba(232,50,26,0.08)] hover:border-[#E8321A] focus:outline-none focus:border-[#E8321A] text-left"
      style={{ animationDelay: `${index * 0.1}s` }}
      onClick={onOpen}
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden" style={{ backgroundColor: p.color }}>
        <img
          src={p.img}
          alt={p.alt}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          style={{ objectPosition: p.imagePosition ?? 'center' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/55 via-transparent to-transparent" />
        <div className="absolute top-4 right-4 text-[10px] font-sans tracking-widest uppercase text-[#F0EBE0]/60 border border-[rgba(240,235,224,0.2)] px-2 py-0.5">
          {p.year}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 h-[250px] flex flex-col">
        <div className="text-[10px] font-sans tracking-[0.14em] uppercase text-[#E8321A] mb-2">{p.category}</div>
        <h3 className="font-display text-lg font-bold text-[#F0EBE0] leading-snug mb-3 min-h-[56px] line-clamp-2">{p.title}</h3>
        <p className="font-sans text-[#8A8A7A] text-sm leading-6 mb-4 line-clamp-2 min-h-[48px]">{p.desc}</p>
        <div className="font-sans text-[10px] tracking-[0.14em] uppercase text-[#E8321A] transition-colors duration-200 mb-4">
          Xem chi tiết →
        </div>
        <div className="flex flex-wrap gap-2 mt-auto">
          {p.tags.map(t => (
            <span key={t} className="font-sans text-[10px] tracking-wide px-2 py-1 border border-[rgba(240,235,224,0.10)] text-[#8A8A7A]">{t}</span>
          ))}
        </div>
      </div>
    </button>
  )
}


