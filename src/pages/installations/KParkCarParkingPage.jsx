import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, Layers, ChevronDown } from "lucide-react";
import Layout from "../../components/layout/Layout";

// Add these two images to your assets folder:
// src/assets/installations/kpark-hero.jpg
// src/assets/installations/kpark-detail.jpg
import heroImage from "../../assets/installations/kpark-hero.jpg";
import detailImage from "../../assets/installations/kpark-detail.jpg";

// ---- Raw project data ----
const RAW_DATA = `
Akshar Inspire, Mumbai
Agarwal Residency, Bangalore
Ambuja Realty, Kolkata (Mini rotary)
Ansal Plaza, Greater NOIDA
Arihant Group, Kolkata (5-Level Puzzle)
Atithi Builders' Raia, Mumbai
Avani 'Vinayak Blessings' apartments, Mumbai
Bageecha Hotels, Pune
Bahaar Cinema, Mumbai
Bapa Rashi Developers' residential tower project, Mumbai (Tower)
BBJ Worldwide, Mumbai (Mini rotary)
Bengal Peerless' 'Axis Mall', Kolkata (Mini rotary & 5 stage Puzzle)
Brigade Enterprises' Brigade Solitaire, Bangalore
Chanchaldas Builders' residential complex, Mumbai
Chintamani Estates' comml.& res. Complex
Chintamani Commercial's KP Auram, Mumbai
Cosmos Constructions, Mumbai
Chintamani Estates' comml.& res. complex (4 Level Puzzle)
Dallas Tower's Harsha Dalmia, Kolkata
Dev Land Housing Ltd's 'DLH Junction', Mumbai
Dharamshi Securities, Mumbai (Mini rotary)
Dhara Enterprises, Mumbai
Ekta 'Heritage' apartments, Mumbai
Ekta 'World' apartments, Mumbai
Ekta 'Lilou Villa' apartments, Mumbai
Ekta 'Amenity' apartments, Mumbai
Evershine Greens residential complex, Mumbai (3 Level Puzzle)
Gandhinagar Varsha CHS, Mumbai
Globus mall and theatre, Mumbai
Gorkap Properties' Dilkap Chamber, Mumbai
Hotel 'Red Fox' (Lemon tree group), New Delhi
Hyacinth Hotels' Lemon tree Hotel', Delhi
Jagdamba House office complex, Mumbai
J Gala Builders, Mumbai
JPV Realtors, Mumbai (Hydraulic Pit Type Jacks)
Kalpataru office complex, Mumbai (Pit Type Puzzle)
Kumar 'Pacific Mall', Pune
Kunnel Engineers' 'Puthran Plaza', Cochin (4 Level Puzzle)
Lemon Tree Hotel, Chandigarh
Lido Cinema (By G Corp Ltd.), Bangalore (2 Level Puzzle & Jacks)
Mangalam Developers' Prithvi Emperor res.compl., Mumbai (Mini rotary)
Moonlight Developers' Landmark Platinum, Mumbai (Hydraulic Pit Type Puzzle)
Nagpur Improvement Trust (Towers)
Nandivardhan Constructions' Oasis Silverstone, Mumbai
Neelyog Square mall & multiplex, Mumbai (Mini rotary)
Neeta Developers, Mumbai (Hydraulic Puzzle & Cantilever)
Paras 'Down Town Square', Chandigarh
Platinum group's residential project, Mumbai
Polyhose India's SPIC Annex Bldg, Chennai (4 Level Puzzle)
Prestige Solitaire office complex, Bangalore (2 Level Puzzle & Jacks)
Rajendra Ent. res.compl., Mumbai (Mini rotary)
Rajendra 'Inzio', Mumbai
Raviraj Properties' residential project, Mumbai
Redfox Hotels, Delhi
RP Builders' residential complex, Mumbai
Rupa Infotech's 'Rupa Solitaire', Mumbai
Sahara Residency, Mumbai
Shilpi Developers' residential project, Mumbai
Shitosh Ent. res.compl., Mumbai (Hydraulic Pit Type Puzzle)
Shrinidhi residential complex, Mumbai
Shubham Group's Diamond Garden, Mumbai (Cantilever)
Sky Sonal Builders' residential complex, Mumbai
Swapnali Bhosale Constructions' 'God's Blessings', Pune
Shwesh House office & residential complex
Shreenathji Devvelopers' Shreeji Urban, Mumbai (Cantilever & Jacks)
SS Builders' Swarna Anant, Mumbai (Cantilever & Jacks)
South Ville, Mumbai (3 Level Puzzle)
Star Industrial Development, Kolkata
Umiya Builders' commercial complex, Bangalore
Union Park residential complex, Mumbai (Pit Type Puzzle)
Vidhata residential complex, Mumbai (4 level Puzzle)
Universal Builders' commercial-cum-residential complex, Mumbai (Mini rotary)
Universal Housing, Mumbai
Vidhya Mechanical Parking, Tanzania (2 Level Puzzle & Jacks)
Viva Collage, Jallandhar
Wellington Business Park, Mumbai
ZF Poonawalla group, Mumbai (Pit Type Puzzle)
`.trim();

