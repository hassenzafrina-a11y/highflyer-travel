// ─── SEED DATA ────────────────────────────────
const seedPosts = [
  {
    id: 'post-1',
    title: 'Top 10 Hidden Gems in Southeast Asia',
    slug: 'hidden-gems-southeast-asia',
    category: 'Destinations',
    tags: ['Southeast Asia', 'Adventure', 'Budget'],
    image: 'https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800&q=80',
    imageAlt: 'Lush green rice terraces surrounded by jungle and palm trees in Southeast Asia',
    excerpt: 'Beyond the tourist trail lies a world of breathtaking landscapes, ancient temples, and untouched beaches waiting to be discovered.',
    content: `<h2>Beyond the Beaten Path</h2>
<p>Southeast Asia is one of the world's most diverse travel destinations — and most travelers barely scratch the surface. While Bali, Bangkok, and Singapore draw millions, there are dozens of extraordinary places waiting just off the beaten path.</p>
<h3>1. Kampot, Cambodia</h3>
<p>A sleepy riverside town with French colonial architecture, pepper plantations, and a pace of life that feels like the world forgot to rush.</p>
<h3>2. Phong Nha, Vietnam</h3>
<p>Home to some of the world's largest caves, this UNESCO-listed national park is a spelunker's dream. Son Doong Cave alone can fit a 40-story building inside.</p>
<h3>3. Koh Lipe, Thailand</h3>
<p>Crystal-clear turquoise waters, pristine coral reefs, and none of the overcrowding of Phuket. This tiny island near the Malaysia border is paradise redefined.</p>
<p>At HighFlyer Travel, we specialise in crafting itineraries that take you beyond the postcard — <a href="contact.html" style="color:var(--navy);font-weight:600">contact us</a> to plan your Southeast Asian adventure.</p>`,
    author: 'Highflyer Travel',
    date: '2026-06-15',
    published: true
  },
  {
    id: 'post-2',
    title: 'Sri Lanka in 10 Days: The Ultimate Itinerary',
    slug: 'sri-lanka-10-days-itinerary',
    category: 'Sri Lanka',
    tags: ['Sri Lanka', 'Itinerary', 'Culture'],
    image: 'https://images.unsplash.com/photo-1612862862126-865765df2ded?w=800&q=80',
    imageAlt: 'Aerial view of Sigiriya Rock Fortress rising above the Sri Lankan jungle',
    excerpt: 'From ancient cities and misty highlands to wildlife safaris and golden beaches — here\'s how to make the most of 10 days in the Pearl of the Indian Ocean.',
    content: `<h2>The Pearl of the Indian Ocean</h2>
<p>Sri Lanka packs an extraordinary variety of experiences into a relatively compact island. Ten days is enough to taste its magic — but you'll leave wanting more.</p>
<h3>Days 1–2: Colombo</h3>
<p>Arrive in the vibrant capital. Explore Pettah market, the Dutch Hospital, and Galle Face Green. Sample street food and settle into the city's rhythm.</p>
<h3>Days 3–4: Cultural Triangle</h3>
<p>Head north to Sigiriya — the 5th-century rock fortress that rises 200 metres above the jungle. Nearby Dambulla Cave Temple is equally unmissable.</p>
<h3>Days 5–6: Kandy &amp; Tea Country</h3>
<p>The Temple of the Tooth, Peradeniya Botanical Gardens, and then up into the cloud-draped tea highlands of Nuwara Eliya.</p>
<h3>Days 7–8: Ella</h3>
<p>Nine Arch Bridge, Little Adam's Peak, and the world's most scenic train ride. Ella is the highlight for many visitors.</p>
<h3>Days 9–10: South Coast Beaches</h3>
<p>Wind down in Mirissa or Unawatuna. If you're lucky, spot blue whales on a morning boat trip.</p>`,
    author: 'Zafrina Hassen',
    date: '2026-06-10',
    published: true
  },
  {
    id: 'post-3',
    title: 'Essential Travel Tips for First-Time Flyers',
    slug: 'travel-tips-first-time-flyers',
    category: 'Travel Tips',
    tags: ['First Time', 'Flying', 'Tips'],
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80',
    imageAlt: 'Airplane wing viewed from window seat at golden hour above clouds',
    excerpt: 'Flying for the first time? Don\'t worry — with the right preparation, it\'s an experience you\'ll enjoy from the moment you step into the airport.',
    content: `<h2>Your First Flight, Made Easy</h2>
<p>There's a first time for everything — including flying. The airport can feel overwhelming at first, but once you know what to expect, it becomes second nature.</p>
<h3>Arrive Early</h3>
<p>For international flights, aim to arrive at least 3 hours before departure. This gives you time to check in, clear immigration and security, and find your gate without rushing.</p>
<h3>Pack Smart</h3>
<p>Keep liquids under 100ml in a clear bag for carry-on. Valuables, medication, and a change of clothes should always go in your cabin bag — not checked luggage.</p>
<h3>Download Your Airline App</h3>
<p>Most airlines let you check in online 24–48 hours before departure. You'll save time at the airport and can choose your seat in advance.</p>
<h3>What to Expect on Board</h3>
<p>Once airborne, relax. Flight attendants are there to help. Stay hydrated, move your legs occasionally on long flights, and set your watch to the destination timezone early.</p>
<p>Need help with bookings? Our team at <a href="contact.html" style="color:var(--navy);font-weight:600">HighFlyer Travel</a> is always ready to help make your journey seamless.</p>`,
    author: 'Fahad Fahir',
    date: '2026-05-28',
    published: true
  },
  {
    id: 'post-4',
    title: 'Exploring the Wonders of Japan',
    slug: 'exploring-japan',
    category: 'Destinations',
    tags: ['Japan', 'Asia', 'Culture'],
    image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&q=80',
    imageAlt: 'Traditional Japanese alley with paper lanterns and wooden architecture in Kyoto',
    excerpt: 'Ancient temples, neon-lit cities, cherry blossoms, and bullet trains — Japan is unlike anywhere else on Earth.',
    content: `<h2>The Land of the Rising Sun</h2>
<p>Japan is a country of extraordinary contrasts — ultramodern technology sits alongside thousand-year-old traditions. It's one of the most rewarding destinations in the world.</p>
<h3>Tokyo</h3>
<p>The world's largest city is an assault on the senses in the best possible way. Shibuya Crossing, Shinjuku, Harajuku, Tsukiji fish market — each neighbourhood has its own personality.</p>
<h3>Kyoto</h3>
<p>The cultural heart of Japan. Fushimi Inari's thousands of torii gates, the bamboo groves of Arashiyama, and countless geisha walking through Gion.</p>
<h3>Osaka</h3>
<p>Japan's food capital. Takoyaki, ramen, okonomiyaki — and the spectacular Dotonbori entertainment district that never sleeps.</p>`,
    author: 'Sasanka Atapattu',
    date: '2026-05-18',
    published: true
  },
  {
    id: 'post-5',
    title: 'How to Find the Cheapest Flights from Sri Lanka',
    slug: 'cheapest-flights-from-sri-lanka',
    category: 'Airlines & Flights',
    tags: ['Sri Lanka', 'Flights', 'Budget Travel', 'Colombo Airport'],
    image: 'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?w=800&q=80',
    imageAlt: 'Commercial airplane on airport tarmac with terminal building in background',
    excerpt: 'As an IATA-accredited agency based in Colombo, here\'s exactly how we find the best fares for our clients — and how you can too.',
    content: `<h2>Finding Cheap Flights from Colombo</h2>
<p>Flying out of Bandaranaike International Airport (CMB) in Colombo gives you surprisingly good options for reaching the world. Here's how our team at HighFlyer Travel approaches finding the best fares for clients.</p>
<h3>Book 6–10 Weeks in Advance</h3>
<p>For popular routes — Dubai, Bangkok, Singapore, Kuala Lumpur — the sweet spot is booking 6 to 10 weeks before departure. Book too early and you're paying the full fare; too late and prices spike.</p>
<h3>Use Connecting Hubs to Your Advantage</h3>
<p>Sri Lanka's geographic position makes it ideal for onward connections through Dubai (Emirates, flydubai), Doha (Qatar Airways), Abu Dhabi (Etihad), and Kuala Lumpur (AirAsia, Batik Air). Often a one-stop flight through these hubs is significantly cheaper than a direct route — and the layover can be a mini-destination in itself.</p>
<h3>The Best Budget Airlines from CMB</h3>
<ul>
  <li><strong>Batik Air / AirAsia</strong> — Best for Southeast Asia routes</li>
  <li><strong>flydubai / Air Arabia</strong> — Budget Middle East connections</li>
  <li><strong>IndiGo</strong> — Competitive fares to India</li>
  <li><strong>SriLankan Airlines</strong> — Flag carrier with strong Colombo hub connections</li>
</ul>
<h3>Travel Mid-Week</h3>
<p>Tuesdays and Wednesdays are almost always the cheapest days to fly. If your dates are flexible, shifting your departure by even one day can save LKR 10,000–25,000 per ticket.</p>
<h3>How We Help</h3>
<p>As an IATA-accredited agency based in Sri Lanka, we have access to fares and consolidator rates that aren't visible on public booking engines. <a href="contact.html" style="color:var(--navy);font-weight:600">Contact HighFlyer Travel</a> today for a quote on your next flight.</p>`,
    author: 'Fahad Fahir',
    date: '2026-07-05',
    published: true
  },
  {
    id: 'post-6',
    title: 'Our Bali 7-Day Tour Package: What\'s Included',
    slug: 'bali-7-day-tour-guide',
    category: 'Tours',
    tags: ['Bali', 'Indonesia', 'Tour Package', 'Outbound'],
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80',
    imageAlt: 'Lush terraced rice paddies in Ubud, Bali with traditional farming landscape',
    excerpt: 'Bali in 7 days — here\'s exactly what\'s included in our package and what you can expect each day, from volcano country to Uluwatu at sunset.',
    content: `<h2>Bali in 7 Days: The HighFlyer Package Breakdown</h2>
<p>Bali consistently tops our list of most-booked destinations. The island offers extraordinary diversity — volcanic mountains, ancient temples, terraced rice paddies, world-class surf, and genuine cultural warmth — all within a compact, easy-to-navigate area.</p>
<h3>What's Included</h3>
<ul>
  <li>6 nights accommodation (3-star or 4-star options available)</li>
  <li>Airport transfers on arrival and departure</li>
  <li>Breakfast daily</li>
  <li>Ubud full-day tour (Tegallalang rice terraces, Tirta Empul temple, Monkey Forest)</li>
  <li>Kintamani volcano tour (Mount Batur views, Batur Lake)</li>
  <li>Tanah Lot and Uluwatu sunset temple visit</li>
  <li>Seminyak beach half-day</li>
  <li>English-speaking local guide throughout</li>
</ul>
<h3>Pricing</h3>
<p>Starting from USD 850 per person (twin sharing), excluding flights from Colombo. We can add flights to create a fully inclusive package — just ask.</p>
<p>Ready to book? <a href="contact.html" style="color:var(--navy);font-weight:600">Contact HighFlyer Travel</a> and we'll customise this itinerary for your dates, group size, and budget.</p>`,
    author: 'Sasanka Atapattu',
    date: '2026-07-20',
    published: true
  },
  {
    id: 'post-7',
    title: 'A Sri Lankan Family\'s Dubai Trip: What We Planned, What Surprised Us',
    slug: 'dubai-family-travel-story',
    category: 'Travel Stories',
    tags: ['Dubai', 'UAE', 'Family Travel', 'Travel Story'],
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80',
    imageAlt: 'Dubai skyline at sunrise with Burj Khalifa and city towers along the waterfront',
    excerpt: 'The Perera family from Kandy contacted us wanting to take their kids to Dubai for the first time. Here\'s the story of their trip — and the one thing that surprised us all.',
    content: `<h2>Planning Our Dubai Family Trip — A Real Account</h2>
<p>Last December, Kasun and Nilmini Perera from Kandy contacted us with a simple request: "We want to take our two kids to Dubai. We've never been. Can you help?" Six weeks later, they were standing at the base of the Burj Khalifa, youngest son trying to count the floors.</p>
<h3>What We Planned</h3>
<p>Five nights at a hotel in Dubai Marina, centrally located between the beach and the main sights. We arranged airport transfers, Burj Khalifa At The Top, a desert safari with BBQ dinner and camel riding, Dubai Mall and Aquarium visit, a Deira and Gold Souk walking tour, and one free day for beach and JBR Walk.</p>
<h3>What Surprised Us (and Them)</h3>
<p>The Perera family expected Dubai to be overwhelming — a city built for excess, not for families. What they found was different. The city is extraordinarily well-organised. The Metro is clean, air-conditioned, and has dedicated family carriages.</p>
<p>The desert safari was the moment everyone agrees was the highlight. As the sun set over the dunes, Kasun looked over at his kids — both wide-eyed, holding skewers of lamb over a fire — and said, "This is exactly why we did this."</p>
<h3>Your Turn</h3>
<p>If you're a Sri Lankan family thinking about Dubai, we've planned dozens of these trips. <a href="contact.html" style="color:var(--navy);font-weight:600">Get in touch with HighFlyer Travel</a> — let's plan yours.</p>`,
    author: 'Zafrina Hassen',
    date: '2026-08-10',
    published: true
  },
  {
    id: 'post-8',
    title: 'Sri Lanka\'s Cultural Triangle: The Complete Visitor\'s Guide',
    slug: 'sri-lanka-cultural-triangle-guide',
    category: 'Sri Lanka',
    tags: ['Sri Lanka', 'Sigiriya', 'Cultural Triangle', 'UNESCO'],
    image: 'https://images.unsplash.com/photo-1612862862126-865765df2ded?w=800&q=80',
    imageAlt: 'Aerial view of Sigiriya Rock Fortress and surrounding jungle in Sri Lanka',
    excerpt: 'Sigiriya, Dambulla, Polonnaruwa, Anuradhapura — Sri Lanka\'s ancient heartland holds some of Asia\'s most remarkable heritage sites. Here\'s how to visit them.',
    content: `<h2>The Cultural Triangle: Sri Lanka's Ancient Heart</h2>
<p>The Cultural Triangle is the region of central Sri Lanka containing the country's most significant ancient sites — a cluster of UNESCO World Heritage Sites that make Sri Lanka one of Asia's most remarkable historical destinations.</p>
<h3>Sigiriya — The Lion Rock</h3>
<p>Rising 200 metres above the surrounding jungle, Sigiriya is a 5th-century rock fortress commissioned by King Kashyapa. Arrive at opening time (7:00 AM) to beat both the crowds and the midday heat.</p>
<h3>Dambulla Cave Temple</h3>
<p>Just 20 kilometres from Sigiriya, the Dambulla Cave Temple is a complex of five caves containing 157 statues of the Buddha, some dating back 2,000 years.</p>
<h3>Polonnaruwa — The Medieval Capital</h3>
<p>Polonnaruwa served as Sri Lanka's capital between the 11th and 13th centuries. The ruins are best explored by bicycle. Don't miss the Gal Vihara — four giant Buddha statues carved from a single granite face.</p>
<h3>Suggested 4-Day Circuit</h3>
<ul>
  <li><strong>Day 1:</strong> Arrive, check in near Sigiriya</li>
  <li><strong>Day 2:</strong> Sigiriya (morning), Dambulla (afternoon)</li>
  <li><strong>Day 3:</strong> Polonnaruwa by bicycle</li>
  <li><strong>Day 4:</strong> Anuradhapura (morning), drive to Kandy</li>
</ul>
<p><a href="contact.html" style="color:var(--navy);font-weight:600">Contact HighFlyer Travel</a> to arrange a Cultural Triangle tour with a private guide.</p>`,
    author: 'Sasanka Atapattu',
    date: '2026-08-25',
    published: true
  },
  {
    id: 'post-9',
    title: 'Best Time to Visit Sri Lanka: A Month-by-Month Guide',
    slug: 'best-time-to-visit-sri-lanka',
    category: 'Destinations',
    tags: ['Sri Lanka', 'Travel Tips', 'Weather', 'When to Visit'],
    image: 'https://images.unsplash.com/photo-1566296314736-6eaac1ca0cb9?w=800&q=80',
    imageAlt: 'Nine Arch Bridge in Ella, Sri Lanka with blue train passing through lush green hills',
    excerpt: 'Sri Lanka is a year-round destination. With two monsoon seasons affecting different parts of the island, there\'s always somewhere beautiful and accessible — whatever month you visit.',
    content: `<h2>When Is the Best Time to Visit Sri Lanka?</h2>
<p>The honest answer: Sri Lanka is a year-round destination. With two monsoon seasons affecting different parts of the island at different times, there's always somewhere beautiful and accessible.</p>
<h3>Understanding Sri Lanka's Two Monsoons</h3>
<p><strong>Southwest Monsoon (May–September):</strong> Brings rain to the west coast, south coast, and central highlands. During this period, the east coast — Trincomalee, Arugam Bay — is dry and spectacular.</p>
<p><strong>Northeast Monsoon (November–February):</strong> Brings rain to the north and east. The west, south, and hill country remain largely dry and are at their best.</p>
<h3>Month-by-Month Guide</h3>
<p><strong>January–March</strong> — Peak season for the west and south coast. Clear skies, comfortable temperatures, and Mirissa whale watching at its best.</p>
<p><strong>May–September</strong> — East coast season. Arugam Bay surfing (June–September) is world-class. The Cultural Triangle remains accessible year-round.</p>
<p><strong>December</strong> — West coast and hill country are perfect again. Christmas and New Year in Sri Lanka has become increasingly popular.</p>
<p>Stop waiting for the perfect season — there isn't one, because Sri Lanka is magnificent in every month. <a href="contact.html" style="color:var(--navy);font-weight:600">HighFlyer Travel</a> can build your itinerary around any month of the year.</p>`,
    author: 'Zafrina Hassen',
    date: '2026-09-05',
    published: true
  }
];

