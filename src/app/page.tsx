import { ThemeToggle } from "@/components/theme-toggle";

const categories = [
  { number: "01", name: "Productivity", detail: "Plan, write, organize, and get things done." },
  { number: "02", name: "Design & Creativity", detail: "Create graphics, interfaces, images, and media." },
  { number: "03", name: "Development", detail: "Build, test, ship, and maintain software." },
  { number: "04", name: "Privacy & Security", detail: "Protect your data, identity, and devices." },
  { number: "05", name: "Learning & Research", detail: "Explore knowledge, science, and new skills." },
  { number: "06", name: "Everyday Utilities", detail: "Small tools that make everyday work easier." },
];

const principles = [
  { number: "01", title: "Know what free means", description: "Clear labels for open-source, freeware, and freemium software—without hiding important limits." },
  { number: "02", title: "Go to the source", description: "Official websites and download destinations. No mystery installers or unauthorized mirrors." },
  { number: "03", title: "Built with the community", description: "An open project shaped by contributors, careful research, and transparent decisions." },
];

function ArrowIcon() {
  return <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4"><path d="M4.167 10h11.666M10 4.167 15.833 10 10 15.833" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="/" aria-label="FreeApps home"><span className="brand-mark" aria-hidden="true">f.</span><span>freeapps<span className="brand-period">.</span></span></a>
        <nav className="desktop-nav" aria-label="Main navigation"><a href="#categories">Explore</a><a href="#principles">Our approach</a><a href="#community">Community</a></nav>
        <div className="header-actions"><ThemeToggle /><a className="header-cta" href="https://github.com/Wenodh/FreeApps" target="_blank" rel="noreferrer">View on GitHub <ArrowIcon /></a></div>
      </header>

      <section className="hero page-wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> AN OPEN COMMUNITY PROJECT</div>
          <h1>Good software.<br /><span>Without the price tag.</span></h1>
          <p className="hero-description">Discover useful free and open-source applications, understand what you’re getting, and find the right tools for the way you work.</p>
          <div className="hero-actions"><a className="button button-primary" href="#categories">Explore the vision <ArrowIcon /></a><a className="button button-secondary" href="https://github.com/Wenodh/FreeApps" target="_blank" rel="noreferrer">Contribute on GitHub</a></div>
          <div className="hero-note"><span className="note-icon" aria-hidden="true">✳</span>No account required. No paid services. Built in the open.</div>
        </div>
        <div className="hero-art" aria-label="Illustration representing a collection of software tools">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="art-center"><span>f.</span><small>FIND YOUR<br />NEXT TOOL</small></div>
          <div className="art-tile tile-one"><span>✳</span><small>CREATE</small></div><div className="art-tile tile-two"><span>⌘</span><small>BUILD</small></div><div className="art-tile tile-three"><span>◫</span><small>ORGANIZE</small></div><div className="art-tile tile-four"><span>↗</span><small>DISCOVER</small></div>
          <div className="art-spark spark-one">✳</div><div className="art-spark spark-two">✦</div>
        </div>
      </section>

      <section className="project-strip"><div className="page-wrap strip-inner">
        <div><strong>75</strong><span>apps to verify<br />for the first release</span></div>
        <div><strong>25</strong><span>useful software<br />categories</span></div>
        <div><strong>03</strong><span>platforms in the<br />initial release plan</span></div>
        <div className="strip-status"><span className="status-dot" /><span>EARLY DEVELOPMENT<br /><b>Help us shape it</b></span></div>
      </div></section>

      <section className="section page-wrap" id="categories">
        <div className="section-heading"><div><div className="eyebrow">A PLACE TO START</div><h2>Tools for every kind<br />of curious mind.</h2></div><p>From everyday essentials to specialist tools, we’re building a catalog that helps you find software that fits your needs and your values.</p></div>
        <div className="category-grid">{categories.map((category) => <article className="category-card" key={category.number}><span className="category-number">{category.number}</span><h3>{category.name}</h3><p>{category.detail}</p><span className="category-arrow" aria-hidden="true"><ArrowIcon /></span></article>)}</div>
        <p className="section-footnote">These are starting points for the planned 25-category catalog. Individual listings will be added after verification.</p>
      </section>

      <section className="approach-section" id="principles"><div className="page-wrap approach-layout">
        <div><div className="eyebrow">OUR PROMISE</div><h2>Free should be<br />easy to understand.</h2><p className="approach-intro">“Free” can mean different things. We want to make those differences clear, so you can choose with confidence.</p></div>
        <div className="principle-list">{principles.map((item) => <article className="principle" key={item.number}><span>{item.number}</span><div><h3>{item.title}</h3><p>{item.description}</p></div></article>)}</div>
      </div></section>

      <section className="community-section page-wrap" id="community"><div className="community-card">
        <div className="community-copy"><div className="eyebrow">BUILT IN THE OPEN</div><h2>A better software<br />directory takes a community.</h2><p>Have an idea, found a great tool, or want to help build something useful? Join us from the beginning.</p><a className="button button-light" href="https://github.com/Wenodh/FreeApps" target="_blank" rel="noreferrer">Explore the repository <ArrowIcon /></a></div>
        <div className="community-mark" aria-hidden="true"><span>f.</span><i>✳</i></div>
      </div></section>

      <footer className="site-footer page-wrap">
        <a className="brand footer-brand" href="/"><span className="brand-mark">f.</span><span>freeapps<span className="brand-period">.</span></span></a><p>Discover. Access. Download.</p>
        <div><a href="https://github.com/Wenodh/FreeApps" target="_blank" rel="noreferrer">GitHub</a><a href="https://github.com/Wenodh/FreeApps/blob/main/CONTRIBUTING.md" target="_blank" rel="noreferrer">Contributing</a><a href="https://github.com/Wenodh/FreeApps/blob/main/README.md" target="_blank" rel="noreferrer">About</a></div>
        <small>Open project · Made for curious minds.</small>
      </footer>
    </main>
  );
}
