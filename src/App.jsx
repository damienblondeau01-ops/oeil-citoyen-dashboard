import { useState } from "react";

const COLORS = {
  bg: "#0f0e0c",
  bgCard: "#1a1814",
  bgHover: "#22201a",
  gold: "#c9a84c",
  goldLight: "#e8c97a",
  goldDim: "#7a6530",
  beige: "#e8e0d0",
  beigeLight: "#f5f0e8",
  beigeDim: "#a09880",
  accent: "#3d6b8f",
  accentLight: "#5a9abf",
  red: "#c04a3a",
  green: "#4a8c5c",
  border: "#2a2820",
  borderGold: "#3a3020",
};

const styles = {
  app: {
    fontFamily: "'DM Serif Display', Georgia, serif",
    background: COLORS.bg,
    color: COLORS.beige,
    minHeight: "100vh",
    display: "flex",
  },
  sidebar: {
    width: 240,
    minHeight: "100vh",
    background: COLORS.bgCard,
    borderRight: `1px solid ${COLORS.border}`,
    display: "flex",
    flexDirection: "column",
    padding: "0",
    flexShrink: 0,
  },
  sidebarLogo: {
    padding: "28px 24px 20px",
    borderBottom: `1px solid ${COLORS.border}`,
  },
  logoTitle: {
    fontFamily: "'Cinzel', serif",
    fontSize: 15,
    fontWeight: 700,
    color: COLORS.gold,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    margin: 0,
    lineHeight: 1.2,
  },
  logoSub: {
    fontFamily: "'DM Sans', sans-serif",
    fontSize: 10,
    color: COLORS.beigeDim,
    letterSpacing: "0.15em",
    textTransform: "uppercase",
    marginTop: 4,
  },
  sidebarSection: {
    padding: "20px 12px 8px",
  },
  sidebarLabel: {
    fontFamily: "'DM Sans', sans-serif",
    fontSize: 9,
    fontWeight: 700,
    letterSpacing: "0.2em",
    textTransform: "uppercase",
    color: COLORS.goldDim,
    padding: "0 12px",
    marginBottom: 6,
  },
  navItem: (active) => ({
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "9px 12px",
    borderRadius: 6,
    cursor: "pointer",
    background: active ? COLORS.bgHover : "transparent",
    borderLeft: active ? `2px solid ${COLORS.gold}` : "2px solid transparent",
    marginBottom: 2,
    transition: "all 0.15s ease",
  }),
  navIcon: { fontSize: 14, width: 18, textAlign: "center" },
  navText: (active) => ({
    fontFamily: "'DM Sans', sans-serif",
    fontSize: 13,
    color: active ? COLORS.goldLight : COLORS.beigeDim,
    fontWeight: active ? 600 : 400,
  }),
  navBadge: {
    marginLeft: "auto",
    background: COLORS.gold,
    color: COLORS.bg,
    borderRadius: 10,
    padding: "1px 7px",
    fontSize: 10,
    fontWeight: 700,
    fontFamily: "'DM Sans', sans-serif",
  },
  main: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
  },
  topbar: {
    height: 60,
    borderBottom: `1px solid ${COLORS.border}`,
    display: "flex",
    alignItems: "center",
    padding: "0 32px",
    gap: 16,
    background: COLORS.bgCard,
    flexShrink: 0,
  },
  topbarTitle: {
    fontFamily: "'Cinzel', serif",
    fontSize: 14,
    color: COLORS.gold,
    letterSpacing: "0.06em",
    flex: 1,
  },
  searchBox: {
    background: COLORS.bg,
    border: `1px solid ${COLORS.border}`,
    borderRadius: 6,
    padding: "7px 14px",
    color: COLORS.beige,
    fontFamily: "'DM Sans', sans-serif",
    fontSize: 13,
    width: 280,
    outline: "none",
  },
  planBadge: {
    background: `linear-gradient(135deg, ${COLORS.goldDim}, ${COLORS.gold})`,
    color: COLORS.bg,
    borderRadius: 4,
    padding: "4px 10px",
    fontSize: 11,
    fontWeight: 700,
    fontFamily: "'DM Sans', sans-serif",
    letterSpacing: "0.05em",
  },
  content: {
    flex: 1,
    overflow: "auto",
    padding: 32,
  },
  pageTitle: {
    fontFamily: "'Cinzel', serif",
    fontSize: 22,
    color: COLORS.beigeLight,
    marginBottom: 4,
    fontWeight: 400,
  },
  pageSub: {
    fontFamily: "'DM Sans', sans-serif",
    fontSize: 13,
    color: COLORS.beigeDim,
    marginBottom: 32,
  },
  statsRow: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: 16,
    marginBottom: 28,
  },
  statCard: {
    background: COLORS.bgCard,
    border: `1px solid ${COLORS.border}`,
    borderRadius: 10,
    padding: "20px 22px",
  },
  statLabel: {
    fontFamily: "'DM Sans', sans-serif",
    fontSize: 11,
    color: COLORS.beigeDim,
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    marginBottom: 8,
  },
  statValue: {
    fontFamily: "'Cinzel', serif",
    fontSize: 28,
    color: COLORS.goldLight,
    fontWeight: 400,
    lineHeight: 1,
    marginBottom: 6,
  },
  statChange: (pos) => ({
    fontFamily: "'DM Sans', sans-serif",
    fontSize: 12,
    color: pos ? COLORS.green : COLORS.red,
  }),
  grid2: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 20,
    marginBottom: 24,
  },
  grid3: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr",
    gap: 20,
    marginBottom: 24,
  },
  card: {
    background: COLORS.bgCard,
    border: `1px solid ${COLORS.border}`,
    borderRadius: 10,
    padding: 22,
  },
  cardTitle: {
    fontFamily: "'Cinzel', serif",
    fontSize: 13,
    color: COLORS.gold,
    letterSpacing: "0.06em",
    marginBottom: 18,
    paddingBottom: 12,
    borderBottom: `1px solid ${COLORS.border}`,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  alertItem: {
    display: "flex",
    alignItems: "flex-start",
    gap: 12,
    padding: "12px 0",
    borderBottom: `1px solid ${COLORS.border}`,
  },
  alertDot: (type) => ({
    width: 8,
    height: 8,
    borderRadius: "50%",
    background: type === "loi" ? COLORS.gold : type === "amendement" ? COLORS.accent : COLORS.green,
    marginTop: 4,
    flexShrink: 0,
  }),
  alertText: {
    fontFamily: "'DM Sans', sans-serif",
    fontSize: 13,
    color: COLORS.beige,
    lineHeight: 1.4,
  },
  alertMeta: {
    fontFamily: "'DM Sans', sans-serif",
    fontSize: 11,
    color: COLORS.beigeDim,
    marginTop: 3,
  },
  alertTag: (type) => ({
    display: "inline-block",
    fontSize: 9,
    fontWeight: 700,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    padding: "2px 6px",
    borderRadius: 3,
    background: type === "loi" ? `${COLORS.goldDim}40` : type === "amendement" ? `${COLORS.accent}30` : `${COLORS.green}30`,
    color: type === "loi" ? COLORS.gold : type === "amendement" ? COLORS.accentLight : COLORS.green,
    marginBottom: 4,
    fontFamily: "'DM Sans', sans-serif",
  }),
  deputeRow: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "10px 0",
    borderBottom: `1px solid ${COLORS.border}`,
    cursor: "pointer",
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: "50%",
    background: `linear-gradient(135deg, ${COLORS.goldDim}, ${COLORS.bgHover})`,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 13,
    color: COLORS.gold,
    fontFamily: "'Cinzel', serif",
    flexShrink: 0,
  },
  deputeName: {
    fontFamily: "'DM Sans', sans-serif",
    fontSize: 13,
    color: COLORS.beige,
    fontWeight: 500,
  },
  deputeCirco: {
    fontFamily: "'DM Sans', sans-serif",
    fontSize: 11,
    color: COLORS.beigeDim,
  },
  voteBar: {
    display: "flex",
    gap: 3,
    marginLeft: "auto",
    alignItems: "center",
  },
  voteSquare: (v) => ({
    width: 8,
    height: 8,
    borderRadius: 2,
    background: v === "pour" ? COLORS.green : v === "contre" ? COLORS.red : COLORS.border,
  }),
  groupBadge: (groupe) => {
    const colors = {
      EPR: ["#2a4a7a", "#5a8abf"],
      RN: ["#6a2a2a", "#bf5a5a"],
      NFP: ["#2a4a3a", "#5abf8a"],
      LIOT: ["#3a3a2a", "#bfbf5a"],
    };
    const c = colors[groupe] || ["#2a2a2a", "#8a8a8a"];
    return {
      background: c[0],
      color: c[1],
      borderRadius: 3,
      padding: "2px 6px",
      fontSize: 10,
      fontWeight: 700,
      fontFamily: "'DM Sans', sans-serif",
    };
  },
  exportBtn: {
    background: "transparent",
    border: `1px solid ${COLORS.borderGold}`,
    color: COLORS.gold,
    borderRadius: 5,
    padding: "6px 14px",
    fontSize: 12,
    cursor: "pointer",
    fontFamily: "'DM Sans', sans-serif",
    letterSpacing: "0.05em",
  },
  primaryBtn: {
    background: `linear-gradient(135deg, ${COLORS.goldDim}, ${COLORS.gold})`,
    border: "none",
    color: COLORS.bg,
    borderRadius: 5,
    padding: "8px 18px",
    fontSize: 12,
    cursor: "pointer",
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: 700,
    letterSpacing: "0.05em",
  },
  themePill: (active) => ({
    padding: "5px 12px",
    borderRadius: 20,
    border: `1px solid ${active ? COLORS.gold : COLORS.border}`,
    background: active ? `${COLORS.gold}20` : "transparent",
    color: active ? COLORS.gold : COLORS.beigeDim,
    fontSize: 12,
    cursor: "pointer",
    fontFamily: "'DM Sans', sans-serif",
    whiteSpace: "nowrap",
  }),
  progressBar: (pct, color) => ({
    height: 4,
    borderRadius: 2,
    background: COLORS.border,
    overflow: "hidden",
    position: "relative",
  }),
  progressFill: (pct, color) => ({
    height: "100%",
    width: `${pct}%`,
    background: color,
    borderRadius: 2,
  }),
  scrutinCard: {
    padding: "14px 0",
    borderBottom: `1px solid ${COLORS.border}`,
  },
  scrutinTitle: {
    fontFamily: "'DM Sans', sans-serif",
    fontSize: 13,
    color: COLORS.beige,
    lineHeight: 1.4,
    marginBottom: 8,
  },
  scrutinMeta: {
    fontFamily: "'DM Sans', sans-serif",
    fontSize: 11,
    color: COLORS.beigeDim,
    display: "flex",
    gap: 16,
    alignItems: "center",
    marginBottom: 10,
  },
  resultBar: {
    display: "flex",
    height: 6,
    borderRadius: 3,
    overflow: "hidden",
    gap: 2,
  },
};

