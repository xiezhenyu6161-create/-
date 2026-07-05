import { useEffect, useState } from 'react';
import {
  contacts,
  experienceMetrics,
  experiences,
  heroMetrics,
  navItems,
  profileFacts,
  projects,
  strengths,
  toolGroups
} from './data';
import ClickSpark from './components/ClickSpark';
import { BorderGlow } from './components/BorderGlow';
import Lightfall from './components/Lightfall';
import MagicBento from './components/MagicBento';
import TextType from './components/TextType';

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h11M11 5l5 5-5 5" />
    </svg>
  );
}

function SectionHeading({ index, label, title, text }) {
  return (
    <div className="section-heading">
      <div className="section-heading__meta">
        <span>{index}</span>
        <span>{label}</span>
      </div>
      <div className="section-heading__copy">
        <h2>{title}</h2>
        {text && <p>{text}</p>}
      </div>
    </div>
  );
}

function ProjectProof({ project }) {
  return (
    <figure className="project-proof">
      <img src={project.image} alt={project.imageAlt} loading="lazy" />
      <figcaption>
        <span>PROJECT EVIDENCE</span>
        <strong>{project.evidence}</strong>
      </figcaption>
    </figure>
  );
}

function ContactItem({ contact }) {
  return (
    <BorderGlow
      as="a"
      className="contact-link"
      href={contact.href}
      target={contact.external ? '_blank' : undefined}
      rel={contact.external ? 'noreferrer' : undefined}
      borderRadius={18}
      backgroundColor="#090e14"
    >
      <span>{contact.label}</span>
      <strong>{contact.value}</strong>
      <ArrowIcon />
    </BorderGlow>
  );
}

function Navigation({ floating = false }) {
  return (
    <nav
      className={`topbar ${floating ? 'topbar--floating' : ''}`}
      aria-label={floating ? '悬浮导航' : '主导航'}
    >
      <a className="brand" href="#hero" aria-label="谢振宇作品集首页">
        <span className="brand__mark">XZ</span>
        <span className="brand__copy">
          <strong>谢振宇</strong>
          <small>AI内容运营作品集</small>
        </span>
      </a>

      <div className="nav-links">
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </div>

      <a className="nav-contact" href="#contact">
        联系我
        <ArrowIcon />
      </a>
    </nav>
  );
}

