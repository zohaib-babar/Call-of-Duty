import { useState, useEffect } from "react";

const modes = [
  { icon: "🪂", name: "Battle Royale", desc: "100 players drop on Isolated or Alcatraz. Last one standing wins." },
  { icon: "⚔️", name: "Multiplayer", desc: "5v5 classic modes including Team Deathmatch, Domination & Hardpoint." },
  { icon: "💀", name: "Zombie Mode", desc: "Survive endless waves of the undead with your squad." },
  { icon: "🏆", name: "Ranked Match", desc: "Climb from Rookie to Legendary. Prove your skill on the leaderboard." },
  { icon: "⚡", name: "Blitz Royale", desc: "Fast-paced 40-player battle with a shrinking zone from the start." },
];

const operators = [
  { icon: "🪖", name: "Ghost", faction: "Task Force 141" },
  { icon: "🎖️", name: "Price", faction: "SAS Operator" },
  { icon: "🔥", name: "Soap", faction: "Task Force 141" },
  { icon: "🦅", name: "Nikto", faction: "Shadow Company" },
  { icon: "⚡", name: "Adler", faction: "CIA Operator" },
];

const weapons = [
  {
    wClass: "Assault Rifle", name: "AK-47",
    stats: [
      { label: "Damage", val: 90, color: "#ff6a00" },
      { label: "Range", val: 75, color: "#ff6a00" },
      { label: "Fire Rate", val: 65, color: "#00aaff" },
      { label: "Control", val: 55, color: "#00aaff" },
    ],
  },
  {
    wClass: "Sniper Rifle", name: "DLQ33",
    stats: [
      { label: "Damage", val: 98, color: "#ff6a00" },
      { label: "Range", val: 95, color: "#ff6a00" },
      { label: "Fire Rate", val: 25, color: "#00aaff" },
      { label: "Control", val: 60, color: "#00aaff" },
    ],
  },
  {
    wClass: "SMG", name: "CBR4",
    stats: [
      { label: "Damage", val: 60, color: "#ff6a00" },
      { label: "Range", val: 45, color: "#ff6a00" },
      { label: "Fire Rate", val: 92, color: "#00aaff" },
      { label: "Control", val: 78, color: "#00aaff" },
    ],
  },
];

const statsData = [
  { num: "650M+", label: "Downloads" },
  { num: "150+", label: "Countries" },
  { num: "100", label: "Player BR" },
  { num: "20+", label: "Maps" },
  { num: "#1", label: "Mobile FPS" },
];

const navLinks = ["Modes", "Operators", "Weapons", "Battle Pass", "News"];

function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const handler = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return width;
}

