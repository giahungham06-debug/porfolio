import { useState, useEffect, useRef, type MouseEvent } from 'react'

const NAV_LINKS = [
  { label: 'Về tôi', href: '#about' },
  { label: 'Dự án', href: '#projects' },
  { label: 'Kỹ năng', href: '#skills' },
  { label: 'Kinh nghiệm', href: '#experience' },
  { label: 'Liên hệ', href: '#contact' },
]

const PROJECTS = [
  {
    id: 1,
    title: 'SCC PILATES',
    category: 'Video Content & Production',
    year: '08/2025 — 10/2025',
    desc: 'Lập kế hoạch, sản xuất và quản lý gần 80 video ngắn trên TikTok và Facebook; duy trì tối thiểu 1 video/ngày và góp phần thu hút 10 khách hàng đăng ký mới trong một tháng.',
    tags: ['TikTok', 'Facebook', 'Video', 'Production'],
    img: 'https://porfolio1-nine.vercel.app/assets/scc-pocket3.jpg',
    alt: 'Hoàng Gia Hưng quay nội dung bằng Pocket 3 tại SCC Pilates',
    color: '#2A4A2A',
  },
  {
    id: 2,
    title: 'Đại học Đại Nam',
    category: 'Education & Multimedia',
    year: '2024 — Nay',
    desc: 'Chuyên ngành Truyền thông Đa phương tiện, phát triển bài viết và sản phẩm truyền thông đa nền tảng cùng nhóm sinh viên.',
    tags: ['Education', 'Multimedia', 'Content', 'Design'],
    img: 'https://porfolio1-nine.vercel.app/assets/award-dai-nam.jpg',
    alt: 'Hoàng Gia Hưng tại sự kiện Đại học Đại Nam',
    color: '#3A2A1A',
  },
  {
    id: 3,
    title: 'Z CITY EVENT',
    category: 'Event Logistics',
    year: '2024',
    desc: 'Dự án hậu cần sự kiện, hỗ trợ trực tiếp với đạo diễn sân khấu và đảm bảo vận hành chương trình trơn tru.',
    tags: ['Event', 'Logistics', 'Stage', 'Production'],
    img: 'https://porfolio1-nine.vercel.app/assets/z-city-stage.jpg',
    alt: 'Sân khấu sự kiện Z City',
    color: '#1A1A3A',
  },
  {
    id: 4,
    title: 'Nhịp Sống Thanh Niên',
    category: 'Content Planning',
    year: '2024',
    desc: 'Tham gia thu thập thông tin, xây dựng proposal, timeline và kế hoạch triển khai cho chiến dịch truyền thông.',
    tags: ['Research', 'Proposal', 'Timeline', 'Execution'],
    img: 'https://porfolio1-nine.vercel.app/assets/profile-beach.jpg',
    alt: 'Hoàng Gia Hưng tại bãi biển',
    color: '#2A1A2A',
  },
]

const SKILLS = [
  { group: 'Content & Media', items: ['Content Creation', 'Social Media', 'Multimedia Storytelling', 'Copywriting'] },
  { group: 'Events & Production', items: ['Event Logistics', 'Stage Coordination', 'Production Planning', 'Guest Support'] },
  { group: 'Digital & Strategy', items: ['Campaign Planning', 'Audience Growth', 'Social Strategy', 'Reporting'] },
  { group: 'Tools', items: ['Adobe Premiere Pro', 'Canva', 'Figma', 'Google Analytics'] },
]