// ---- System type detection from parenthetical text ----
function detectSystemType(line) {
  const t = line.toLowerCase();
  if (t.includes("mini rotary")) return "Mini Rotary";
  if (t.includes("puzzle")) return "Puzzle Parking";
  if (t.includes("cantilever")) return "Cantilever";
  if (t.includes("jacks")) return "Hydraulic Jacks";
  if (t.includes("tower")) return "Tower Parking";
  if (t.includes("pit type")) return "Pit Type";
  return "Standard";
}

// ---- Category detection (property type) ----
function categorize(title) {
  const t = title.toLowerCase();
  if (t.includes("hotel") || t.includes("resort")) return "Hospitality";
  if (t.includes("mall") || t.includes("cinema") || t.includes("theatre") || t.includes("multiplex"))
    return "Retail & Entertainment";
  if (
    t.includes("residential") ||
    t.includes("apartments") ||
    t.includes("chs") ||
    t.includes("residency") ||
    t.includes("res.compl") ||
    t.includes("housing")
  )
    return "Residential";
  if (t.includes("office") || t.includes("business park") || t.includes("commercial") || t.includes("comml"))
    return "Commercial & Corporate";
  return "Others";
}

// ---- Parse the raw text into structured data ----
function parseData() {
  return RAW_DATA.split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line, idx) => {
      const clean = line.replace(/[''‘’]/g, "'");
      const match = clean.match(/^(.*?),?\s*\(([^)]+)\)$/);
      const title = match ? match[1].trim() : clean;
      const systemNote = match ? match[2].trim() : "";
      return {
        id: idx,
        title,
        systemNote,
        systemType: detectSystemType(clean),
        category: categorize(clean),
      };
    });
}

const PROJECTS = parseData();
const CATEGORIES = [
  "All",
  "Residential",
  "Commercial & Corporate",
  "Retail & Entertainment",
  "Hospitality",
  "Others",
];

export default function KParkCarParkingPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(40);

  const filtered = useMemo(() => {
    return PROJECTS.filter((p) => {
      const matchesCategory = category === "All" || p.category === category;
      const matchesQuery =
        query.trim() === "" ||
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.systemNote.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  const total = PROJECTS.length;
  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;
  const puzzleCount = PROJECTS.filter((p) => p.systemType === "Puzzle Parking").length;

  return (
    <Layout>
      <div className="pb-20 md:pb-28">
        {/* ---------- HERO ---------- */}
        <section className="relative pt-32 md:pt-40 pb-16 md:pb-20 overflow-hidden bg-ink">
          <div className="absolute inset-0 -z-10 bg-ink">
            <img
              src={heroImage}
              alt="K-Park car parking system installation"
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
                <span className="text-red-500">K-Park</span> Car Parking Systems from Kinetic
              </h1>
              <p className="font-body text-base md:text-lg text-white/80 leading-relaxed">
                K-Park delivers smart, space-efficient car parking systems from Kinetic —
                rotary, puzzle, cantilever, tower, and hydraulic pit-type solutions —
                designed to maximize vehicle capacity in tight urban footprints while
                keeping entry, exit, and retrieval fast and effortless.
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
                { label: "Cities Covered", value: "12+" },
                { label: "Puzzle Systems", value: `${puzzleCount}+` },
                { label: "Sectors Served", value: "4" },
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
              <Layers size={11} className="text-red-500" />
              System Type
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

                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-sm md:text-[15px] text-ink leading-snug truncate">
                      {p.title}
                    </h3>
                  </div>

                  <span className="hidden md:inline-block shrink-0 font-ui text-[10px] uppercase tracking-[0.06em] text-ink/35 border border-ink/10 rounded-full px-2.5 py-1">
                    {p.category}
                  </span>

                  {p.systemType !== "Standard" && (
                    <span className="shrink-0 flex items-center gap-1 font-ui text-[10px] uppercase tracking-[0.05em] text-red-500 bg-red-50 rounded-full px-2.5 py-1">
                      <Layers size={10} />
                      <span className="hidden sm:inline">{p.systemType}</span>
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
              alt="K-Park puzzle parking system detail"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 md:p-10 max-w-xl">
              <p className="font-ui text-xs uppercase tracking-[0.2em] text-red-400 mb-3">
                Space-Efficient Engineering
              </p>
              <p className="font-display text-xl md:text-3xl text-white leading-snug">
                Rotary, puzzle, cantilever & tower systems — built for India's densest cities.
              </p>
            </div>
          </motion.div>
        </section>
      </div>
    </Layout>
  );
}