const ALERTS = [
  { type: "loi", title: "PPL Vidéosurveillance algorithmique commerçants", meta: "Adopté AN · 16 fév. 2026 · En attente Sénat", theme: "Société" },
  { type: "amendement", title: "47 amendements déposés · PLF 2026 · Art. 12 taxe numérique", meta: "Commission des Finances · 24 mars 2026", theme: "Budget" },
  { type: "vote", title: "Motion de censure rejetée · 289 voix requises", meta: "Résultat : 231 pour · 24 mars 2026", theme: "Institutionnel" },
  { type: "loi", title: "PPL Protection des données personnelles des mineurs", meta: "1ère lecture · Commission des lois · 22 mars 2026", theme: "Numérique" },
  { type: "amendement", title: "Amendement 1421 · PLF Sécurité · Hausse budget DGSI +8%", meta: "Défendu par groupe EPR · 21 mars 2026", theme: "Sécurité" },
];

const DEPUTES = [
  { nom: "Paul Midy", circo: "Essonne · 6e", groupe: "EPR", votes: ["pour","pour","pour","contre","pour"] },
  { nom: "Cyrielle Chatelain", circo: "Isère · 2e", groupe: "NFP", votes: ["contre","contre","pour","pour","contre"] },
  { nom: "Hervé Saulignac", circo: "Ardèche · 1e", groupe: "NFP", votes: ["contre","pour","contre","pour","pour"] },
  { nom: "Éric Martineau", circo: "Sarthe · 4e", groupe: "LIOT", votes: ["pour","contre","pour","contre","pour"] },
];