function initBlogData() {
  if (!localStorage.getItem('hf_posts_v3')) {
    localStorage.removeItem('hf_posts');
    localStorage.removeItem('hf_posts_v2');
    localStorage.setItem('hf_posts_v3', JSON.stringify(seedPosts));
  }
}

function getPosts() {
  return JSON.parse(localStorage.getItem('hf_posts_v3') || '[]');
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

// ─── BLOG LISTING PAGE ───────────────────────
function initBlogPage() {
  const grid = document.querySelector('.blog-grid');
  const filters = document.querySelectorAll('.filter-btn');
  if (!grid) return;

  initBlogData();

  let activeCategory = 'All';

  function render() {
    const posts = getPosts().filter(p => p.published);
    const filtered = activeCategory === 'All' ? posts : posts.filter(p => p.category === activeCategory);

    if (filtered.length === 0) {
      grid.innerHTML = '<p style="text-align:center;color:var(--gray);grid-column:1/-1;padding:40px">No posts in this category yet.</p>';
      return;
    }

    grid.innerHTML = filtered.map(p => `
      <a class="blog-card animate-in" href="blog-${p.slug}.html" style="text-decoration:none;color:inherit">
        <img src="${p.image || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&q=80'}" alt="${p.imageAlt || p.title}" loading="lazy">
        <div class="blog-card-body">
          <div class="blog-meta">
            <span class="blog-category">${p.category}</span>
            <span class="blog-date">${formatDate(p.date)}</span>
          </div>
          <h3>${p.title}</h3>
          <p>${p.excerpt}</p>
        </div>
        <div class="blog-card-footer">
          <span style="font-size:13px;color:var(--gray)">By ${p.author}</span>
          <span class="read-more">Read More →</span>
        </div>
      </a>
    `).join('');

    document.querySelectorAll('.animate-in').forEach(el => {
      setTimeout(() => el.classList.add('visible'), 50);
    });
  }

  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.category;
      render();
    });
  });

  render();
}

