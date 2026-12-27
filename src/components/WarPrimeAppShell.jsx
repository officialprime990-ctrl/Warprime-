function Icon({name,size=20}) {
  const paths = {
    home: <><path d="m3 10 9-7 9 7"/><path d="M5 9v11h14V9"/><path d="M9 20v-6h6v6"/></>,
    play: <><path d="m8 5 12 7-12 7z"/></>,
    film: <><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4m-4 6h4m10-6h4m-4 6h4"/></>,
    book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22z"/><path d="M4 5.5v14A2.5 2.5 0 0 1 6.5 17H20"/></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
    search: <><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></>,
    spark: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z"/></>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
    menu: <><path d="M4 6h16M4 12h16M4 18h16"/></>,
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

const links = [
  {href:"/",label:"Home",icon:"home"},
  {href:"/videos",label:"Videos",icon:"play"},
  {href:"/films",label:"Films",icon:"film"},
  {href:"/stories",label:"Stories",icon:"book"},
  {href:"/community",label:"Community",icon:"users"},
  {href:"/qcreate/discover",label:"QCreate Studio",icon:"spark"},
  {href:"/ideas",label:"Idea Workshop",icon:"spark"},
];

export default function WarPrimeAppShell({children,active="home"}) {
  return <div className="wp-app-shell">
    <header className="wp-topbar">
      <a className="wp-brand" href="/" aria-label="WarPrime home"><span className="wp-brand-mark">W</span><span>WarPrime</span><small>MEDIA</small></a>
      <form className="wp-search" action="/search" role="search">
        <label className="wp-sr-only" htmlFor="wp-search-input">Search WarPrime</label>
        <input id="wp-search-input" name="q" type="search" placeholder="Search films, stories and videos" />
        <button type="submit" aria-label="Search"><Icon name="search"/></button>
      </form>
      <div className="wp-top-actions"><a className="wp-create-link" href="/qcreate/discover"><Icon name="spark" size={17}/><span>Create</span></a><a className="wp-profile-link" href="/about" aria-label="About WarPrime"><Icon name="user"/></a></div>
    </header>
    <div className="wp-app-frame">
      <aside className="wp-sidebar" aria-label="Main navigation">
        <p className="wp-sidebar-label">YOUR SPACE</p>
        {links.map(item=><a key={item.href} href={item.href} className={active===item.label.toLowerCase()?"active":""} aria-current={active===item.label.toLowerCase()?"page":undefined}><Icon name={item.icon}/><span>{item.label}</span></a>)}
        <div className="wp-sidebar-rule"/>
        <p className="wp-sidebar-label">MORE</p>
        <a href="/updates"><Icon name="search"/><span>Discover</span></a>
        <a href="/faq"><Icon name="book"/><span>Help & FAQ</span></a>
        <div className="wp-sidebar-note"><strong>WARPRIME MEDIA</strong><span>Stories that stay with you.</span></div>
      </aside>
      <div className="wp-app-content">{children}</div>
      {active === "home" && <aside className="wp-discovery-rail" aria-label="Discover WarPrime">
        <section className="wp-rail-card wp-rail-trends">
          <p className="wp-rail-kicker">EXPLORE WARPRIME</p><h2>What’s happening</h2>
          <a href="/films/swarm"><span>WARPRIME ORIGINAL</span><strong>SWARM</strong><small>Every butterfly is someone he couldn't bring home.</small></a>
          <a href="/films#the-last-enemy"><span>FILM SERIES</span><strong>The Last Enemy</strong><small>A soldier branded a traitor.</small></a>
          <a href="/stories/my-name-is-emotions"><span>STORY LAB</span><strong>My Name Is Emotions</strong><small>An original emotional-fantasy story.</small></a>
          <a href="/updates"><span>WAR HISTORY</span><strong>Latest history stories</strong><small>Short stories with sources.</small></a>
        </section>
        <section className="wp-rail-card wp-rail-create"><p className="wp-rail-kicker">MAKE SOMETHING</p><h3>Have a story idea?</h3><p>Turn a starting idea into scenes, dialogue and a storyboard.</p><a className="wp-rail-cta" href="/qcreate/discover">OPEN QCREATE <span>↗</span></a></section>
        <section className="wp-rail-card wp-rail-social"><p className="wp-rail-kicker">FOLLOW THE WORK</p>
          <a href="https://x.com/warprimeai" target="_blank" rel="noopener noreferrer">X <span>@warprimeai ↗</span></a>
          <a href="https://www.tiktok.com/@warprimeai" target="_blank" rel="noopener noreferrer">TikTok <span>@warprimeai ↗</span></a>
          <a href="https://medium.com/@warprime" target="_blank" rel="noopener noreferrer">Medium <span>@warprime ↗</span></a>
          <a href="mailto:officialprime990@gmail.com">Contact <span>Collaborate ↗</span></a>
        </section><p className="wp-rail-foot">© 2026 WarPrime Media and Films · Nigeria</p>
      </aside>}
    </div>
    <nav className="wp-mobile-nav" aria-label="Mobile navigation">
      {links.slice(0,5).map(item=><a key={item.href} href={item.href} className={active===item.label.toLowerCase()?"active":""}><Icon name={item.icon} size={19}/><span>{item.label}</span></a>)}
    </nav>
  </div>;
}
