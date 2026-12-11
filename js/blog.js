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
    author: 'Zafrina Hassen',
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
    author: 'Sasanka Atapattu',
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
    author: 'Zafrina Hassen',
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
    title: 'Bali in 7 Days: The Complete Tour Guide',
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
    image: 'https://images.unsplash.com/photo-1627895457805-c7bf42cb9873?w=800&q=80',
    imageAlt: 'Sigiriya Lion Rock fortress rising from the jungle plains of Sri Lanka',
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
    category: 'Sri Lanka',
    tags: ['Sri Lanka', 'Travel Tips', 'Weather', 'When to Visit'],
    image: 'https://images.unsplash.com/photo-1609681980718-340e7f4b11d7?w=800&q=80',
    imageAlt: 'Sri Lanka hill country waterfall cascading through lush green jungle landscape',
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
  },
  {
    id: 'post-10',
    title: 'Best Beaches in Sri Lanka: The Complete Guide',
    slug: 'best-beaches-sri-lanka',
    category: 'Sri Lanka',
    tags: ['Sri Lanka', 'Beaches', 'Inbound Travel', 'South Coast', 'East Coast'],
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
    imageAlt: 'Turquoise water and golden sand beach in Sri Lanka with palm trees',
    excerpt: 'From whale-watching bays to world-class surf breaks, Sri Lanka\'s beaches are among Asia\'s finest. Here\'s where to go, when to go, and what to expect at each.',
    content: `<h2>Sri Lanka's Best Beaches</h2>
<p>Sri Lanka packs an extraordinary variety of beaches into a small island — turquoise southern bays, deserted east coast stretches, surf-perfect point breaks, and whale-watching hotspots. Here are the beaches every inbound visitor should know.</p>
<h3>South Coast Beaches</h3>
<p><strong>Mirissa</strong> is the star of Sri Lanka's south coast — a crescent bay with calm swimming water, a lively beach strip, and the best blue whale watching in Asia (November–April). It's compact, beautiful, and easy to combine with Galle.</p>
<p><strong>Unawatuna</strong> near Galle is a sheltered bay with calm, clear water — perfect for families and snorkelling. The vibrant beach strip and proximity to Galle Fort make it one of the most popular spots in the country.</p>
<p><strong>Hikkaduwa</strong> has Sri Lanka's most established beach scene — coral reefs, surf schools, seafood restaurants, and a party vibe. Good for snorkelling and beginner surfing year-round (Oct–Apr best).</p>
<p><strong>Tangalle</strong> is the south coast's quieter gem — wide stretches of golden sand, luxury boutique resorts, and far fewer crowds than Mirissa or Unawatuna.</p>
<h3>East Coast Beaches</h3>
<p><strong>Trincomalee</strong> on the northeast coast offers stunning beaches — Nilaveli and Uppuveli are long, white-sand stretches with calm water and far fewer tourists than the south. Best May–September.</p>
<p><strong>Arugam Bay</strong> is a legendary surf destination — one of Asia's top right-hand point breaks. The laid-back village atmosphere, excellent surf from June to September, and proximity to Kumana National Park make it exceptional.</p>
<h3>Beach Season Summary</h3>
<p><strong>South &amp; west coast:</strong> November to April (Mirissa, Unawatuna, Hikkaduwa, Galle)<br><strong>East coast:</strong> May to September (Trincomalee, Arugam Bay)<br><strong>Year-round options:</strong> Tangalle has reasonable weather most of the year.</p>
<p><a href="contact.html" style="color:var(--navy);font-weight:600">Contact HighFlyer Travel</a> to build a beach-focused Sri Lanka itinerary — we know exactly where to send you based on when you're visiting.`,
    author: 'Zafrina Hassen',
    date: '2026-12-01',
    published: true
  },
  {
    id: 'post-11',
    title: 'Sri Lanka Visa & ETA: Complete Guide for International Visitors',
    slug: 'sri-lanka-visa-eta-guide',
    category: 'Travel Tips',
    tags: ['Sri Lanka', 'Visa', 'ETA', 'Entry Requirements', 'Inbound Travel'],
    image: 'https://images.unsplash.com/photo-1553697388-94e804e2f0f6?w=800&q=80',
    imageAlt: 'Two passports being held up in a city square for international travel',
    excerpt: 'Most international visitors can visit Sri Lanka with a simple online ETA. Here\'s exactly how to apply, what it costs, and what you need to know before you arrive.',
    content: `<h2>Sri Lanka Visa: What You Need to Know</h2>
<p>Good news for most travellers: Sri Lanka offers an Electronic Travel Authorisation (ETA) that can be obtained online before you arrive — no embassy visit required. Here's the complete picture.</p>
<h3>Who Needs a Visa?</h3>
<p>Citizens of most countries need an ETA or visa to enter Sri Lanka. The ETA is available to nationals of approximately 50 countries online, covering most Western European, North American, Australian, and East Asian passport holders.</p>
<h3>The Sri Lanka ETA (Electronic Travel Authorisation)</h3>
<p>The ETA is the standard entry for tourists. Key details:</p>
<p><strong>Duration:</strong> 30 days, extendable up to 90 days after arrival at the Department of Immigration in Colombo.<br><strong>Cost:</strong> free for nationals of 40 countries since 25 May 2026; others pay a fee by nationality (see eta.gov.lk).<br><strong>Processing time:</strong> Usually within 24 hours; apply at least 48 hours before travel.<br><strong>Where to apply:</strong> Official Sri Lanka ETA portal (eta.gov.lk) — beware unofficial third-party sites that charge extra fees.</p>
<h3>What You'll Need to Apply</h3>
<p>• Passport valid for at least 6 months beyond your arrival date<br>• Return or onward ticket<br>• Proof of sufficient funds (bank statement)<br>• Accommodation details for your first night<br>• Credit or debit card, if a fee applies to your nationality</p>
<h3>On Arrival</h3>
<p>Your approved ETA is linked to your passport electronically — you don't need to print anything, though keeping a copy is recommended. At Bandaranaike International Airport (Colombo), immigration is generally efficient for ETA holders.</p>
<h3>Extending Your Stay</h3>
<p>If you want to stay beyond 30 days (up to 90 days total), visit the Department of Immigration and Emigration in Battaramulla, Colombo. The process takes 1–2 days and costs approximately LKR 15,000.</p>
<p>Planning a Sri Lanka trip? <a href="contact.html" style="color:var(--navy);font-weight:600">HighFlyer Travel</a> can help arrange your complete itinerary, airport transfers, and accommodation from day one.`,
    author: 'Zafrina Hassen',
    date: '2026-12-02',
    published: true
  },
  {
    id: 'post-12',
    title: 'Ella Sri Lanka: The Complete Travel Guide',
    slug: 'ella-sri-lanka-travel-guide',
    category: 'Sri Lanka',
    tags: ['Sri Lanka', 'Ella', 'Hill Country', 'Nine Arch Bridge', 'Inbound Travel'],
    image: 'https://images.unsplash.com/photo-1566296314736-6eaac1ca0cb9?w=800&q=80',
    imageAlt: 'Nine Arch Bridge in Ella Sri Lanka with blue train passing through lush green jungle',
    excerpt: 'Ella is Sri Lanka\'s most loved hill-country village — famous for the Nine Arch Bridge, Little Adam\'s Peak, and tea country train rides. Here\'s your complete guide.',
    content: `<h2>Why Everyone Falls in Love With Ella</h2>
<p>Ella is a small village in Sri Lanka's Hill Country at around 1,000m elevation — cool, misty, and surrounded by tea estates and jungle. In the last decade it has become one of Sri Lanka's most visited destinations, and for good reason: the scenery is extraordinary, the activities are genuinely memorable, and the village has a relaxed, unhurried atmosphere unlike anywhere else on the island.</p>
<h3>The Nine Arch Bridge</h3>
<p>Ella's most iconic image — a 91-metre colonial-era railway viaduct built entirely of stone and brick (no steel was used due to wartime shortages). The bridge sits deep in the jungle, and watching a blue train cross it against the green backdrop is one of the great travel moments in Asia. The best viewing spot is a short walk from the main road — aim for 9am or 3pm when trains are most frequent, and check the train schedule in advance.</p>
<h3>Little Adam's Peak</h3>
<p>A manageable 2–3 hour return hike through tea estates to a 1,141m summit with panoramic views over the valley. The trail starts near Ella town and passes through working tea plantations. No special equipment needed — a good pair of shoes and an early start (before the cloud rolls in) is enough.</p>
<h3>Ella Rock</h3>
<p>A more challenging 4–5 hour hike rewarded with one of the best views in Sri Lanka. Follow the railway track from town, then ascend through forest to the rocky summit. Take a guide or use the well-documented trail maps — some sections are not well-marked.</p>
<h3>The Kandy–Ella Train Journey</h3>
<p>Consistently rated one of the world's great train journeys — 7 hours through mountains, waterfalls, and tea estates. Book 2nd class observation car seats (unreserved, first-come first-served) for open windows, or 1st class reserved if you want a guaranteed seat. The Kandy→Ella direction gives the best light in the afternoon.</p>
<h3>Getting to Ella</h3>
<p>By train from Colombo (via Kandy) — the most scenic option, 9–10 hours total.<br>By train from Kandy — 7 hours, the classic journey.<br>By car from Colombo — approximately 5–6 hours.</p>
<p>We arrange private transfers, train tickets, and guided hikes in Ella as part of our Sri Lanka packages. <a href="contact.html" style="color:var(--navy);font-weight:600">Contact HighFlyer Travel</a> to include Ella in your itinerary.`,
    author: 'Zafrina Hassen',
    date: '2026-12-03',
    published: true
  },
  {
    id: 'post-13',
    title: 'Sri Lanka Honeymoon: The Perfect Romantic Itinerary',
    slug: 'sri-lanka-honeymoon-guide',
    category: 'Sri Lanka',
    tags: ['Sri Lanka', 'Honeymoon', 'Romance', 'Couples', 'Luxury Travel'],
    image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=80',
    imageAlt: 'Romantic overwater bungalow with sunset view perfect for a Sri Lanka honeymoon',
    excerpt: 'Sri Lanka is one of Asia\'s finest honeymoon destinations — ancient temples, misty mountains, deserted beaches, and luxury boutique hotels. Here\'s the perfect 10-day honeymoon itinerary.',
    content: `<h2>Why Sri Lanka for Your Honeymoon?</h2>
<p>Sri Lanka ticks every box for a honeymoon destination: dramatic landscapes, warm Indian Ocean beaches, ancient UNESCO heritage, world-class wildlife, exceptional cuisine, and boutique hotels that punch far above their price point compared to the Maldives or Thailand. All within a compact island you can cross in a day.</p>
<h3>The 10-Day Romantic Sri Lanka Itinerary</h3>
<p><strong>Days 1–2: Colombo &amp; Arrival</strong><br>Arrive at BIA, transfer to a boutique Colombo hotel. Explore Galle Face Green at sunset, colonial Fort district, rooftop dinner.</p>
<p><strong>Days 3–4: Galle &amp; the South Coast</strong><br>Drive to Galle Fort — one of Asia's best-preserved colonial fortresses, now home to boutique hotels, galleries, and candlelit restaurants inside the ramparts. Perfect for couples.</p>
<p><strong>Days 5–6: Mirissa</strong><br>Short drive to Mirissa — sunrise whale watching (blue whales, the world's largest animal), private beach dinners, snorkelling. Stay at a boutique resort on the hillside above the bay.</p>
<p><strong>Day 7: Ella &amp; Hill Country</strong><br>Drive up into the Hill Country — stop at tea estates, arrive in Ella for cool mountain evenings and valley views. The Nine Arch Bridge at golden hour is magical for couples.</p>
<p><strong>Days 8–9: Sigiriya &amp; the Cultural Triangle</strong><br>Lion Rock at sunrise (beat the crowds and the heat), private guided tour of Dambulla Cave Temple. Luxury eco-lodges here offer incredible jungle views and pool villas.</p>
<p><strong>Day 10: Depart</strong><br>Return to Colombo for flights, or extend with a few nights in a Maldives-style beach villa in Passikudah.</p>
<h3>Honeymoon Hotels We Recommend</h3>
<p><strong>Galle:</strong> Boutique fort hotels within the ramparts<br><strong>South Coast:</strong> Hillside villa resorts overlooking Mirissa Bay<br><strong>Hill Country:</strong> Tea estate bungalows with valley views<br><strong>Cultural Triangle:</strong> Jungle eco-lodges with private plunge pools</p>
<p>We specialise in crafting honeymoon packages that balance romance, comfort, and genuine Sri Lankan experiences. <a href="contact.html" style="color:var(--navy);font-weight:600">Contact HighFlyer Travel</a> for a fully customised honeymoon quote.`,
    author: 'Zafrina Hassen',
    date: '2026-12-04',
    published: true
  },
  {
    id: 'post-14',
    title: 'Yala National Park: The Complete Safari Guide',
    slug: 'yala-national-park-guide',
    category: 'Sri Lanka',
    tags: ['Sri Lanka', 'Yala', 'Safari', 'Wildlife', 'Leopard', 'National Park'],
    image: 'https://images.unsplash.com/photo-1544985361-b420d7a77043?w=800&q=80',
    imageAlt: 'Leopard resting in shade in Yala National Park Sri Lanka',
    excerpt: 'Yala has the highest density of leopards in the world. Here\'s everything you need to know to plan an unforgettable Sri Lanka safari — when to go, what to expect, and how to book.',
    content: `<h2>Why Yala National Park?</h2>
<p>Yala National Park in southeastern Sri Lanka holds a remarkable record: the highest density of leopards of any national park in the world. But leopards are just the beginning — Yala is home to elephants, sloth bears, crocodiles, hundreds of bird species, and extraordinary dry-zone landscapes that feel unlike anywhere else in Sri Lanka.</p>
<h3>What You'll See</h3>
<p><strong>Leopards:</strong> Yala's Block 1 has the highest concentration, and sightings are remarkably common compared to most African safari parks. Leopards here are relatively accustomed to safari jeeps and often observed in the open.<br><strong>Elephants:</strong> Large herds move through Yala, especially near water sources in the dry season.<br><strong>Sloth Bears:</strong> Harder to spot but present — most active in early morning near fruit trees.<br><strong>Crocodiles:</strong> Common at lagoons and water holes — the saltwater crocodiles here are enormous.<br><strong>Birds:</strong> Over 215 species recorded, including painted storks, sea eagles, peacocks, and hornbills.</p>
<h3>Best Time to Visit Yala</h3>
<p><strong>February to July</strong> is the peak season for wildlife — the dry season concentrates animals around water holes, making sightings easier and more frequent. <strong>April–June</strong> is considered the best window: leopard sightings are most reliable, and the park is at its driest. The park closes during September for conservation rest.</p>
<h3>How to Visit Yala</h3>
<p>All visitors enter in a licensed jeep with a tracker — you cannot walk independently in the park. Morning (5:30am) and evening (3pm) safaris are the standard sessions. A half-day safari typically covers 3–4 hours in the park. For the best experience, book a full-day safari with a trusted operator — more time in the park means significantly more sightings.</p>
<h3>Getting to Yala</h3>
<p>Yala is approximately 5–6 hours from Colombo by road, or 1.5–2 hours from Galle. Most visitors combine Yala with the south coast — a Mirissa beach stay followed by a Yala safari is one of Sri Lanka's classic itinerary combinations.</p>
<p><a href="contact.html" style="color:var(--navy);font-weight:600">Contact HighFlyer Travel</a> to arrange a Yala safari as part of your Sri Lanka itinerary — we book trusted licensed operators and can combine it with Mirissa, Galle, or the Cultural Triangle.`,
    author: 'Zafrina Hassen',
    date: '2026-12-05',
    published: true
  },
  {
    title: 'Sri Lanka Travel Guide: Weather, Food, Culture & Places',
    slug: 'sri-lanka-travel-guide-weather-food-culture-and-places',
    category: 'Sri Lanka',
    tags: ['Sri Lanka', 'Travel Guide', 'Weather', 'Food', 'Culture', 'Places to Visit'],
    image: 'https://images.unsplash.com/photo-1665849050332-8d5d7e59afb6?w=800&q=80',
    imageAlt: 'Temple of the Tooth (Dalada Maligawa) in Kandy, Sri Lanka — white walls and golden roof',
    excerpt: 'Plan your Sri Lanka trip: best time to visit by month, must-try food, cultural etiquette, top places to see, and practical tips from local experts.',
    content: '',
    author: 'Zafrina Hassen',
    date: '2026-12-09',
    published: true
  }
];