// ─── BLOG POST PAGE (localStorage fallback) ──
function initPostPage() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  if (!id) return;

  initBlogData();
  const posts = getPosts();
  const post = posts.find(p => p.id === id);
  if (!post) {
    document.body.innerHTML = '<div style="text-align:center;padding:100px 20px"><h2>Post not found</h2><a href="blog.html">← Back to Blog</a></div>';
    return;
  }

  document.title = `${post.title} — HighFlyer Travel`;

  const heroImg = document.querySelector('.post-hero-img');
  const heroTitle = document.querySelector('#post-hero-title');
  const heroCat = document.querySelector('#post-hero-cat');
  const heroDate = document.querySelector('#post-hero-date');
  const heroAuthor = document.querySelector('#post-hero-author');

  if (heroImg) { heroImg.src = post.image || ''; heroImg.alt = post.imageAlt || post.title; }
  if (heroTitle) heroTitle.textContent = post.title;
  if (heroCat) heroCat.textContent = post.category;
  if (heroDate) heroDate.textContent = formatDate(post.date);
  if (heroAuthor) heroAuthor.textContent = post.author;

  // Redirect to static file if it exists
  const staticUrl = `blog-${post.slug}.html`;
  if (!window.location.pathname.includes(post.slug)) {
    window.history.replaceState({}, '', staticUrl);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initBlogData();
  initBlogPage();
  initPostPage();
});