export default function CODMobile() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState(null);
  const width = useWindowWidth();
  const isMobile = width < 768;
  const isTablet = width >= 768 && width < 1024;

  return (
    <div style={{ background: "#0a0a0f", color: "#fff", fontFamily: "'Segoe UI', sans-serif", minHeight: "100vh", overflowX: "hidden" }}>

      {/* NAV */}
      <nav style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: isMobile ? "14px 20px" : "16px 40px",
        background: "rgba(0,0,0,0.95)",
        borderBottom: "1px solid rgba(255,106,0,0.3)",
        position: "sticky", top: 0, zIndex: 100,
      }}>
        <div style={{ fontSize: isMobile ? 18 : 22, fontWeight: 700, color: "#ff6a00", letterSpacing: 2 }}>
          COD: MOBILE
        </div>

        {/* Desktop Nav Links */}
        {!isMobile && (
          <ul style={{ display: "flex", gap: isTablet ? 16 : 28, listStyle: "none", margin: 0, padding: 0 }}>
            {navLinks.map((link) => (
              <li key={link}>
                <a href="#" onClick={() => setActiveNav(link)} style={{
                  fontSize: 13, fontWeight: 600, letterSpacing: 1.5,
                  textTransform: "uppercase", textDecoration: "none",
                  color: activeNav === link ? "#ff6a00" : "rgba(255,255,255,0.7)",
                }}>
                  {link}
                </a>
              </li>
            ))}
          </ul>
        )}

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {!isMobile && (
            <button style={{
              background: "#ff6a00", color: "#fff", fontWeight: 700, fontSize: 12,
              letterSpacing: 2, textTransform: "uppercase", padding: "10px 20px",
              border: "none", cursor: "pointer",
              clipPath: "polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)",
            }}>Download Now</button>
          )}

          {/* Hamburger */}
          {isMobile && (
            <button onClick={() => setMenuOpen(!menuOpen)} style={{
              background: "none", border: "1px solid rgba(255,106,0,0.5)",
              color: "#ff6a00", fontSize: 20, cursor: "pointer", padding: "6px 10px",
            }}>
              {menuOpen ? "✕" : "☰"}
            </button>
          )}
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {isMobile && menuOpen && (
        <div style={{
          background: "#0d0d1a", borderBottom: "1px solid rgba(255,106,0,0.3)",
          padding: "20px", display: "flex", flexDirection: "column", gap: 16, zIndex: 99,
        }}>
          {navLinks.map((link) => (
            <a key={link} href="#" onClick={() => { setActiveNav(link); setMenuOpen(false); }} style={{
              fontSize: 15, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase",
              textDecoration: "none", color: activeNav === link ? "#ff6a00" : "rgba(255,255,255,0.8)",
            }}>
              {link}
            </a>
          ))}
          <button style={{
            background: "#ff6a00", color: "#fff", fontWeight: 700, fontSize: 13,
            letterSpacing: 2, textTransform: "uppercase", padding: "12px",
            border: "none", cursor: "pointer", marginTop: 8,
          }}>Download Now</button>
        </div>
      )}

      {/* HERO */}
      <div style={{
        position: "relative",
        height: isMobile ? 380 : 420,
        background: "linear-gradient(135deg,#0d0d1a 0%,#1a0a0a 50%,#0a0d1a 100%)",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        overflow: "hidden", borderBottom: "2px solid #ff6a00",
        padding: isMobile ? "0 20px" : "0",
        textAlign: "center",
      }}>
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "linear-gradient(rgba(255,106,0,0.08) 1px,transparent 1px),linear-gradient(90deg,rgba(255,106,0,0.08) 1px,transparent 1px)",
          backgroundSize: "40px 40px",
        }} />

        <div style={{
          display: "inline-flex", alignItems: "center", gap: 6,
          background: "rgba(255,0,0,0.15)", border: "1px solid rgba(255,0,0,0.3)",
          padding: "4px 12px", fontSize: 10, letterSpacing: 2, textTransform: "uppercase",
          color: "#ff4444", marginBottom: 14, zIndex: 1,
        }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#ff4444" }} />
          Season 8 Live Now
        </div>

        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 4, color: "#ff6a00", textTransform: "uppercase", marginBottom: 10, zIndex: 1 }}>
          Call of Duty
        </div>

        <div style={{ fontSize: isMobile ? 42 : 72, fontWeight: 700, lineHeight: 1, zIndex: 1, textAlign: "center" }}>
          <span style={{ color: "#ff6a00" }}>CALL</span>{" "}
          <span>OF</span>
          <br />
          <span style={{ color: "#00aaff" }}>DUTY</span>{" "}
          <span>MOBILE</span>
        </div>

        <div style={{ fontSize: isMobile ? 11 : 14, color: "rgba(255,255,255,0.5)", letterSpacing: 2, textTransform: "uppercase", marginTop: 10, zIndex: 1 }}>
          Battle Royale · Multiplayer · Ranked
        </div>

        <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap: 12, marginTop: 24, zIndex: 1, width: isMobile ? "100%" : "auto", maxWidth: 320 }}>
          <button style={{
            background: "#ff6a00", color: "#fff", fontWeight: 700, fontSize: isMobile ? 14 : 15,
            letterSpacing: 2, textTransform: "uppercase", padding: "13px 28px",
            border: "none", cursor: "pointer",
            clipPath: "polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)",
          }}>Play Now</button>
          <button style={{
            background: "transparent", color: "#00aaff", fontWeight: 700, fontSize: isMobile ? 14 : 15,
            letterSpacing: 2, textTransform: "uppercase", padding: "12px 28px",
            border: "1.5px solid #00aaff", cursor: "pointer",
            clipPath: "polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)",
          }}>Watch Trailer</button>
        </div>
      </div>

      {/* STATS BAR */}
      <div style={{
        background: "#ff6a00",
        padding: isMobile ? "20px 16px" : "24px 40px",
        display: "grid",
        gridTemplateColumns: isMobile ? "repeat(3, 1fr)" : "repeat(5, 1fr)",
        gap: 12,
      }}>
        {statsData.map((s) => (
          <div key={s.label} style={{ textAlign: "center" }}>
            <div style={{ fontSize: isMobile ? 22 : 32, fontWeight: 700, color: "#fff", lineHeight: 1 }}>{s.num}</div>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.8)", letterSpacing: 1.5, textTransform: "uppercase", marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* GAME MODES */}
      <div style={{ padding: isMobile ? "40px 20px" : "60px 40px" }}>
        <div style={{ fontSize: isMobile ? 26 : 36, fontWeight: 700, textTransform: "uppercase", letterSpacing: 3, marginBottom: 8 }}>
          Game <span style={{ color: "#ff6a00" }}>Modes</span>
        </div>
        <div style={{ width: 60, height: 3, background: "#ff6a00", marginBottom: 32 }} />
        <div style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr 1fr" : isTablet ? "repeat(3, 1fr)" : "repeat(5, 1fr)",
          gap: 16,
        }}>
          {modes.map((m) => <ModeCard key={m.name} {...m} isMobile={isMobile} />)}
        </div>
      </div>

      {/* OPERATORS */}
      <div style={{ background: "#07070f", padding: isMobile ? "40px 20px" : "60px 40px" }}>
        <div style={{ fontSize: isMobile ? 26 : 36, fontWeight: 700, textTransform: "uppercase", letterSpacing: 3, marginBottom: 8 }}>
          Featured <span style={{ color: "#00aaff" }}>Operators</span>
        </div>
        <div style={{ width: 60, height: 3, background: "#00aaff", marginBottom: 32 }} />
        <div style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "repeat(2, 1fr)" : isTablet ? "repeat(3, 1fr)" : "repeat(5, 1fr)",
          gap: 16,
        }}>
          {operators.map((op) => <OperatorCard key={op.name} {...op} />)}
        </div>
      </div>

      {/* WEAPONS */}
      <div style={{ padding: isMobile ? "40px 20px" : "60px 40px", background: "#0a0a0f" }}>
        <div style={{ fontSize: isMobile ? 26 : 36, fontWeight: 700, textTransform: "uppercase", letterSpacing: 3, marginBottom: 8 }}>
          Top <span style={{ color: "#ff6a00" }}>Weapons</span>
        </div>
        <div style={{ width: 60, height: 3, background: "#ff6a00", marginBottom: 32 }} />
        <div style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : isTablet ? "repeat(2, 1fr)" : "repeat(3, 1fr)",
          gap: 24,
        }}>
          {weapons.map((w) => <WeaponCard key={w.name} {...w} />)}
        </div>
      </div>

      {/* FOOTER */}
      <div style={{
        background: "#050508", padding: isMobile ? "30px 20px" : 40,
        textAlign: "center", borderTop: "1px solid rgba(255,106,0,0.2)",
      }}>
        <div style={{ fontSize: isMobile ? 22 : 28, fontWeight: 700, color: "#ff6a00", letterSpacing: 3, marginBottom: 12 }}>
          COD: MOBILE
        </div>
        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.25)", letterSpacing: 1 }}>
          © 2024 Activision Publishing, Inc. All rights reserved.
        </div>
      </div>
    </div>
  );
}