function initBlogData() {
  if (!localStorage.getItem('hf_posts_v9')) {
    localStorage.removeItem('hf_posts');
    localStorage.removeItem('hf_posts_v2');
    localStorage.removeItem('hf_posts_v3');
    localStorage.removeItem('hf_posts_v4');
    localStorage.removeItem('hf_posts_v5');
    localStorage.removeItem('hf_posts_v6');
    localStorage.removeItem('hf_posts_v7');
    localStorage.removeItem('hf_posts_v8');
    localStorage.setItem('hf_posts_v9', JSON.stringify(seedPosts));
  }
}

function getPosts() {
  // Newest first everywhere (blog list, home cards, sidebars).
  return JSON.parse(localStorage.getItem('hf_posts_v9') || '[]')
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''));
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

  let activeCategory = new URLSearchParams(window.location.search).get('category') || 'All';
  filters.forEach(b => b.classList.toggle('active', b.dataset.category === activeCategory));

  function render() {
    const posts = getPosts().filter(p => p.published);
    const filtered = activeCategory === 'All' ? posts : posts.filter(p => p.category === activeCategory);

    if (filtered.length === 0) {
      grid.innerHTML = '<p style="text-align:center;color:var(--gray);grid-column:1/-1;padding:40px">No posts in this category yet.</p>';
      return;
    }

    grid.innerHTML = filtered.map(p => `
      <a class="blog-card animate-in" href="blog-${p.slug}.html" style="text-decoration:none;color:inherit">
        <div class="blog-card-img">
          <img src="${p.image || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&q=80'}" alt="${p.imageAlt || p.title}" loading="lazy">
        </div>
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
