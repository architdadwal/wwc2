const WA = '919999999999'
const ASSETS = '/assets/'
const reviewUrl = 'https://maps.app.goo.gl/1TqPAYr9scKQxD6K6'
const waLink = (message) => `https://wa.me/${WA}?text=${encodeURIComponent(message)}`

function Header() {
  return (
    <>
      <div className="utility"><span>Uttarakhand, India · Ramganga & Kali rivers</span><span>Locally guided · Catch and release</span></div>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Wild Water Creek home">
          <img src={`${ASSETS}IMG_5044_20261127_220302_0000.png`} alt="" />
          <span>WWC<span className="wordmark-slash">/</span><small>RIVER OPERATIONS</small></span>
        </a>
        <nav aria-label="Main navigation"><a href="#trips">Fishing trips</a><a href="#basecamps">Base camps</a><a href="#ethos">Our approach</a></nav>
        <a className="header-cta" href={waLink('Hi! I’d like to plan a fishing trip with Wild Water Creek.')}>Enquire now <span>↗</span></a>
      </header>
    </>
  )
}

function App() {
  return (
    <>
      <Header />
      <main>
        <section className="hero" id="home">
          <img className="hero-image" src={`${ASSETS}goonch3.webp`} alt="Angler and guide with a goonch beside the river" />
          <div className="hero-shade" />
          <div className="hero-copy">
            <p className="eyebrow">Wild Water Creek · Field operations</p>
            <h1>Chase the<br /><em>river giants.</em></h1>
            <p className="hero-description">Golden Mahseer. Goonch. Big water and the guides who know it best.</p>
            <div className="hero-actions"><a className="button" href="#trips">View fishing trips <span>→</span></a><span>Catch · Learn · Release</span></div>
          </div>
          <span className="hero-index">29° 58′ N <i>·</i> 79° 14′ E</span>
        </section>

        <section className="ticker" aria-label="Our approach"><div><span>On the river</span><b>Local guides</b><i>✳</i><b>Two base camps</b><i>✳</i><b>Responsible angling</b><i>✳</i><b>Trips built around you</b></div></section>

        <section className="trips section" id="trips">
          <div className="section-heading"><div><p className="eyebrow">Pick your pursuit</p><h2>Make it a story<br />worth telling.</h2></div><a href={waLink('Hi! I’d like to discuss a custom fishing trip at Wild Water Creek.')}>Ask about a custom trip ↗</a></div>
          <div className="trip-grid">
            <a className="trip-card" href={waLink('Hi! I’m interested in a Goonch expedition at Wild Water Creek.')}>
              <div className="trip-image"><img src={`${ASSETS}goonch.webp`} alt="Goonch fishing in Uttarakhand" loading="lazy" /><span>01</span></div>
              <div className="trip-body"><small>Fishing · 3–5 days</small><h3>Goonch Expedition</h3><p>A big-water expedition for the legendary river giant, guided from the Pancheshwar camp.</p><b>Trip details <i>↗</i></b></div>
            </a>
            <a className="trip-card" href={waLink('Hi! I’m interested in a Golden Mahseer trip at Wild Water Creek.')}>
              <div className="trip-image"><img src={`${ASSETS}mahseer.webp`} alt="Golden Mahseer in a Himalayan river" loading="lazy" /><span>02</span></div>
              <div className="trip-body"><small>Fishing · 2–3 days</small><h3>Golden Mahseer</h3><p>Read the pools, find the current seams and fish the clear water with a local guide.</p><b>Trip details <i>↗</i></b></div>
            </a>
            <a className="trip-card" href={waLink('Hi! I’m interested in planning a guided angling day at Wild Water Creek.')}>
              <div className="trip-image"><img src={`${ASSETS}bhill.webp`} alt="Quiet river landscape at the camp" loading="lazy" /><span>03</span></div>
              <div className="trip-body"><small>Guided angling · 1 day</small><h3>First Cast</h3><p>Learn the water and the basics with a guide at your side. Beginner-friendly by design.</p><b>Trip details <i>↗</i></b></div>
            </a>
          </div>
        </section>

        <section className="basecamp" id="basecamps">
          <div className="basecamp-content">
            <p className="eyebrow">Your base, your river</p><h2>Two camps.<br />Different water.</h2>
            <p>Settle into a riverside camp and let local knowledge lead the way—from the first cast to the last light.</p>
            <a href={waLink('Hi! Help me choose between the Bhikiyasain and Pancheshwar camps.')}>Find your base camp ↗</a>
          </div>
          <div className="basecamp-image"><img src={`${ASSETS}panch.webp`} alt="Wild Water Creek camp beside the river at Pancheshwar" loading="lazy" /><span>Pancheshwar · Kali–Saryu confluence</span><img className="basecamp-inset" src={`${ASSETS}bhill.webp`} alt="The riverside camp at Bhikiyasain" loading="lazy" /></div>
        </section>

        <section className="ethos section" id="ethos">
          <p className="eyebrow">The work behind a good day</p><h2>Local knowledge.<br /><em>River-first choices.</em></h2>
          <div className="ethos-grid">
            <article><span>01 / GUIDES</span><h3>Read the water</h3><p>Guides who know the pools, current and trails—and how conditions change through the season.</p></article>
            <article><span>02 / HANDLING</span><h3>Respect the fish</h3><p>We encourage careful catch and release, with the right handling taught on the bank.</p></article>
            <article><span>03 / CONDITIONS</span><h3>Know when to pause</h3><p>Plans follow river conditions. Your guide puts safe water and sound footing first.</p></article>
          </div>
        </section>

        <section className="field-note">
          <img src={`${ASSETS}mahseer.webp`} alt="Golden Mahseer in the water" loading="lazy" />
          <div><p className="eyebrow">Field note · Golden Mahseer</p><h2>Earn the moment.<br /><em>Release the legend.</em></h2><p>Stay calm, keep the fish in the water and listen to your guide. The best photo is the one followed by a strong swim back into the current.</p><a href={waLink('Hi! Tell me more about responsible Golden Mahseer fishing.')}>Our approach to angling ↗</a></div>
        </section>

        <section className="review-section">
          <p className="eyebrow">From the riverbank</p><h2>Words from the people<br />who made the journey.</h2>
          <article className="review-card">
            <div className="review-top"><span className="review-avatar">M</span><div><strong>Mathys Muller</strong><small>Bhikiyasain · Google review</small></div><span className="stars" aria-label="5 out of 5 stars">★★★★★</span></div>
            <blockquote>“Wild Water Creek Bhikiyasen was by far the best experience I have ever had.”</blockquote>
            <a href={reviewUrl} target="_blank" rel="noreferrer">Read the review on Google ↗</a>
          </article>
          <small className="review-note">Guest review excerpt shared for preview purposes. Read the original review on Google.</small>
        </section>

        <section className="closing">
          <img src={`${ASSETS}goonch3.webp`} alt="A river fishing expedition in Uttarakhand" loading="lazy" />
          <div><p className="eyebrow">The water is calling</p><h2>Let’s plan your<br />next expedition.</h2><a className="button" href={waLink('Hi! I’d like to plan my next fishing expedition with Wild Water Creek.')}>Talk to a river guide <span>→</span></a></div>
        </section>
      </main>
      <footer className="footer">
        <a className="wordmark" href="#home"><img src={`${ASSETS}IMG_5044_20261127_220302_0000.png`} alt="" /><span>WWC<span className="wordmark-slash">/</span><small>RIVER OPERATIONS</small></span></a>
        <p>Fishing trips and guided expeditions in Uttarakhand.</p>
        <div className="footer-links"><a href="https://www.instagram.com/wildwatercreek/" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://www.facebook.com/wildwatercreek/" target="_blank" rel="noreferrer">Facebook ↗</a><a href="https://www.tripadvisor.com/Search?q=Wild%20Water%20Creek%20Uttarakhand" target="_blank" rel="noreferrer">Tripadvisor ↗</a></div>
        <small>© 2026 Wild Water Creek</small>
      </footer>
    </>
  )
}

export default App
