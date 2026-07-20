import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, Zap, ChevronDown } from "lucide-react";
import Layout from "../../components/layout/Layout";

// Add these two images to your assets folder:
// src/assets/installations/hyundai-hero.jpg
// src/assets/installations/hyundai-detail.jpg
import heroImage from "../../assets/installations/hyundai-hero.jpg";
import detailImage from "../../assets/installations/hyundai-detail.jpg";

// ---- Raw project data ----
const RAW_DATA = `
Abhiruchi 'Fun & Food Village' (mall & multiplex), Pune – MRL observation and other elevators & Escalators
Acme Mall, Mumbai – MRL elevator #
Angel 'DAP Mall', Panipat – Elevators & Escalators
Ansal Aerodrome Comml. Complex, Amritsar – MRL & other elevators #
Ansal 'Aquapolis Group Housing, Ghaziabad – Elevators
Ansal 'Boulevard' mall, Ludhiana – Elevators & Escalators
Ansal 'Celebrity Homes', New Delhi – Elevators
Ansal 'Crown Plaza', Faridabad –Escalators
Ansal 'Golf Link', Mohali – MRL elevator #
Ansal Group's corporate offices, Gurgaon – Elevators
Ansal 'Orchard County', Mohali –Elevators
Ansal 'Orchid Plaza', Jaipur – Observation & other elevators & escalators
Ansal 'Paradise Crystal', Lucknow –Elevators
Ansal Plaza, Ludhiana – Elevators & Escalators
Ansal Plaza, Greater NOIDA – Observation & other elevators and escalators
Ansal Plaza, New Delhi – Escalators
Ansal Plaza, Palam Vihar, Gurgaon – Observation & other elevators and escalators
Ansal Plaza, GT Road, Nr.Sonepat – Observation & other elevators and escalators
Ansal Royal Plaza, Jodhpur – Observation & other elevators and escalators
Ansal 'Spanish Court', Gurgaon – Observation elevator
Ansal 'Sunshine County', Sonepat – Elevators
Ansal 'Sushant Golf City', Lucknow – MRL Elevators #
Ansal 'Tulip Plaza', Jaipur – Observation elevators and escalators
Ansals' Various Offices, New Delhi – Passenger elevators
Ansals' Various Projects, New Delhi – Passenger elevators #
Ansal Urban Condominiums' 'Aquapolis Group Housing' – Elevators
Avinash Bhosale group's 'God's Blessings', Pune – Elevator #
Avinash Bhosale group's 'Castle Royale', Pune – Elevators #
Avinash Bhosale group & Kumar Properties' 'Megapolis', Pune – Elevators #
Bajaj Auto 'IT Tower', Pune – Elevators & Escalators #
Bharati Vidyapeeth, Pune – Elevators
Bravin Holdings' 'Ivory Tower', New Delhi – Elevator
Brigade 'Crescent', Bangalore – MRL Observation & Service Elevators#
Brigade 'Gateway', Bangalore – Elevators & Escalators, 44 nos.
Brigade 'Metropolis', Bangalore – Elevators, 36 nos.
Brigade Plaza, Bangalore – Escalators
Brigade 'Regent Park', Bangalore – Observation & other elevators
Brigade School at Gateway, Bangalore – MRL elevator #
Brigade 'Solitaire Residency', Bangalore – MRL elevators #
Capgemini India, Pune – MRL Elevators
Colgate Palmolive (India) Ltd.- Sanand, Gujarat - Elevators
Concorde Developers' 'Cosmos Horizon', Mumbai - Elevators #
Cosmos' Apartments, Gurgaon – Elevators
Cosmos Constructions' Winter Garden, Mumbai– Elevators
Cyrus Poonawalla Group Premises, Mumbai – MRL Elevators #
Delta Electro Polymer's 'Delta Tower', Kolkata – Elevators #
DongKwang Precision India, Ranjangaon – 3 Ton Freight elevator
DSK Vasant Vaibhav, Pune – Observation elevators
Fiori Constructions, Faridabad – Elevators
Fort 'Barlow', Kolkata – Elevators
Fort 'Lee', Kolkata – Escalators
Fort 'Oasis', Kolkata - Low Rise wings – Elevators
Fort 'Oasis', Kolkata - High Rise wings – Elevators
Green Escapes, Sonepat – Elevators
Green Max 'Ivy', Gurgaon – Elevators
Hicons' 'Le Fonte', Mumbai – Automobile Elevator (17 stops)
HM 'Symphony', Bangalore – Elevators
HM 'Grandeur', Bangalore – Elevators#
HM 'Tech Park', Bangalore – Elevators
HM 'Tropical Tree', Bangalore – Elevators#
HM 'Vibha', Bangalore – Escalator
HM 'World City', Bangalore – Elevators
Hospital – Columbia Asia, Ahmedabad - Hospital bed elevators
Hospital – Columbia Asia, Bangalore (by Brigade) - Hospital bed elevators
Hospital – Columbia Asia, Pune - Hospital bed elevators
Hospital – Continental, Hyderabad –Hospital bed and other elevators, escalators, 37 nos. #
Hospital – Dr.Ambedkar Multi-Specialty Hosp., NOIDA – MRL Hospital bed elevators
Hospital - Dr. D.Y. Patil High Tech Hospital, Pune – MRL Hospital Bed, & other elevators
Hospital – Fortis Hospotel, Gurgaon – Elevators & escalators) #
Hospital – Fortis International Hospital, NOIDA – Hospital bed elevator #
Hospital – Global Hospital, Pune – MRL elevators #
Hospital – Kokilaben Ambani Hospital, Mumbai (by Reliance ADAG) – MRL & other hospital bed, passenger & service and hydraulic freight elevators #
Hospital - Ruby Hall Clinic, Dhole Patil Rd, Pune - Hospital bed and other elevators
Hospital - Ruby Hall Clinic, Wanowarie, Pune - Hospital bed and other elevators #
Hospital – The Umrao Hospital, Mumbai – Hospital bed and other elevators
Hotel - Ascot, New Delhi – Elevators
Hotel – Ascot ('Outlet' Service Apts. & Mall) – MRL & other elevators & escalators #
Hotel - Berggruen, Bangalore – Observation & other elevators
Hotel - Berggruen, Cochin – Elevators
Hotel - Berggruen, Vizag – Elevators
Hotel – Brahma Resort, Almora – MRL elevators #
Hotel - Harsha, Bangalore – Elevators
Hotel – Hyatt Place, Bangalore – Elevators & escalators #
Hotel - Intercontinental The Lalit, Mumbai – Observation & other elevators
Hotel – JW Marriott, Chandigarh – MRL & other elevators #
Hotel – Panchshil, Pune – Elevators #
Hotel - The Lalit Ashok, Bangalore – Elevators
Hotel - The Lalit, Ahmedabad – MRL & other elevators #
Hotel - The Lalit, Chandigarh – MRL observation and other elevators #
Hotel - The Lalit, Jaipur – MRL #
Hotel - Lemon Tree, Pune – Elevators
Hotel – Red Fox (Lemon Tree), New Delhi – Automobile Elevator
Hotel - Lido & mall, Bangalore – Escalators
Hotel - Royal Orchid Central, Bangalore – Observation elevators
Hotel - Sheraton, Chandigarh – Observation & MRL elevators #
Hotel – Westin, Mindspace Hyderabad – MRL elevators #
IDEB Parkways' 'Tivoli', Bangalore – Elevators
INIES India's 'Doosan Factory', Chennai – Elevators
Ishanya' mall – Arcade 3, Pune – Elevator #
Ishanya' mall - Atrium, Pune - Escalators
Ishanya' mall - Westside, Pune – Escalators
Jain Heights' 'Solus', Bangalore - – Elevators
Jasmeet Singh Builders' Judge's Plaza, Patiala – Escalators
Jaiprakash Associates' 'Kosmos Apartments', Noida. – Elevators #
K Raheja Corp Chalet Hotels' West View Hotel, Hyderabad – MRL elevators #
K Raheja Corp Inorbit Malls' 'Adore Mall', Pune – MRL elevators & escalators #
K Raheja Corp Inorbit Mall, Vadodara – MRL elevators, escalators & Travelators #
K Raheja Corp's 'Raheja Vistas', Pune – Elevators
Kakde 'Centre Port', Pune – Escalators
Keystone Lifespaces' 'Elita', Navi Mumbai – Elevators
Kumar 'Connaught Place', Pune - Observation elevators
Kumar 'Pacific Mall', Pune – Elevators & escalators
Kumar Properties & Avinash Bhosale Infrastructure's 'Megapolis', Pune – Elevators #
L&T Phoenix, Hyderabad – Elevators
L&Ts Unnati Mhape, Navi Mumbai – 5 Ton Freight elevator, MRL & other elevators
Lodha 'Aristo', Thane – Elevators- speed up to 2.5 MPS #
Lodha 'Bellezza', Hyderabad – Elevators- high rise, speed till 2.5 MPS #
Lodha 'Casa Univis', Mumbai – Elevators - speed 2.0 MPS #
Lodha 'Golf Links Sereno', Mumbai – Elevators
Lodha 'Luxuria', Mumbai – Elevators- high rise, speed 2.5 MPS #
Lokhandwala Sapphire, Mumbai – Elevators, speed 2.0 MPS #
Magic Properties, Mumbai – Automobile elevators and MRL glass back elevator) #
Marvel Realtors' 'Ananya', Mumbai – Elevators
Marvel Realtors' 'Marvel Edge', Pune – Elevators #
Melange The Mall, Meerut – Observation & other elevators and escalators
Mindtree Ltd., Bangalore – MRL & other elevators #
Mindtree Ltd., Pune – MRL elevators #
Mitha Developers' Royale Imperia, Mumbai – Elevators #
MSX Mall, G.NOIDA – Elevators & escalators
NCJ 'Pearls Business Park', Vazirpur – Elevators – MRL elevators
Novelty Mall & Multiplex, Pathankot –MRL elevators & escalators #
Oracle Financial Services Software, Pune – Observation & MRL elevators #
Nestle India Ltd., Goa – 1.5 Ton MRL freight & 2.5 Ton freight elevator #
Nestle India Ltd., Moga (Punjab) – 1.5 Ton MRL freight elevator
Nestle India Ltd., Mysore – 1.5 Ton freight elevators
Nestle India Ltd., Pantnagar (Uttarakhand) – 1.5 Ton freight MRL & other elevators #
Nestle India Ltd., Una (HP) – Passenger Lift and 1.5 Ton freight elevators
Omaxe 'The Forest Spa', Faridabad – Elevators #
Omaxe 'Connaught Place', G. NOIDA – Elevators #
Omaxe 'The Nile', Gurgaon – Elevators
Omaxe Plaza, Gurgaon – Observation elevators & escalators
Omaxe 'Okhla Ph.-I project, N.Delhi – Elevator
Omaxe 'Palm Greens', G.NOIDA – Elevators
Omaxe 'Pearls', Vazirpur – MRL elevators & escalators
Omaxe 'Royal Residency', Ludhiana – Elevators, 46 nos.
Omaxe 'Spa', NOIDA – Elevators #
Omaxe 'Terminal' mall, Amritsar – Observation & other elevators and escalators
Omaxe 'Wedding Mall', Agra – Observation & other elevators and escalators
Orris Infrastructure's 'Floreal Tower', Gurgaon - MRL & other elevators and escalators #
Orris Infrastructure's 'Carnation Residency', Gurgaon - Elevators
Orris Infrastructure's ''Aster Court', Gurgaon - Elevators
Ozone Shelters' 'Evergreen', Bangalore – Elevators #
Panchshil 'CYM IT Tower', Pune – Passenger & service elevators
Panchshil 'Eon Kharadi SEZ', Pune – Passenger & service elevators, MRL & WMR #
Panchshil 'Linear' Service Apartments, Pune – MRL elevators #
Panchshil 'Matrix', Pune – Elevators #
Paras Buildtech, Zirakpur – Observation & other elevators and escalators
Peninsula Properties' 'Cello Platina', Pune – Elevators #
Praja Infotech, Bangalore – MRL Elevator #
Prakashdeep office complex, New Delhi – Elevators
Prestige 'Exora Business Park', Bangalore – Elevators
Prestige 'Shantiniketan' – Res.Devpt., Bangalore – Elevators, 75 nos.
Prestige 'Shantiniketan' – Comml.Devpt., Bangalore – Elevators,
Puri Constructions' "Pranayam" township, Faridabad – Elevators #
Reliance ADAG: Delhi Airport Metro– MRL & 2.5 Ton freight elevators #
Reliance ADAG: Mumbai Metro – MRL elevators #
Reliance ADAG: Dhirubhai Knowledge City, New Mumbai – Observation elevator
Reliance ADAG: Integrated Power Plant, Samalkot – Elevator #
Reliance Corporate Park, New Mumbai – MRL & 2 Ton freight & Escalators #
Reliance Infrastructure Ltd- Global Headquarters - Nude (all side glass) & other elevators#
Reliance Petroleum House, Mumbai – 2 Ton freight elevators
Reliance Retail, Ahmedabad – 1.5 Ton MRL freight elevator #
Reliance Retail, Aurangabad – Escalators
Reliance Retail, Bangalore – 1.5 Ton freight & other MRL elevators #
Reliance Retail, Banashankari, Bangalore – 3 Ton freight & other elevators, escalators & Travelators #
Reliance Retail, Bhilwara – 3 Ton freight & other MRL elevators, escalators & Travelators #
Reliance Retail, Chunnabhatti, Mumbai – Elevators
Reliance Retail, Cochin– 1.5 Ton MRL freight elevator #
Reliance Retail, Dahej, Gujarat – MRL elevator #
Reliance Retail, Delhi – 1.5 Ton MRL freight elevator #
Reliance Retail, Dwarka – 3 Ton freight & other elevators, escalators & Travelators #
Reliance Retail, Erandawane, Pune – Travelators
Reliance Retail, Hyderabad – 1.5 Ton freight elevator
Reliance Retail, Jodhpur – by Girnar Hotels – 1.5 Ton freight & other MRL elevators #
Reliance Retail 'Central Mall' at Mumbai – MRL elevators #
Reliance Retail mall at 'Sea Breeze', Mumbai – Escalators
Reliance Retail, Pune – MRL elevator #
Reliance Retail, Thirupathi – 1.5 Ton freight & other MRL elevators #
Reliance Retail, Vadodara – 3 & 4 Ton freight & other elevators #
Reliance Retail, Vikaspuri – 2.5 Ton freight & other elevators, escalators & Travelators #
Reliance Technology Group, – Nude (all side glass)MRL elevators #
Reliance SEZ, Jamnagar – Nude (all side glass) & MRL elevators & escalator #
Serum Institute, Pune – 3 Ton Freight elevators & other elevators
Sainath Enteprises' 'Sai Avenue', Mumbai – Elevators
Sharada Chambers, Pune – Elevators
Schreiber Dynamix Powder Palnt, Baramati, – 2.5 Ton Freight elevators
Spaze Towers' 'Spaze Privy', Gurgaon – MRL Elevators #
Spaze Towers' 'Spaze Business Park', Gurgaon – MRL Elevators & others #
Spaze Towers' 'Spaze Boulevard', Gurgaon –Elevators
SS 'Delight & Splendor', Gurgaon – Elevators
Suburbia mall (Shopper's Stop), Mumbai – Observation & other elevators
Suma Shilp 'West End', Pune – MRL elevators #
Sumangala Properties' 'Golden Heights', Bangalore – Elevators
Sun Pharma, Sikkim – 5 Ton Freight elevators & other elevators
The Chatterjee group, Kolkata - Escalators
The Hub mall, Mumbai – Observation & other elevators and escalators
Tridev Apartmnents, Mumbai – Elevators
Umiya Builders' 'Umiya Habitat', Goa - Elevators
Viva Collage Estates, Jallandhar – Elevators, escalator & Travelator
`.trim();