function App() {
  const [showFloatingNav, setShowFloatingNav] = useState(false);

  useEffect(() => {
    let frameId;

    const updateFloatingNav = () => {
      const hero = document.querySelector('.hero');
      const threshold = hero ? hero.offsetHeight - 90 : window.innerHeight;
      setShowFloatingNav(window.scrollY >= threshold);
      frameId = undefined;
    };

    const handleScroll = () => {
      if (!frameId) frameId = requestAnimationFrame(updateFloatingNav);
    };

    updateFloatingNav();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <ClickSpark
      sparkColor="#76c7e7"
      sparkSize={11}
      sparkRadius={22}
      sparkCount={8}
      duration={420}
    >
      <div className="page-shell">
      <div className="page-noise" aria-hidden="true" />
      {showFloatingNav && <Navigation floating />}

      <header className="hero" id="hero">
        <video
          className="hero__video"
          autoPlay
          loop
          muted
          playsInline
          poster="/signal-poster.svg"
          aria-hidden="true"
        >
          <source src="/signal-loop.mp4" type="video/mp4" />
        </video>
        <Lightfall
          className="hero__lightfall"
          colors={['#76c7e7', '#a4e0c2', '#315f72']}
          backgroundColor="#103546"
          speed={0.42}
          streakCount={5}
          streakWidth={0.95}
          streakLength={1.6}
          glow={0.78}
          density={0.58}
          twinkle={0.52}
          zoom={3.1}
          backgroundGlow={0.4}
          opacity={0.78}
          mouseInteraction
          mouseStrength={0.42}
          mouseRadius={0.82}
          mouseDampening={0.18}
          mixBlendMode="screen"
          dpr={1.25}
        />
        <div className="hero__shade" aria-hidden="true" />

        <div className="container hero__inner">
          <Navigation />

          <div className="hero__layout">
            <div className="hero__main">
              <div className="hero__eyebrow">
                <span>AI CONTENT OPERATOR</span>
                <i />
                <span>BEIJING · 2026</span>
              </div>
              <h1 aria-label="会AI的内容编导 把知识IP内容 做成增长闭环">
                <TextType
                  as="span"
                  className="hero__typed-line hero__typed-line--one"
                  text="会AI的内容编导"
                  typingSpeed={56}
                  initialDelay={180}
                  loop={false}
                  showCursor={false}
                  aria-hidden="true"
                />
                <TextType
                  as="span"
                  className="hero__typed-line hero__typed-line--two"
                  text="把知识IP内容"
                  typingSpeed={52}
                  initialDelay={650}
                  loop={false}
                  showCursor={false}
                  aria-hidden="true"
                />
                <TextType
                  as="em"
                  className="hero__typed-line hero__typed-line--three"
                  text="做成增长闭环"
                  typingSpeed={55}
                  initialDelay={1250}
                  loop={false}
                  showCursor
                  hideCursorOnComplete
                  cursorCharacter=""
                  cursorClassName="hero__typing-cursor"
                  cursorBlinkDuration={0.55}
                  aria-hidden="true"
                />
              </h1>
              <p className="hero__description">
                2年知识IP内容编导与AI辅助生产经验，主导112条原创短视频，
                参与完成及复核136条长视频切片，覆盖抖音、小红书与视频号。
              </p>
              <div className="hero__actions">
                <a className="button button--primary" href="#projects">
                  查看精选项目
                  <ArrowIcon />
                </a>
                <a className="button button--ghost" href="#experience">
                  了解我的经历
                </a>
              </div>
            </div>

            <div className="hero__metrics">
              {heroMetrics.map((metric) => (
                <BorderGlow
                  as="article"
                  className="hero-metric-card"
                  key={metric.label}
                  borderRadius={20}
                  backgroundColor="#080d12"
                >
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </BorderGlow>
              ))}
            </div>
          </div>
        </div>

        <a className="scroll-cue" href="#experience" aria-label="向下查看个人经历">
          <span>SCROLL</span>
          <i />
        </a>
      </header>

      <main>
        <section className="section experience" id="experience">
          <div className="container">
            <SectionHeading
              index="01"
              label="个人经历"
              title="既懂内容判断也能把AI真正接进工作"
              text="从选题、脚本、拍摄、剪辑到多平台分发和复盘，我能把内容判断与AI工作流接进完整生产链路。"
            />

            <div className="experience__grid">
              <aside className="profile-summary">
                <BorderGlow
                  className="profile-summary__portrait-glow"
                  borderRadius={28}
                  backgroundColor="#0b0f14"
                >
                  <div className="profile-summary__portrait">
                    <img
                      className="profile-photo"
                      src="/images/xie-zhenyu-profile.webp"
                      alt="谢振宇个人照片"
                      loading="lazy"
                    />
                  </div>
                </BorderGlow>
                <div className="profile-summary__name">
                  <span>谢振宇／XIE ZHENYU</span>
                  <h3>AI内容运营编导</h3>
                </div>
                <p>
                  熟悉知识IP从选题判断、脚本撰写、拍摄执行、剪辑把控、多平台分发到数据复盘的完整闭环，也能独立搭建AI辅助内容生产工作流。
                </p>
                <div className="profile-summary__facts">
                  {profileFacts.map((fact) => (
                    <BorderGlow
                      className="profile-fact-card"
                      key={fact.label}
                      borderRadius={15}
                      backgroundColor="#0a1016"
                    >
                      <span>{fact.label}</span>
                      <strong>{fact.value}</strong>
                    </BorderGlow>
                  ))}
                </div>
                <div className="profile-summary__contacts">
                  <a href="tel:13062619706">13062619706</a>
                  <a href="mailto:2151785434@qq.com">2151785434@qq.com</a>
                </div>
              </aside>

              <div className="experience__content">
                <div className="experience-metrics">
                  {experienceMetrics.map((metric) => (
                    <BorderGlow
                      as="article"
                      className="experience-metric-card"
                      key={metric.label}
                      borderRadius={20}
                    >
                      <strong>{metric.value}</strong>
                      <span>{metric.label}</span>
                    </BorderGlow>
                  ))}
                </div>

                <div className="timeline">
                  {experiences.map((item) => (
                    <article className="timeline__item" key={`${item.type}-${item.title}`}>
                      <div className="timeline__rail" aria-hidden="true">
                        <span />
                      </div>
                      <div className="timeline__meta">
                        <span>{item.type}</span>
                        <strong>{item.period}</strong>
                      </div>
                      <div className="timeline__body">
                        <h3>{item.title}</h3>
                        <h4>{item.role}</h4>
                        <p>{item.description}</p>
                        <ul>
                          {item.details.map((detail) => (
                            <li key={detail}>{detail}</li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section projects" id="projects">
          <div className="container">
            <SectionHeading
              index="02"
              label="精选项目"
              title="让结果说话也把方法讲清楚"
              text="每张图片都是对应项目的真实工作佐证，并严格按照内容生产、竞品研究、口吻校准和数字人交付的顺序呈现。"
            />

            <div className="projects__list">
              {projects.map((project, index) => (
                <BorderGlow
                  as="article"
                  className={`project-card ${index % 2 === 1 ? 'project-card--reverse' : ''}`}
                  key={project.number}
                  borderRadius={32}
                >
                  <div className="project-card__content">
                    <div className="project-card__topline">
                      <span>{project.tag}</span>
                      <strong>{project.number}</strong>
                    </div>
                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>

                    <div className="project-card__metrics">
                      {project.metrics.map((metric) => (
                        <div key={metric.label}>
                          <strong>{metric.value}</strong>
                          <span>{metric.label}</span>
                        </div>
                      ))}
                    </div>

                    <ul className="project-card__highlights">
                      {project.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  </div>
                  <ProjectProof project={project} />
                </BorderGlow>
              ))}
            </div>
          </div>
        </section>

        <section className="section strengths" id="strengths">
          <div className="container">
            <SectionHeading
              index="03"
              label="个人优势"
              title="我的价值不止是会用AI"
              text="AI负责提效，我负责判断选题、把控表达、完成拍摄，并对最终上线结果负责。"
            />

            <MagicBento
              items={strengths}
              enableStars
              enableSpotlight
              enableBorderGlow
              enableTilt
              enableMagnetism
              clickEffect={false}
              spotlightRadius={360}
              particleCount={10}
              glowColor="118, 199, 231"
            />

            <BorderGlow
              className="tool-stack"
              borderRadius={28}
              backgroundColor="#090d12"
            >
              <div className="tool-stack__heading">
                <span>TOOL STACK</span>
                <strong>工具服务于内容不反过来</strong>
              </div>
              <div className="tool-stack__groups">
                {toolGroups.map((group) => (
                  <div key={group.label}>
                    <span>{group.label}</span>
                    <p>{group.value}</p>
                  </div>
                ))}
              </div>
            </BorderGlow>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="contact__orb contact__orb--one" aria-hidden="true" />
          <div className="contact__orb contact__orb--two" aria-hidden="true" />
          <div className="container contact__inner">
            <div className="contact__heading">
              <span>04／CONTACT</span>
              <h2>
                如果你在找一个
                <em>会AI的内容编导</em>
                我们可以直接聊
              </h2>
              <p>求职方向：AI内容运营编导／知识IP内容运营／自媒体运营编导</p>
              <a className="button button--primary button--large" href="mailto:2151785434@qq.com">
                发邮件联系我
                <ArrowIcon />
              </a>
            </div>

            <div className="contact__links">
              {contacts.map((contact) => (
                <ContactItem contact={contact} key={contact.label} />
              ))}
              <BorderGlow
                className="contact__location"
                borderRadius={18}
                backgroundColor="#090e14"
              >
                <span>现居</span>
                <strong>上海·浦东新区</strong>
                <i>AVAILABLE FOR OPPORTUNITIES</i>
              </BorderGlow>
            </div>
          </div>

          <footer className="footer container">
            <span>谢振宇｜AI内容运营作品集</span>
            <span>© 2026 XIE ZHENYU</span>
          </footer>
        </section>
      </main>
      </div>
    </ClickSpark>
  );
}

export default App;