const EXPERIENCE = [
  {
    role: 'Video Content Producer',
    company: 'SCC PILATES',
    period: '08/2025 — 10/2025',
    desc: 'Lập kế hoạch, sản xuất và quản lý gần 80 video ngắn trên TikTok và Facebook; duy trì tối thiểu 1 video/ngày và góp phần thu hút 10 khách hàng đăng ký mới trong một tháng.',
  },
  {
    role: 'Event Logistics Crew',
    company: 'Z CITY EVENT',
    period: '2024',
    desc: 'Hỗ trợ hậu cần sự kiện và làm việc trực tiếp cùng đạo diễn sân khấu để vận hành chương trình trơn tru.',
  },
  {
    role: 'Content Planner',
    company: 'Nhịp Sống Thanh Niên',
    period: '2024',
    desc: 'Tham gia thu thập thông tin, xây dựng proposal, timeline và kế hoạch triển khai cho chiến dịch truyền thông.',
  },
  {
    role: 'Media Writer',
    company: 'Bài viết & sản phẩm truyền thông',
    period: '2024 — Nay',
    desc: 'Hai dự án bài viết đã được đăng tải trên báo, thể hiện năng lực nội dung, thiết kế và truyền thông đa phương tiện.',
  },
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Sections
  const about = useInView()
  const projects = useInView()
  const skills = useInView()
  const experience = useInView()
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
                className="text-sm font-sans text-[#8A8A7A] hover:text-[#F0EBE0] transition-colors duration-200"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(event) => handleNavClick(event, '#contact')}
              className="ml-2 px-4 py-1.5 border border-[#E8321A] text-[#E8321A] text-sm font-sans font-medium hover:bg-[#E8321A] hover:text-[#F0EBE0] transition-all duration-200"
            >
              Tải CV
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
                className="text-sm font-sans text-[#8A8A7A] hover:text-[#F0EBE0] transition-colors"
              >
                {l.label}
              </a>
            ))}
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
          <div className="lg:col-span-7 animate-fade-up">
            <SectionLabel>Portfolio 2024</SectionLabel>
            <h1 className="font-display text-[clamp(3.2rem,8vw,7rem)] font-bold leading-[1.02] tracking-tight mt-5 mb-6">
              Hoàng<br />
              Gia <span className="italic text-[#E8321A]">Hưng</span>
            </h1>
            <p className="text-[#8A8A7A] font-sans text-base lg:text-lg leading-relaxed max-w-md mb-10">
              Tôi xây dựng nội dung, chiến lược truyền thông và trải nghiệm sự kiện để giúp thương hiệu nổi bật trong môi trường số.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#projects" className="px-6 py-3 bg-[#E8321A] text-[#F0EBE0] font-sans font-medium text-sm hover:bg-[#cc2a15] transition-colors duration-200">
                Xem dự án →
              </a>
              <a href="#contact" className="px-6 py-3 border border-[rgba(240,235,224,0.2)] text-[#F0EBE0] font-sans font-medium text-sm hover:border-[rgba(240,235,224,0.5)] transition-colors duration-200">
                Liên hệ
              </a>
            </div>
          </div>

          {/* Right — stat cards */}
          <div className="lg:col-span-5 lg:pl-16 grid grid-cols-2 gap-4">
            {[
              { n: '80+', label: 'Video TikTok / Facebook' },
              { n: '2', label: 'Bài báo đã đăng' },
              { n: '10+', label: 'Sự kiện & dự án' },
              { n: 'Long Biên', label: 'Hà Nội' },
            ].map(s => (
              <div key={s.label} className="border border-[rgba(240,235,224,0.10)] p-5 hover:border-[rgba(232,50,26,0.4)] transition-colors duration-300">
                <div className="font-display text-4xl font-bold text-[#F0EBE0] leading-none mb-1">{s.n}</div>
                <div className="text-[#8A8A7A] font-sans text-xs tracking-wide mt-2">{s.label}</div>
              </div>
            ))}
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
              Tôi kể chuyện<br /><em>bằng dữ liệu</em><br />& cảm xúc
            </h2>
          </div>
          <div className="lg:col-span-7 lg:pt-16 space-y-5">
            <p className="font-sans text-[#8A8A7A] leading-loose">
              Tốt nghiệp Báo chí — Truyền thông tại Học viện Báo chí và Tuyên truyền (2021), tôi bước vào ngành với niềm tin rằng truyền thông tốt là truyền thông <em className="text-[#F0EBE0] not-italic font-medium">đủ thật để chạm tới người</em>.
            </p>
            <p className="font-sans text-[#8A8A7A] leading-loose">
              Từ sản xuất podcast đến lên kế hoạch chiến dịch tích hợp cho các nhãn hàng quốc tế, tôi luôn đặt câu chuyện của con người làm trung tâm — và dùng số liệu để chứng minh câu chuyện đó hoạt động.
            </p>
            <div className="pt-4 flex flex-wrap gap-6">
              {[
                { label: 'Email', val: 'giahungham06@gmail.com' },
                { label: 'Điện thoại', val: '0845 802 889' },
                { label: 'Địa điểm', val: 'Long Biên, Hà Nội' },
              ].map(c => (
                <div key={c.label}>
                  <div className="text-[10px] font-sans tracking-[0.15em] uppercase text-[#E8321A] mb-1">{c.label}</div>
                  <div className="font-sans text-sm text-[#F0EBE0]">{c.val}</div>
                </div>
              ))}
            </div>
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
                <h2 className="font-display text-4xl lg:text-5xl font-bold mt-4">Công trình đã làm</h2>
              </div>
              <span className="hidden lg:block font-sans text-[#8A8A7A] text-sm">4 projects</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {PROJECTS.map((p, i) => (
                <ProjectCard key={p.id} project={p} index={i} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="skills" className="border-t border-[rgba(240,235,224,0.08)]">
        <div className="max-w-6xl mx-auto px-6 py-24 lg:py-32">
          <div ref={skills.ref} className={`transition-all duration-700 ${skills.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <SectionLabel>Năng lực</SectionLabel>
            <h2 className="font-display text-4xl lg:text-5xl font-bold mt-4 mb-12">Kỹ năng chuyên môn</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {SKILLS.map(g => (
                <div key={g.group} className="border border-[rgba(240,235,224,0.10)] p-6 hover:border-[rgba(232,50,26,0.3)] transition-colors duration-300">
                  <h3 className="font-sans font-medium text-[#E8321A] text-xs tracking-[0.12em] uppercase mb-4">{g.group}</h3>
                  <ul className="space-y-2">
                    {g.items.map(item => (
                      <li key={item} className="font-sans text-sm text-[#F0EBE0] flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-[#8A8A7A] flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section id="experience" className="border-t border-[rgba(240,235,224,0.08)]">
        <div className="max-w-6xl mx-auto px-6 py-24 lg:py-32">
          <div ref={experience.ref} className={`transition-all duration-700 ${experience.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-4">
                <SectionLabel>Kinh nghiệm</SectionLabel>
                <h2 className="font-display text-4xl lg:text-5xl font-bold mt-4 leading-tight">Hành trình<br /><em>nghề nghiệp</em></h2>
              </div>
              <div className="lg:col-span-8 relative">
                {/* Timeline line */}
                <div className="absolute left-0 top-2 bottom-2 w-px bg-[rgba(240,235,224,0.08)]" />
                <div className="space-y-10">
                  {EXPERIENCE.map((e, i) => (
                    <div key={i} className="pl-8 relative">
                      <div className="absolute left-0 top-2 w-2 h-2 rounded-full bg-[#E8321A] -translate-x-[3px]" />
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                        <div>
                          <h3 className="font-display font-bold text-xl text-[#F0EBE0]">{e.role}</h3>
                          <div className="font-sans text-sm text-[#8A8A7A] mt-0.5">{e.company}</div>
                        </div>
                        <span className="font-sans text-xs text-[#E8321A] tracking-wide border border-[rgba(232,50,26,0.3)] px-2 py-0.5 whitespace-nowrap">{e.period}</span>
                      </div>
                      <p className="font-sans text-[#8A8A7A] text-sm leading-relaxed">{e.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="border-t border-[rgba(240,235,224,0.08)] bg-[#161616]">
        <div className="max-w-6xl mx-auto px-6 py-24 lg:py-32">
          <div ref={contact.ref} className={`transition-all duration-700 ${contact.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div>
                <SectionLabel>Liên hệ</SectionLabel>
                <h2 className="font-display text-4xl lg:text-5xl font-bold mt-4 mb-6 leading-tight">
                  Hãy cùng nhau<br />tạo ra điều<br /><em className="text-[#E8321A]">ý nghĩa</em>
                </h2>
                <p className="font-sans text-[#8A8A7A] leading-loose mb-8 max-w-sm">
                  Tôi luôn sẵn sàng lắng nghe về các cơ hội mới, hợp tác dự án, hoặc đơn giản chỉ là một cuộc trò chuyện về truyền thông.
                </p>
                <div className="space-y-3">
                  {[
                    { label: 'Email', val: 'giahungham06@gmail.com' },
                    { label: 'Portfolio', val: 'porfolio1-nine.vercel.app' },
                    { label: 'Social 01', val: 'https://acesse.one/v5zr3s4' },
                    { label: 'Social 02', val: 'https://acesse.one/4um912s' },
                  ].map(c => (
                    <div key={c.label} className="flex items-center gap-3 font-sans text-sm">
                      <span className="text-[#E8321A] text-[10px] tracking-widest uppercase w-16 flex-shrink-0">{c.label}</span>
                      <span className="text-[#F0EBE0] break-all">{c.val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact form */}
              <ContactForm />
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
    </div>
  )
}

function ProjectCard({ project: p, index }: { project: typeof PROJECTS[0]; index: number }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      className="group relative overflow-hidden border border-[rgba(240,235,224,0.08)] cursor-pointer transition-all duration-300 hover:border-[rgba(232,50,26,0.3)]"
      style={{ animationDelay: `${index * 0.1}s` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden" style={{ backgroundColor: p.color }}>
        <img
          src={p.img}
          alt={p.alt}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/80 to-transparent" />
        <div className="absolute top-4 right-4 text-[10px] font-sans tracking-widest uppercase text-[#F0EBE0]/60 border border-[rgba(240,235,224,0.2)] px-2 py-0.5">
          {p.year}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="text-[10px] font-sans tracking-[0.14em] uppercase text-[#E8321A] mb-2">{p.category}</div>
        <h3 className="font-display text-xl font-bold text-[#F0EBE0] leading-snug mb-3">{p.title}</h3>
        <p className="font-sans text-[#8A8A7A] text-sm leading-relaxed mb-4">{p.desc}</p>
        <div className="flex flex-wrap gap-2">
          {p.tags.map(t => (
            <span key={t} className="font-sans text-[10px] tracking-wide px-2 py-1 border border-[rgba(240,235,224,0.10)] text-[#8A8A7A]">{t}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  if (sent) {
    return (
      <div className="border border-[rgba(240,235,224,0.10)] p-8 flex flex-col items-center justify-center min-h-64 text-center">
        <div className="text-3xl mb-4">✓</div>
        <h3 className="font-display text-2xl font-bold mb-2">Đã gửi!</h3>
        <p className="font-sans text-[#8A8A7A] text-sm">Cảm ơn bạn đã liên hệ. Tôi sẽ phản hồi trong 24 giờ.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {[
        { id: 'name', label: 'Họ tên', placeholder: 'Nguyễn Văn A', type: 'text' },
        { id: 'email', label: 'Email', placeholder: 'email@company.com', type: 'email' },
      ].map(f => (
        <div key={f.id}>
          <label className="block text-[10px] font-sans tracking-[0.14em] uppercase text-[#8A8A7A] mb-2">{f.label}</label>
          <input
            type={f.type}
            placeholder={f.placeholder}
            value={form[f.id as 'name' | 'email']}
            onChange={e => setForm(v => ({ ...v, [f.id]: e.target.value }))}
            required
            className="w-full bg-transparent border border-[rgba(240,235,224,0.12)] px-4 py-3 font-sans text-sm text-[#F0EBE0] placeholder-[#8A8A7A]/50 focus:outline-none focus:border-[#E8321A] transition-colors duration-200"
          />
        </div>
      ))}
      <div>
        <label className="block text-[10px] font-sans tracking-[0.14em] uppercase text-[#8A8A7A] mb-2">Tin nhắn</label>
        <textarea
          rows={4}
          placeholder="Mô tả ngắn về dự án hoặc cơ hội hợp tác..."
          value={form.message}
          onChange={e => setForm(v => ({ ...v, message: e.target.value }))}
          required
          className="w-full bg-transparent border border-[rgba(240,235,224,0.12)] px-4 py-3 font-sans text-sm text-[#F0EBE0] placeholder-[#8A8A7A]/50 focus:outline-none focus:border-[#E8321A] transition-colors duration-200 resize-none"
        />
      </div>
      <button
        type="submit"
        className="w-full py-3 bg-[#E8321A] text-[#F0EBE0] font-sans font-medium text-sm hover:bg-[#cc2a15] transition-colors duration-200"
      >
        Gửi tin nhắn →
      </button>
    </form>
  )
}