function ModeCard({ icon, name, desc, isMobile }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#0f0f1a",
        border: `1px solid ${hovered ? "rgba(255,106,0,0.6)" : "rgba(255,106,0,0.2)"}`,
        padding: isMobile ? "18px 14px" : "28px 22px",
        cursor: "pointer",
        transform: hovered ? "translateY(-3px)" : "none",
        transition: "all 0.25s", position: "relative", overflow: "hidden",
      }}
    >
      <div style={{
        position: "absolute", top: 0, left: 0,
        width: hovered ? "100%" : 3, height: "100%",
        background: "#ff6a00", opacity: hovered ? 0.07 : 1,
        transition: "width 0.25s",
      }} />
      <span style={{ fontSize: isMobile ? 24 : 30, marginBottom: 12, display: "block" }}>{icon}</span>
      <div style={{ fontSize: isMobile ? 15 : 20, fontWeight: 700, color: "#ff6a00", letterSpacing: 1, marginBottom: 6 }}>{name}</div>
      <div style={{ fontSize: isMobile ? 11 : 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.5 }}>{desc}</div>
    </div>
  );
}

function OperatorCard({ icon, name, faction }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "linear-gradient(160deg,#141420 0%,#0d0d18 100%)",
        border: `1px solid ${hovered ? "rgba(0,170,255,0.4)" : "rgba(255,255,255,0.07)"}`,
        overflow: "hidden", cursor: "pointer",
        transform: hovered ? "scale(1.02)" : "scale(1)",
        transition: "all 0.2s",
      }}
    >
      <div style={{
        width: "100%", height: 100,
        background: "linear-gradient(180deg,#1a1a2e 0%,#16213e 100%)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 38, borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}>{icon}</div>
      <div style={{ padding: 12 }}>
        <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: 1, marginBottom: 3 }}>{name}</div>
        <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", letterSpacing: 1, textTransform: "uppercase" }}>{faction}</div>
      </div>
    </div>
  );
}

function WeaponCard({ wClass, name, stats }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#0f0f1a",
        border: `1px solid ${hovered ? "rgba(0,170,255,0.3)" : "rgba(255,255,255,0.07)"}`,
        padding: 24, transition: "all 0.2s",
      }}
    >
      <div style={{ fontSize: 10, letterSpacing: 3, color: "#00aaff", textTransform: "uppercase", marginBottom: 8 }}>{wClass}</div>
      <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: 1, marginBottom: 16 }}>{name}</div>
      {stats.map((s) => (
        <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", width: 60, textTransform: "uppercase", letterSpacing: 1 }}>{s.label}</div>
          <div style={{ flex: 1, height: 4, background: "rgba(255,255,255,0.08)" }}>
            <div style={{ width: `${s.val}%`, height: "100%", background: s.color, transition: "width 0.6s" }} />
          </div>
        </div>
      ))}
    </div>
  );
}
