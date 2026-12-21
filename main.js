import './style.css'

const menu = [
  { type: 'Small plates', name: 'Charred courgette & labneh', detail: 'Preserved lemon, mint oil, toasted seeds', price: '₹420' },
  { type: 'Small plates', name: 'Ember prawns', detail: 'Smoked tomato, chilli, coriander', price: '₹680' },
  { type: 'Mains', name: 'Olive-roasted chicken', detail: 'Green olives, herbs, saffron rice', price: '₹920' },
  { type: 'Mains', name: 'Garden grain bowl', detail: 'Seasonal vegetables, tahini, sumac', price: '₹620' },
]

const packages = [
  { name: 'Essential', price: '$800', detail: 'A polished customer-facing website for a business ready to look professional online.', features: ['Up to 5 responsive pages', 'Services or menu, gallery, reviews', 'Location, hours, WhatsApp/call buttons', 'Enquiry form and one revision'] },
  { name: 'Growth', price: '$1,300', detail: 'Our recommended package for businesses that want a website that helps turn visits into bookings.', features: ['Everything in Essential', 'Booking or appointment integration', 'Payment or package-purchase link', 'Basic SEO, analytics, and two revisions'], featured: true },
  { name: 'Signature', price: '$2,000', detail: 'A more customised experience for businesses ready for stronger operations and automation.', features: ['Everything in Growth', 'Custom booking and payment flow', 'Notifications and enquiry tracking', 'Dashboard-ready structure and three revisions'] },
]

const app = document.querySelector('#app')
app.innerHTML = `
  <header class="header"><a href="#home" class="logo"><span>EO</span> EMBER <i>&</i> OLIVE</a><nav><a href="#menu">Menu</a><a href="#packages">Packages</a><a href="#story">Our story</a><a href="#visit">Visit</a><a class="header-book" href="#book">Book a table ↗</a></nav><button class="menu-toggle" aria-label="Open navigation">Menu</button></header>
  <main>
    <section id="home" class="hero"><div class="hero-content"><p class="eyebrow">Modern neighbourhood dining · New Delhi</p><h1>Good food,<br /><em>slowly</em> made.</h1><p class="hero-copy">Seasonal plates, warm light, and an open kitchen where familiar ingredients take their time.</p><div class="actions"><a class="button button-dark" href="#book">Reserve a table <span>↗</span></a><a class="link" href="#menu">Explore the menu ↓</a></div></div><div class="hero-art"><div class="dish"><div class="dish-inner"></div></div><div class="art-note">OPEN TUE—SUN<br />12 PM — 11 PM</div><span class="art-label">A TABLE<br />WORTH<br /><em>taking</em></span></div></section>
    <section id="story" class="story section"><div class="section-tag">01 / The place</div><div class="story-grid"><h2>A little <em>earth</em><br />on every plate.</h2><div><p>Ember & Olive is a warm, ingredient-led kitchen built around the simple pleasure of eating well together.</p><p class="muted">Our menu changes with the market. The room stays relaxed. Come for a quick lunch, stay for the last glass.</p><a class="link" href="#visit">Get to know us →</a></div></div></section>
    <section id="menu" class="menu-section"><div class="section"><div class="section-tag">02 / From the kitchen</div><div class="menu-heading"><h2>Made for<br /><em>sharing.</em></h2><p>Our current favourites. Menus change with the season.</p></div><div class="menu-list">${menu.map((item) => `<article class="menu-item"><div><small>${item.type}</small><h3>${item.name}</h3><p>${item.detail}</p></div><strong>${item.price}</strong></article>`).join('')}</div><a class="button button-light" href="#book">View full menu <span>↗</span></a></div></section>
    <section id="visit" class="visit section"><div class="visit-card"><div class="section-tag">03 / Come by</div><h2>Make it a<br /><em>long lunch.</em></h2><p>14 Green Park Lane<br />New Delhi, 110016</p><p class="muted">Tuesday–Sunday<br />12:00 PM–11:00 PM</p><a class="link" href="#book">Get directions →</a></div><div class="visit-photo"><span>THE ROOM<br />IS YOURS</span></div></section>
    <section id="packages" class="packages section"><div class="section-tag">04 / Website packages</div><div class="packages-heading"><h2>Choose your<br /><em>next step.</em></h2><p>Reusable website packages for restaurants, gyms, barbershops, and other local businesses. Domain, hosting, and third-party fees are separate.</p></div><div class="package-grid">${packages.map((item) => `<article class="package-card${item.featured ? ' featured' : ''}">${item.featured ? '<span class="recommended">Recommended</span>' : ''}<small>${item.name}</small><h3>${item.price}</h3><p>${item.detail}</p><ul>${item.features.map((feature) => `<li>${feature}</li>`).join('')}</ul><a class="link" href="#book">Discuss this package →</a></article>`).join('')}</div></section>
    <section id="book" class="booking section"><div><div class="section-tag">05 / Reservations</div><h2>Save a seat<br /><em>for later.</em></h2><p class="booking-note">For groups of eight or more, please contact us directly.</p></div><form class="booking-form" onsubmit="return false"><label>Name<input placeholder="Your name" /></label><label>Date and time<input placeholder="Choose a date and time" /></label><label>Guests<select><option>2 guests</option><option>3 guests</option><option>4 guests</option><option>5+ guests</option></select></label><button class="button button-light" type="submit">Request a table <span>↗</span></button><small>Demo form — connect to a booking service for live reservations.</small></form></section>
  </main>
  <footer class="footer"><a href="#home" class="logo"><span>EO</span> EMBER <i>&</i> OLIVE</a><p>Local Business Growth Website Demo</p><p>© 2026 · Built for your brand</p></footer>
`

document.querySelector('.menu-toggle').addEventListener('click', () => document.querySelector('nav').classList.toggle('open'))