const SCRUTINS = [
  { titre: "PPL Protection commerçants · vidéosurveillance algorithmique", date: "16 fév. 2026", pour: 60, contre: 13, abstention: 4, adopte: true },
  { titre: "PLF 2026 · Article 12 · Taxe sur les services numériques", date: "12 fév. 2026", pour: 187, contre: 201, abstention: 22, adopte: false },
  { titre: "Motion de censure · Gouvernement Bayrou", date: "24 mars 2026", pour: 231, contre: 0, abstention: 0, adopte: false },
];

const THEMES = ["Tous", "Société", "Budget", "Numérique", "Sécurité", "Environnement", "Social"];

const NAV = [
  { icon: "⚡", label: "Alertes", badge: "5", id: "alertes" },
  { icon: "📊", label: "Scrutins", id: "scrutins" },
  { icon: "👤", label: "Députés", id: "deputes" },
  { icon: "📋", label: "Textes de loi", id: "textes" },
  { icon: "🔔", label: "Mes veilles", badge: "3", id: "veilles" },
  { icon: "📤", label: "Exports", id: "exports" },
];

const NAV2 = [
  { icon: "⚙️", label: "Paramètres", id: "settings" },
  { icon: "📞", label: "Support", id: "support" },
];

export default function Dashboard() {
  const [active, setActive] = useState("alertes");
  const [activeTheme, setActiveTheme] = useState("Tous");

  const filteredAlerts = activeTheme === "Tous" ? ALERTS : ALERTS.filter(a => a.theme === activeTheme);

  return (
    <div style={styles.app}>
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=DM+Serif+Display&family=DM+Sans:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: ${COLORS.bg}; }
        ::-webkit-scrollbar-thumb { background: ${COLORS.border}; border-radius: 2px; }
        input::placeholder { color: ${COLORS.beigeDim}; }
        button:hover { opacity: 0.85; }
      `}</style>

      {/* SIDEBAR */}
      <aside style={styles.sidebar}>
        <div style={styles.sidebarLogo}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            <div style={{
              width: 32, height: 32, borderRadius: 8,
              background: `linear-gradient(135deg, ${COLORS.goldDim}, ${COLORS.gold})`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 16,
            }}>🏛</div>
            <div>
              <p style={styles.logoTitle}>L'Œil Citoyen</p>
              <p style={styles.logoSub}>Intelligence Parlementaire</p>
            </div>
          </div>
          <div style={styles.planBadge}>Plan Pro · Cabinet</div>
        </div>

        <div style={{ flex: 1, padding: "16px 12px" }}>
          <p style={styles.sidebarLabel}>Navigation</p>
          {NAV.map(n => (
            <div key={n.id} style={styles.navItem(active === n.id)} onClick={() => setActive(n.id)}>
              <span style={styles.navIcon}>{n.icon}</span>
              <span style={styles.navText(active === n.id)}>{n.label}</span>
              {n.badge && <span style={styles.navBadge}>{n.badge}</span>}
            </div>
          ))}

          <p style={{ ...styles.sidebarLabel, marginTop: 24 }}>Compte</p>
          {NAV2.map(n => (
            <div key={n.id} style={styles.navItem(active === n.id)} onClick={() => setActive(n.id)}>
              <span style={styles.navIcon}>{n.icon}</span>
              <span style={styles.navText(active === n.id)}>{n.label}</span>
            </div>
          ))}
        </div>

        <div style={{ padding: "16px", borderTop: `1px solid ${COLORS.border}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ ...styles.avatar, width: 30, height: 30, fontSize: 12 }}>DC</div>
            <div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: COLORS.beige, fontWeight: 500 }}>Damien C.</p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: COLORS.beigeDim }}>Cabinet · Admin</p>
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN */}
      <main style={styles.main}>
        {/* TOPBAR */}
        <div style={styles.topbar}>
          <p style={styles.topbarTitle}>
            {active === "alertes" && "Tableau de bord · Alertes"}
            {active === "scrutins" && "Scrutins · Assemblée nationale"}
            {active === "deputes" && "Suivi · Députés ciblés"}
            {active === "textes" && "Textes de loi"}
            {active === "veilles" && "Mes veilles personnalisées"}
            {active === "exports" && "Exports de données"}
          </p>
          <input style={styles.searchBox} placeholder="🔍  Rechercher un texte, un député, un thème…" />
          <button style={styles.exportBtn}>⬇ Export CSV</button>
        </div>

        {/* CONTENT */}
        <div style={styles.content}>

          {/* PAGE ALERTES */}
          {active === "alertes" && (
            <>
              <h1 style={styles.pageTitle}>Vue d'ensemble</h1>
              <p style={styles.pageSub}>Mardi 24 mars 2026 · 5 nouvelles alertes depuis hier</p>

              {/* Stats */}
              <div style={styles.statsRow}>
                {[
                  { label: "Scrutins ce mois", value: "47", change: "+12 vs mois dernier", pos: true },
                  { label: "Amendements suivis", value: "284", change: "+38 cette semaine", pos: true },
                  { label: "Députés ciblés", value: "23", change: "3 inactifs", pos: false },
                  { label: "Textes en veille", value: "12", change: "2 adoptés récemment", pos: true },
                ].map((s, i) => (
                  <div key={i} style={styles.statCard}>
                    <p style={styles.statLabel}>{s.label}</p>
                    <p style={styles.statValue}>{s.value}</p>
                    <p style={styles.statChange(s.pos)}>
                      {s.pos ? "↑" : "↓"} {s.change}
                    </p>
                  </div>
                ))}
              </div>

              <div style={styles.grid3}>
                {/* Alertes */}
                <div style={styles.card}>
                  <div style={styles.cardTitle}>
                    <span>⚡ Alertes récentes</span>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      {THEMES.slice(0, 5).map(t => (
                        <button key={t} style={styles.themePill(activeTheme === t)} onClick={() => setActiveTheme(t)}>{t}</button>
                      ))}
                    </div>
                  </div>
                  {filteredAlerts.map((a, i) => (
                    <div key={i} style={styles.alertItem}>
                      <div style={styles.alertDot(a.type)} />
                      <div style={{ flex: 1 }}>
                        <div style={styles.alertTag(a.type)}>{a.type}</div>
                        <p style={styles.alertText}>{a.title}</p>
                        <p style={styles.alertMeta}>{a.meta}</p>
                      </div>
                      <span style={{ color: COLORS.beigeDim, fontSize: 16, cursor: "pointer" }}>›</span>
                    </div>
                  ))}
                </div>

                {/* Scrutins récents mini */}
                <div style={styles.card}>
                  <div style={styles.cardTitle}>📊 Derniers scrutins</div>
                  {SCRUTINS.map((s, i) => (
                    <div key={i} style={styles.scrutinCard}>
                      <p style={{ ...styles.scrutinMeta, marginBottom: 6 }}>
                        <span>{s.date}</span>
                        <span style={{
                          padding: "2px 7px", borderRadius: 3, fontSize: 10, fontWeight: 700,
                          background: s.adopte ? `${COLORS.green}25` : `${COLORS.red}25`,
                          color: s.adopte ? COLORS.green : COLORS.red,
                          fontFamily: "'DM Sans', sans-serif",
                        }}>{s.adopte ? "ADOPTÉ" : "REJETÉ"}</span>
                      </p>
                      <p style={{ ...styles.scrutinTitle, marginBottom: 8, fontSize: 12 }}>{s.titre}</p>
                      <div style={styles.resultBar}>
                        <div style={{ height: 6, borderRadius: 3, background: COLORS.green, flex: s.pour }} />
                        <div style={{ height: 6, borderRadius: 3, background: COLORS.red, flex: s.contre }} />
                        <div style={{ height: 6, borderRadius: 3, background: COLORS.border, flex: s.abstention || 1 }} />
                      </div>
                      <p style={{ ...styles.alertMeta, marginTop: 6 }}>
                        Pour {s.pour} · Contre {s.contre} {s.abstention ? `· Abs. ${s.abstention}` : ""}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* PAGE DEPUTES */}
          {active === "deputes" && (
            <>
              <h1 style={styles.pageTitle}>Suivi des députés</h1>
              <p style={styles.pageSub}>23 députés suivis · Historique de votes sur vos thèmes de veille</p>

              <div style={styles.grid2}>
                <div style={styles.card}>
                  <div style={styles.cardTitle}>
                    <span>👤 Députés ciblés</span>
                    <button style={styles.primaryBtn}>+ Ajouter</button>
                  </div>
                  {DEPUTES.map((d, i) => (
                    <div key={i} style={styles.deputeRow}>
                      <div style={styles.avatar}>{d.nom[0]}</div>
                      <div>
                        <p style={styles.deputeName}>{d.nom}</p>
                        <p style={styles.deputeCirco}>{d.circo}</p>
                      </div>
                      <span style={styles.groupBadge(d.groupe)}>{d.groupe}</span>
                      <div style={styles.voteBar}>
                        {d.votes.map((v, j) => <div key={j} style={styles.voteSquare(v)} />)}
                      </div>
                    </div>
                  ))}
                </div>

                <div style={styles.card}>
                  <div style={styles.cardTitle}>📈 Cohérence de vote</div>
                  {[
                    { groupe: "EPR", pct: 87, color: COLORS.accentLight },
                    { groupe: "NFP", pct: 92, color: COLORS.green },
                    { groupe: "RN", pct: 95, color: COLORS.red },
                    { groupe: "LIOT", pct: 61, color: COLORS.gold },
                  ].map((g, i) => (
                    <div key={i} style={{ marginBottom: 18 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: COLORS.beige }}>{g.groupe}</span>
                        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: g.color, fontWeight: 600 }}>{g.pct}%</span>
                      </div>
                      <div style={styles.progressBar(g.pct, g.color)}>
                        <div style={styles.progressFill(g.pct, g.color)} />
                      </div>
                    </div>
                  ))}
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: COLORS.beigeDim, marginTop: 16 }}>
                    % de votes conformes à la ligne de groupe · 17e législature
                  </p>
                </div>
              </div>
            </>
          )}

          {/* PAGE SCRUTINS */}
          {active === "scrutins" && (
            <>
              <h1 style={styles.pageTitle}>Scrutins · Assemblée nationale</h1>
              <p style={styles.pageSub}>17e législature · 847 scrutins indexés · Mise à jour quotidienne</p>

              <div style={styles.card}>
                <div style={styles.cardTitle}>
                  <span>Liste des scrutins</span>
                  <button style={styles.exportBtn}>⬇ Export Excel</button>
                </div>
                {[...SCRUTINS, ...SCRUTINS].map((s, i) => (
                  <div key={i} style={styles.scrutinCard}>
                    <div style={styles.scrutinMeta}>
                      <span>{s.date}</span>
                      <span style={{
                        padding: "2px 7px", borderRadius: 3, fontSize: 10, fontWeight: 700,
                        background: s.adopte ? `${COLORS.green}25` : `${COLORS.red}25`,
                        color: s.adopte ? COLORS.green : COLORS.red,
                        fontFamily: "'DM Sans', sans-serif",
                      }}>{s.adopte ? "ADOPTÉ" : "REJETÉ"}</span>
                      <span style={{ marginLeft: "auto", color: COLORS.gold, cursor: "pointer", fontSize: 12 }}>Voir le détail →</span>
                    </div>
                    <p style={styles.scrutinTitle}>{s.titre}</p>
                    <div style={{ ...styles.resultBar, height: 8, marginTop: 10 }}>
                      <div style={{ height: 8, borderRadius: 3, background: COLORS.green, flex: s.pour }} />
                      <div style={{ height: 8, borderRadius: 3, background: COLORS.red, flex: s.contre || 1 }} />
                      <div style={{ height: 8, borderRadius: 3, background: COLORS.border, flex: s.abstention || 1 }} />
                    </div>
                    <p style={{ ...styles.alertMeta, marginTop: 8 }}>
                      ✅ Pour {s.pour} &nbsp;·&nbsp; ❌ Contre {s.contre} &nbsp;·&nbsp; — Abstention {s.abstention || 0}
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* PAGE VEILLES */}
          {active === "veilles" && (
            <>
              <h1 style={styles.pageTitle}>Mes veilles personnalisées</h1>
              <p style={styles.pageSub}>Alertes automatiques par thème, mot-clé ou député</p>

              <div style={styles.grid2}>
                {[
                  { nom: "IA & Numérique", keywords: ["intelligence artificielle", "algorithme", "RGPD"], actif: true, freq: "Temps réel" },
                  { nom: "Sécurité intérieure", keywords: ["vidéosurveillance", "DGSI", "maintien ordre"], actif: true, freq: "Quotidien" },
                  { nom: "Budget & Fiscalité", keywords: ["PLF", "taxe numérique", "PLFSS"], actif: false, freq: "Hebdo" },
                ].map((v, i) => (
                  <div key={i} style={{ ...styles.card, opacity: v.actif ? 1 : 0.6 }}>
                    <div style={styles.cardTitle}>
                      <span>{v.nom}</span>
                      <div style={{
                        width: 8, height: 8, borderRadius: "50%",
                        background: v.actif ? COLORS.green : COLORS.border,
                        boxShadow: v.actif ? `0 0 6px ${COLORS.green}` : "none",
                      }} />
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>
                      {v.keywords.map((k, j) => (
                        <span key={j} style={{ ...styles.themePill(false), fontSize: 11 }}>{k}</span>
                      ))}
                    </div>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: COLORS.beigeDim }}>
                      Fréquence : <span style={{ color: COLORS.gold }}>{v.freq}</span>
                    </p>
                  </div>
                ))}
                <div style={{ ...styles.card, border: `1px dashed ${COLORS.borderGold}`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", minHeight: 140 }}>
                  <div style={{ textAlign: "center" }}>
                    <p style={{ fontSize: 24, marginBottom: 8 }}>+</p>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: COLORS.beigeDim }}>Nouvelle veille</p>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* PAGE EXPORTS */}
          {active === "exports" && (
            <>
              <h1 style={styles.pageTitle}>Exports de données</h1>
              <p style={styles.pageSub}>Téléchargez les données brutes pour vos analyses</p>

              <div style={styles.grid2}>
                {[
                  { titre: "Votes individuels · 17e législature", desc: "857 000 lignes · Député × Scrutin × Position", format: "CSV / Excel", taille: "~45 MB" },
                  { titre: "Scrutins complets", desc: "847 scrutins · Résultats + métadonnées", format: "CSV / JSON", taille: "~2 MB" },
                  { titre: "Députés actifs", desc: "577 députés · Données biographiques + groupes", format: "CSV / JSON", taille: "~800 KB" },
                  { titre: "Amendements déposés", desc: "96 000 amendements · Auteur + texte + sort", format: "CSV", taille: "~12 MB" },
                  { titre: "Dossiers législatifs", desc: "Textes complets + étapes + vie-publique.fr", format: "JSON", taille: "~8 MB" },
                  { titre: "Export personnalisé", desc: "Filtrez par thème, date, groupe, député", format: "À la demande", taille: "Variable" },
                ].map((e, i) => (
                  <div key={i} style={styles.card}>
                    <p style={{ fontFamily: "'Cinzel', serif", fontSize: 13, color: COLORS.gold, marginBottom: 8 }}>{e.titre}</p>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: COLORS.beigeDim, marginBottom: 12, lineHeight: 1.5 }}>{e.desc}</p>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div>
                        <span style={{ ...styles.alertTag("loi"), marginRight: 6 }}>{e.format}</span>
                        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: COLORS.beigeDim }}>{e.taille}</span>
                      </div>
                      <button style={styles.primaryBtn}>⬇ Télécharger</button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

        </div>
      </main>
    </div>
  );
}