// ---- Category detection ----
function categorize(title, desc) {
  const t = (title + " " + desc).toLowerCase();
  if (t.includes("hospital")) return "Healthcare";
  if (t.includes("hotel") || t.includes("resort")) return "Hospitality";
  if (t.includes("mall") || t.includes("plaza") || t.includes("retail") || t.includes("multiplex"))
    return "Retail & Malls";
  if (
    t.includes("freight") ||
    t.includes("factory") ||
    t.includes("plant") ||
    t.includes("ltd") ||
    t.includes("industries") ||
    t.includes("nestle") ||
    t.includes("sez")
  )
    return "Industrial & Corporate";
  if (
    t.includes("apartment") ||
    t.includes("residency") ||
    t.includes("homes") ||
    t.includes("township") ||
    t.includes("heights") ||
    t.includes("county") ||
    t.includes("group housing")
  )
    return "Residential";
  return "Others";
}

// ---- Parse the raw text into structured data ----
function parseData() {
  return RAW_DATA.split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line, idx) => {
      const gearless = line.trim().endsWith("#");
      const clean = line.replace(/#\s*$/, "").trim();
      const parts = clean.split("–");
      const title = (parts[0] || clean).trim().replace(/[’‘]/g, "'");
      const desc = (parts.slice(1).join("–") || "").trim().replace(/[’‘]/g, "'");
      return {
        id: idx,
        title,
        desc,
        gearless,
        category: categorize(title, desc),
      };
    });
}

const PROJECTS = parseData();
const CATEGORIES = ["All", "Retail & Malls", "Hospitality", "Healthcare", "Residential", "Industrial & Corporate", "Others"];

export default function HyundaiElevatorsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(40);

  const filtered = useMemo(() => {
    return PROJECTS.filter((p) => {
      const matchesCategory = category === "All" || p.category === category;
      const matchesQuery =
        query.trim() === "" ||
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.desc.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  const total = PROJECTS.length;
  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  return (
    <Layout>
      <div className="pb-20 md:pb-28">
        {/* ---------- HERO ---------- */}
        <section className="relative pt-32 md:pt-40 pb-16 md:pb-20 overflow-hidden bg-ink">
          <div className="absolute inset-0 -z-10 bg-ink">
            <img
              src={heroImage}
              alt="Hyundai elevator installation"
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-ink/60" />
          </div>

          <div className="container-fluid">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="max-w-3xl"
            >
              <p className="font-ui text-xs uppercase tracking-[0.2em] text-red-500 mb-4">
                Installations
              </p>
              <h1 className="font-display text-4xl md:text-6xl text-white leading-tight mb-6">
                Hyundai <span className="text-red-500">Elevators</span>, Escalators &amp;{" "}
                <span className="text-red-500">Travelators</span>
              </h1>
              <p className="font-body text-base md:text-lg text-white/80 leading-relaxed">
                We install and maintain Hyundai's full range of vertical transportation
                systems — passenger and freight elevators, commercial escalators, and
                moving travelators — trusted across malls, hotels, hospitals, corporate
                parks, and residential developments nationwide.
              </p>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6 mt-10 md:mt-14 max-w-3xl"
            >
              {[
                { label: "Projects Delivered", value: `${total}+` },
                { label: "Cities Covered", value: "40+" },
                { label: "Gearless PMSM", value: `${PROJECTS.filter((p) => p.gearless).length}+` },
                { label: "Sectors Served", value: "6" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="border border-white/15 bg-white/5 backdrop-blur-sm px-4 py-3.5 md:py-4"
                >
                  <p className="font-display text-xl md:text-2xl text-white">{stat.value}</p>
                  <p className="font-ui text-[10px] md:text-xs uppercase tracking-[0.1em] text-white/50 mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ---------- SEARCH + FILTERS ---------- */}
        <section className="container-fluid -mt-5 md:-mt-6 relative z-10">
          <div className="bg-pearl rounded-2xl border border-ink/10 shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-3.5 md:p-5">
            <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
              <div className="relative w-full md:max-w-xs">
                <Search
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/40"
                />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setVisibleCount(40);
                  }}
                  placeholder="Search by client or location..."
                  className="w-full pl-9 pr-4 py-2 rounded-lg border border-ink/10 bg-white font-body text-sm text-ink placeholder:text-ink/40 focus:outline-none focus:ring-2 focus:ring-red-500/25 focus:border-red-400/40 transition"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setCategory(cat);
                      setVisibleCount(40);
                    }}
                    className={`px-3 py-1.5 rounded-full font-ui text-[11px] uppercase tracking-[0.06em] whitespace-nowrap transition-colors duration-300 ${
                      category === cat
                        ? "bg-ink text-pearl"
                        : "bg-ink/5 text-ink/60 hover:bg-ink/10"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---------- COMPACT PROJECT LIST ---------- */}
        <section className="container-fluid pt-8 md:pt-10">
          <div className="flex items-center justify-between mb-3 md:mb-4">
            <p className="font-body text-xs md:text-sm text-ink/50">
              Showing <span className="text-ink font-medium">{visible.length}</span> of{" "}
              <span className="text-ink font-medium">{filtered.length}</span> installations
            </p>
            <span className="hidden sm:flex items-center gap-1.5 font-ui text-[10px] uppercase tracking-[0.08em] text-ink/40">
              <Zap size={11} className="text-red-500" fill="currentColor" />
              Gearless PMSM
            </span>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <p className="font-body text-ink/50">No installations match your search.</p>
            </div>
          ) : (
            <div className="rounded-xl border border-ink/10 overflow-hidden bg-pearl">
              {visible.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.3, delay: Math.min(i, 15) * 0.015 }}
                  className={`group flex items-center gap-3 px-3.5 md:px-5 py-2.5 md:py-3 hover:bg-red-50/40 transition-colors duration-200 ${
                    i !== visible.length - 1 ? "border-b border-ink/[0.06]" : ""
                  } ${i % 2 === 1 ? "bg-ink/[0.015]" : ""}`}
                >
                  <span className="hidden sm:block shrink-0 font-ui text-[11px] text-ink/25 w-7 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-3">
                    <h3 className="font-display text-sm md:text-[15px] text-ink leading-snug truncate sm:shrink-0 sm:max-w-[45%]">
                      {p.title}
                    </h3>
                    <p className="font-body text-xs md:text-sm text-ink/50 leading-snug truncate">
                      {p.desc}
                    </p>
                  </div>

                  <span className="hidden md:inline-block shrink-0 font-ui text-[10px] uppercase tracking-[0.06em] text-ink/35 border border-ink/10 rounded-full px-2.5 py-1">
                    {p.category}
                  </span>

                  {p.gearless && (
                    <span
                      title="Gearless PMSM drive"
                      className="shrink-0 flex items-center justify-center w-5 h-5 rounded-full bg-red-50 text-red-500"
                    >
                      <Zap size={10} fill="currentColor" />
                    </span>
                  )}
                </motion.div>
              ))}
            </div>
          )}

          {hasMore && (
            <div className="flex justify-center mt-6">
              <button
                onClick={() => setVisibleCount((v) => v + 40)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-ink/15 font-ui text-xs uppercase tracking-[0.1em] text-ink/70 hover:bg-ink hover:text-pearl hover:border-ink transition-colors duration-300"
              >
                Load More
                <ChevronDown size={14} />
              </button>
            </div>
          )}
        </section>

        {/* ---------- MID-PAGE IMAGE BANNER ---------- */}
        <section className="container-fluid mt-16 md:mt-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative rounded-2xl overflow-hidden h-[280px] md:h-[380px] bg-ink"
          >
            <img
              src={detailImage}
              alt="Hyundai escalator installation detail"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 md:p-10 max-w-xl">
              <p className="font-ui text-xs uppercase tracking-[0.2em] text-red-400 mb-3">
                Engineering Excellence
              </p>
              <p className="font-display text-xl md:text-3xl text-white leading-snug">
                Built for durability, safety, and smooth performance — site after site.
              </p>
            </div>
          </motion.div>
        </section>
      </div>
    </Layout>
  );
}