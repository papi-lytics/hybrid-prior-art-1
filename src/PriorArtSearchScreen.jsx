import { useState, useRef } from "react";
import {
  Search,
  Home,
  ChevronRight,
  ChevronDown,
  ChevronLeft,
  ChevronsRight,
  HelpCircle,
  Download,
  Filter,
  Clock,
  Sparkles,
  ListFilter,
  SearchCode,
  Plus,
  X,
  Info,
  CheckCheck,
  Target,
  Check,
  ArrowUp,
  ArrowLeft,
  FileText,
  Lightbulb,
  MessageSquare,
  PanelLeftClose,
  PanelRightClose,
  CircleDot,
  Puzzle,
  Award,
  GitGraph,
  Globe,
  ListPlus,
  Calendar,
} from "lucide-react";

/* ───────────────────────── design tokens ───────────────────────── */
const colors = {
  bgDefault: "#f5f6f6",
  bgWhite: "#ffffff",
  bgSurfaceOverlay: "rgba(255,255,255,0.4)",
  borderPrimary: "#ccd1d5",
  borderLight: "#dbdee1",
  borderAccent: "#edeef0",
  textPrimary: "#232529",
  textSecondary: "#636c77",
  textTertiary: "#7e8892",
  textFieldSecondary: "#646b78",
  greenPrimary: "#036246",
  greenMuted: "#edf8f4",
  greenMutedAlt: "#ecfef4",
  greenDark: "#297a65",
  greenText: "#007a57",
  greenAccentBg: "#f0faeb",
  greenAccentBorder: "#96da7c",
  greenAccentText: "#306922",
  greenBorderDark: "#194c3e",
  greenBorder: "#012d22",
};

const font = {
  family: "'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif",
};

/* ───────────────────────── helper components ───────────────────── */

function Badge({ icon, label, variant = "default", onClick }) {
  const styles = {
    default: {
      bg: colors.bgWhite,
      border: colors.borderAccent,
      color: colors.textPrimary,
    },
    secondary: {
      bg: colors.bgWhite,
      border: colors.borderAccent,
      color: colors.textFieldSecondary,
    },
    accent: {
      bg: colors.greenAccentBg,
      border: colors.greenAccentBorder,
      color: colors.greenAccentText,
    },
  };
  const s = styles[variant];
  return (
    <div
      onClick={onClick}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        padding: "2px 8px",
        borderRadius: variant === "accent" ? 4 : 8,
        border: `1px solid ${s.border}`,
        backgroundColor: s.bg,
        cursor: onClick ? "pointer" : "default",
        boxShadow: "0 2px 2px rgba(0,0,0,0.04)",
        height: 26,
        fontSize: 12,
        fontWeight: 400,
        color: s.color,
        whiteSpace: "nowrap",
      }}
    >
      {icon}
      <span>{label}</span>
    </div>
  );
}

function QualificationBadge({ label }) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        padding: "4px 8px",
        borderRadius: 100,
        border: `1px solid ${colors.borderPrimary}`,
        backgroundColor: colors.bgWhite,
        fontSize: 12,
        color: colors.textPrimary,
      }}
    >
      <Check size={14} color={colors.greenPrimary} />
      <span>{label}</span>
    </div>
  );
}

function IconButton({ children, size = 32, onClick, style: extraStyle }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: size,
        height: size,
        borderRadius: 4,
        border: "none",
        background: "transparent",
        cursor: "pointer",
        padding: 6,
        color: colors.textSecondary,
        ...extraStyle,
      }}
    >
      {children}
    </button>
  );
}

function FilterField({ label, placeholder }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <span
        style={{
          fontSize: 14,
          fontWeight: 500,
          color: colors.textPrimary,
        }}
      >
        {label}
      </span>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 32,
          padding: "0 8px",
          borderRadius: 4,
          border: `1px solid ${colors.borderLight}`,
          backgroundColor: colors.bgWhite,
        }}
      >
        <span style={{ fontSize: 14, color: colors.textFieldSecondary }}>
          {placeholder}
        </span>
      </div>
    </div>
  );
}

/* ── Claim query row ── */
function ClaimRow({ label, text }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 16,
        padding: "8px 16px",
        borderBottom: `1px solid ${colors.borderAccent}`,
      }}
    >
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 4,
          }}
        >
          <Badge
            icon={<ListFilter size={14} />}
            label={label}
          />
        </div>
        <div style={{ padding: "6px 8px 0", fontSize: 14, lineHeight: 1.5, color: colors.textPrimary }}>
          {text}
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <Badge
          icon={<GitGraph size={12} />}
          label="AND"
          variant="default"
        />
      </div>
    </div>
  );
}

/* ── Helper: highlight keywords in text ── */
function HighlightText({ text, keywords }) {
  if (!keywords || keywords.length === 0) return <span>{text}</span>;
  const pattern = new RegExp(`(${keywords.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
  const parts = text.split(pattern);
  return (
    <>
      {parts.map((part, i) =>
        keywords.some(k => k.toLowerCase() === part.toLowerCase()) ? (
          <strong key={i}>{part}</strong>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

const claimsMatchText = `in water purification, sea-water desalination, waste water treatment, brackish water treatment, industrial ... membrane". 19. Use of an antimicrobial water treatment membrane in antimicrobial water purification processes ... comprising sea- water desalination, waste water treatment, brackish water treatment, industrial`;
const highlightKeywords = ["water purification", "water treatment", "desalination", "purification"];

/* ── Patent result card ── */
function PatentCard({ selected, onToggle, showClaimsMatch }) {
  return (
    <div
      style={{
        border: `1px solid ${colors.borderPrimary}`,
        borderRadius: 8,
        backgroundColor: colors.bgWhite,
        padding: "16px 16px 8px",
        display: "flex",
        flexDirection: "column",
        gap: 16,
        cursor: "pointer",
      }}
      onClick={onToggle}
    >
      {/* header */}
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 4,
            padding: "2px 4px",
            borderRadius: 4,
            border: `1px solid ${colors.borderPrimary}`,
          }}
        >
          <Target size={14} color={colors.textSecondary} />
          <span style={{ fontSize: 12, fontWeight: 400, color: colors.textPrimary }}>22.3</span>
        </div>
        <span style={{ fontSize: 14, fontWeight: 600, color: colors.textSecondary }}>
          US-1002345-B2
        </span>
      </div>

      {/* title */}
      <div
        style={{
          fontSize: 16,
          fontWeight: 600,
          color: colors.textPrimary,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
      >
        Cryogenic Vial with Enhanced Thermal Isolation for Exobiological Samples
      </div>

      {/* metadata */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <MetaRow label="Inventors" value="Maria Alvarez" />
        <MetaRow label="Assignee" value="Weyland-Yutani Research Labs" />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: 14, color: colors.textFieldSecondary }}>Dates</span>
          <div style={{ display: "flex", gap: 8, fontSize: 14 }}>
            <DateField label="Priority" value="1998-12-04" />
            <DateField label="Filing" value="1999-07-22" />
            <DateField label="Publish" value="2002-03-12" />
          </div>
        </div>
      </div>

      {/* claims match — only in searched state */}
      {showClaimsMatch && (
        <div
          style={{
            borderTop: `1px solid ${colors.borderAccent}`,
            paddingTop: 12,
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          <span style={{ fontSize: 14, color: colors.textFieldSecondary }}>Claims Match</span>
          <p style={{ fontSize: 14, color: colors.textPrimary, lineHeight: 1.6, margin: 0 }}>
            <HighlightText text={claimsMatchText} keywords={highlightKeywords} />
          </p>
        </div>
      )}

      {/* footer */}
      <div
        style={{
          borderTop: `1px solid ${colors.borderAccent}`,
          paddingTop: 8,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, color: colors.textSecondary }}>
          <CheckCheck size={16} color={colors.textSecondary} />
          PreAIA
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <QualificationBadge label="102(a)" />
          <QualificationBadge label="102(a)" />
          <QualificationBadge label="102(a)" />
        </div>
      </div>
    </div>
  );
}

function MetaRow({ label, value }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <span style={{ fontSize: 14, color: colors.textFieldSecondary }}>{label}</span>
      <span style={{ fontSize: 14, color: colors.textPrimary }}>{value}</span>
    </div>
  );
}

function DateField({ label, value }) {
  return (
    <span style={{ display: "inline-flex", gap: 4, alignItems: "center" }}>
      <span style={{ fontSize: 12, fontWeight: 700, color: colors.textPrimary }}>{label}</span>
      <span style={{ fontSize: 14, color: colors.textPrimary }}>{value}</span>
    </span>
  );
}

/* ── AI Chat suggestion card ── */
function SuggestionCard({ text, highlighted }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: "12px 8px",
        borderRadius: 8,
        border: `1px solid ${highlighted ? colors.greenBorderDark : colors.borderAccent}`,
        backgroundColor: colors.bgWhite,
        cursor: "pointer",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <IconButton size={32} style={{ color: colors.greenPrimary, flexShrink: 0 }}>
        <MessageSquare size={16} />
      </IconButton>
      <span style={{ fontSize: 14, color: colors.textSecondary, flex: 1 }}>{text}</span>
    </div>
  );
}

/* ── Tooltip wrapper ── */
function Tooltip({ text, children }) {
  const [show, setShow] = useState(false);
  return (
    <div
      style={{ position: "relative", display: "inline-flex" }}
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
    >
      {children}
      {show && (
        <div
          style={{
            position: "absolute",
            top: "calc(100% + 8px)",
            left: "50%",
            transform: "translateX(-50%)",
            backgroundColor: colors.textPrimary,
            color: colors.borderAccent,
            fontSize: 12,
            padding: "6px 12px",
            borderRadius: 4,
            whiteSpace: "nowrap",
            zIndex: 100,
            pointerEvents: "none",
          }}
        >
          {text}
          <div
            style={{
              position: "absolute",
              bottom: "100%",
              left: "50%",
              transform: "translateX(-50%)",
              width: 0,
              height: 0,
              borderLeft: "5px solid transparent",
              borderRight: "5px solid transparent",
              borderBottom: `5px solid ${colors.textPrimary}`,
            }}
          />
        </div>
      )}
    </div>
  );
}

/* ─────────────── SearchHistoryCard ─────────────── */
function SearchHistoryCard({ patentLabel, stats, mode, items, booleanQuery }) {
  return (
    <div
      style={{
        border: `1px solid ${colors.borderLight}`,
        borderRadius: 8,
        padding: 8,
        display: "flex",
        flexDirection: "column",
        gap: 8,
      }}
    >
      {/* header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 4px" }}>
        <span
          style={{
            fontSize: 12,
            fontWeight: 700,
            color: colors.textFieldSecondary,
            backgroundColor: colors.bgDefault,
            padding: "0 4px",
            borderRadius: 4,
          }}
        >
          {patentLabel}
        </span>
        <span style={{ fontSize: 12, color: colors.textFieldSecondary }}>{stats}</span>
      </div>

      {/* item rows */}
      <div style={{ display: "flex", flexDirection: "column" }}>
        {items.map((item, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 4,
              padding: 4,
            }}
          >
            <span style={{ flexShrink: 0, color: colors.textPrimary, display: "flex" }}>{item.icon}</span>
            <span
              style={{
                fontSize: 12,
                color: colors.textPrimary,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {item.text}
            </span>
          </div>
        ))}

        {/* boolean query preview */}
        {booleanQuery && (
          <div
            style={{
              backgroundColor: colors.bgDefault,
              borderRadius: 8,
              padding: 4,
              marginTop: 0,
            }}
          >
            <p
              style={{
                fontSize: 12,
                fontFamily: "'Andale Mono', monospace",
                color: colors.textFieldSecondary,
                lineHeight: "16px",
                letterSpacing: "-1.08px",
                overflow: "hidden",
                textOverflow: "ellipsis",
                display: "-webkit-box",
                WebkitLineClamp: 6,
                WebkitBoxOrient: "vertical",
              }}
            >
              {booleanQuery}
            </p>
          </div>
        )}
      </div>

      {/* view search button */}
      <button
        style={{
          width: "100%",
          height: 24,
          border: `1px solid ${colors.borderLight}`,
          borderRadius: 4,
          backgroundColor: colors.bgWhite,
          fontSize: 12,
          color: colors.textPrimary,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        View Search
      </button>
    </div>
  );
}

/* ═══════════════════════════ MAIN COMPONENT ═══════════════════════ */
export default function PriorArtSearchScreen() {
  const [selectedPatents, setSelectedPatents] = useState(new Set());
  const [leftTab, setLeftTab] = useState(null); // null | "filters" | "history"
  const filterOpen = leftTab !== null;
  const [chatOpen, setChatOpen] = useState(false);
  const [searchMode, setSearchMode] = useState("ai"); // "ai" | "boolean"
  const [booleanQuery, setBooleanQuery] = useState("");
  const [queryState, setQueryState] = useState(null); // null | "error" | "valid"
  const booleanInputRef = useRef(null);

  const demoQuery = `(title:("water purification" OR "water treatment" OR desalination)\nAND\nabstract:(membrane AND (filtration OR "reverse osmosis")))\nAND\nclass_cpc.symbol:C02F*\nAND\ndate_published:[2018-01-01 TO 2024-12-31]\nAND\njurisdiction:(US OR EP OR WO)\nNOT\napplicant.name:"Dow Chemical"`;

  const handleValidateQuery = () => {
    if (queryState === "error") {
      // Second click: mark as valid
      setQueryState("valid");
    } else {
      // First click: populate and show error
      setBooleanQuery(demoQuery);
      setQueryState("error");
    }
  };

  const queryError = queryState === "error";
  const queryValid = queryState === "valid";
  const querySearched = queryState === "searched";

  const handleSearchQuery = () => {
    setQueryState("searched");
  };

  const togglePatent = (id) => {
    setSelectedPatents((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div
      style={{
        fontFamily: font.family,
        width: "100%",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        backgroundColor: colors.bgDefault,
        overflow: "hidden",
      }}
    >
      {/* ━━━━━━━━ TOP BAR ━━━━━━━━ */}
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 64,
          padding: "0 24px",
          borderBottom: `1px solid ${colors.borderPrimary}`,
          backgroundColor: colors.bgDefault,
          flexShrink: 0,
        }}
      >
        {/* breadcrumb */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14 }}>
          <span style={{ color: colors.textSecondary, cursor: "pointer" }}>Search Prior Art</span>
          <ChevronRight size={12} color={colors.textSecondary} />
          <span style={{ color: colors.textPrimary, fontWeight: 400 }}>Patents</span>
        </div>

        {/* nav items */}
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <NavButton icon={<Home size={16} />} label="Home" />
          <NavButton icon={<Search size={16} />} label="Search" />
          <NavButton icon={<CircleDot size={16} />} label="Patent Vault" />
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              backgroundColor: colors.borderLight,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 14,
              fontWeight: 500,
              color: colors.textPrimary,
              marginLeft: 8,
              cursor: "pointer",
            }}
          >
            CN
          </div>
          <ChevronDown size={16} color={colors.textSecondary} style={{ cursor: "pointer" }} />
        </div>
      </header>

      {/* ━━━━━━━━ MAIN CONTENT AREA ━━━━━━━━ */}
      <div
        style={{
          flex: 1,
          display: "flex",
          gap: 0,
          padding: "12px 17px",
          overflow: "hidden",
          minHeight: 0,
        }}
      >
        {/* ─── LEFT COLUMN: Filters ─── */}
        <div
          style={{
            display: "flex",
            width: filterOpen ? 368 : 64,
            flexShrink: 0,
            borderRadius: 8,
            overflow: "hidden",
            backgroundColor: colors.bgSurfaceOverlay,
            boxShadow: "0 8px 16px rgba(0,0,0,0.1), 0 0 2px rgba(0,0,0,0.06)",
            transition: "width 0.2s ease",
          }}
        >
          {/* nav rail */}
          <div
            style={{
              width: 56,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              paddingTop: 8,
              gap: 32,
              flexShrink: 0,
            }}
          >
            <IconButton size={32} onClick={() => setLeftTab(leftTab ? null : "filters")}>
              <PanelRightClose size={16} style={{ transform: filterOpen ? "none" : "scaleX(-1)" }} />
            </IconButton>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              <div
                onClick={() => setLeftTab(leftTab === "filters" ? null : "filters")}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 4,
                  backgroundColor: leftTab === "filters" ? colors.greenMuted : "transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                  cursor: "pointer",
                }}
              >
                <Filter size={16} color={leftTab === "filters" ? colors.greenPrimary : colors.textSecondary} />
                {leftTab === "filters" && (
                  <div
                    style={{
                      position: "absolute",
                      right: -9,
                      top: "50%",
                      transform: "translateY(-50%)",
                      width: 3,
                      height: 36,
                      backgroundColor: colors.greenDark,
                      borderRadius: "4px 0 0 4px",
                    }}
                  />
                )}
              </div>
              <div
                onClick={() => setLeftTab(leftTab === "history" ? null : "history")}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 4,
                  backgroundColor: leftTab === "history" ? colors.greenMuted : "transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                  cursor: "pointer",
                }}
              >
                <Clock size={16} color={leftTab === "history" ? colors.greenPrimary : colors.textSecondary} />
                {leftTab === "history" && (
                  <div
                    style={{
                      position: "absolute",
                      right: -9,
                      top: "50%",
                      transform: "translateY(-50%)",
                      width: 3,
                      height: 36,
                      backgroundColor: colors.greenDark,
                      borderRadius: "4px 0 0 4px",
                    }}
                  />
                )}
              </div>
            </div>
          </div>

          {/* left panel content — only rendered when a tab is active */}
          {filterOpen && (
            <div
              style={{
                flex: 1,
                backgroundColor: colors.bgWhite,
                border: `1px solid ${colors.borderLight}`,
                borderRadius: 8,
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
                boxShadow: "0 8px 16px rgba(0,0,0,0.1), 0 0 2px rgba(0,0,0,0.06)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "8px 8px 8px 16px",
                  height: 48,
                  flexShrink: 0,
                }}
              >
                <span style={{ fontSize: 12, fontWeight: 700, color: colors.textFieldSecondary, letterSpacing: 0 }}>
                  {leftTab === "filters" ? "FILTER RESULTS" : "SEARCH HISTORY"}
                </span>
                <IconButton size={32} onClick={() => setLeftTab(null)}>
                  <PanelLeftClose size={16} />
                </IconButton>
              </div>

              {/* Filter panel */}
              {leftTab === "filters" && (
                <div
                  style={{
                    flex: 1,
                    padding: "4px 12px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 16,
                    overflow: "auto",
                  }}
                >
                  <FilterField label="Inventor" placeholder="Add Inventor" />
                  <FilterField label="Applicant" placeholder="Add Inventor" />
                  <FilterField label="Assignee" placeholder="Add Inventor" />
                  <FilterField label="CPC/IPC Classifications" placeholder="Add CPC/IPC" />
                </div>
              )}

              {/* Search History panel */}
              {leftTab === "history" && (
                <div
                  style={{
                    flex: 1,
                    padding: "4px 12px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 16,
                    overflow: "auto",
                    paddingBottom: 12,
                  }}
                >
                  <SearchHistoryCard
                    patentLabel="PATENT | 001"
                    stats="35 Results | 6 Selected"
                    mode="ai"
                    items={[
                      { icon: <Sparkles size={14} />, text: "AI Search Mode" },
                      { icon: <ListPlus size={14} />, text: "Claims 1, 2, 3" },
                      { icon: <Globe size={14} />, text: "JP, WIPO, USA" },
                      { icon: <Search size={14} />, text: '"Free text query natural language text pre..."' },
                      { icon: <Calendar size={14} />, text: "Filing Date | 00-00-00 to 00-00-00" },
                    ]}
                  />
                  <SearchHistoryCard
                    patentLabel="PATENT | 002"
                    stats="25 Results | 0 Selected"
                    mode="boolean"
                    items={[
                      { icon: <SearchCode size={14} />, text: "Boolean Search Mode" },
                    ]}
                    booleanQuery={`(title:("water purification" OR "water treatment" OR desalination) AND abstract:(membrane AND (filtration OR "reverse osmosis"))) AND class_cpc.symbol:C02F* AND date_published:[2018-01-01 TO 2024-12-31] AND jurisdiction:(US OR EP OR WO) NOT applicant.name:"Dow Chemical"`}
                  />
                  <SearchHistoryCard
                    patentLabel="PATENT | 003"
                    stats="15 Results | 2 Selected"
                    mode="ai"
                    items={[
                      { icon: <Sparkles size={14} />, text: "AI Search Mode" },
                      { icon: <ListPlus size={14} />, text: "Claims 1, 2, 3" },
                      { icon: <Globe size={14} />, text: "JP, WIPO, USA" },
                      { icon: <Search size={14} />, text: '"Free text query natural language text pre..."' },
                      { icon: <Calendar size={14} />, text: "Filing Date | 00-00-00 to 00-00-00" },
                    ]}
                  />
                  <SearchHistoryCard
                    patentLabel="PATENT | 004"
                    stats="25 Results | 0 Selected"
                    mode="boolean"
                    items={[
                      { icon: <SearchCode size={14} />, text: "Boolean Search Mode" },
                    ]}
                    booleanQuery={`(title:("water purification" OR "water treatment" OR desalination) AND abstract:(membrane AND (filtration OR "reverse osmosis"))) AND class_cpc.symbol:C02F* AND date_published:[2018-01-01 TO 2024-12-31] AND jurisdiction:(US OR EP OR WO) NOT applicant.name:"Dow Chemical"`}
                  />
                </div>
              )}
            </div>
          )}
        </div>

        {/* resize divider */}
        <div style={{ width: 8, cursor: "col-resize", flexShrink: 0 }} />

        {/* ─── MID COLUMN: Search + Results ─── */}
        <div
          style={{
            flex: 1,
            minWidth: 0,
            display: "flex",
            flexDirection: "column",
            borderRadius: 12,
            border: `1px solid ${colors.borderPrimary}`,
            backgroundColor: colors.bgWhite,
            overflow: "hidden",
            boxShadow: "0 12px 12px rgba(0,0,0,0.07)",
          }}
        >
          {/* ── Tab header ── */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 16px",
              flexShrink: 0,
            }}
          >
            <div style={{ display: "flex" }}>
              <TabItem label="Search Patents" icon={<Award size={16} />} active />
              <TabItem label="Search Non-Patent Literature" icon={<FileText size={16} />} />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <IconButton size={30}><HelpCircle size={16} /></IconButton>
              <div style={{ width: 1, height: 32, backgroundColor: colors.borderLight }} />
              <IconButton size={32}><Download size={16} /></IconButton>
              <div style={{ width: 1, height: 32, backgroundColor: colors.borderLight }} />
              <IconButton size={32}><ChevronsRight size={16} /></IconButton>
            </div>
          </div>

          {/* ── Search builder ── */}
          <div style={{ flex: 1, overflow: "auto" }}>
            <div style={{ padding: "16px 16px 0", position: "relative" }}>
              <div
                style={{
                  border: `1px solid ${colors.borderLight}`,
                  borderRadius: 12,
                  overflow: "visible",
                  backgroundColor: colors.bgWhite,
                  maxHeight: 500,
                  position: "relative",
                }}
              >
                {/* config bar */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "12px 16px 8px",
                    borderBottom: `1px solid ${colors.borderLight}`,
                    position: "relative",
                    overflow: "visible",
                    zIndex: 10,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    {/* AI Search toggle */}
                    <div
                      onClick={() => { setSearchMode("ai"); setQueryState(null); }}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        padding: 6,
                        borderRadius: 4,
                        backgroundColor: searchMode === "ai" ? colors.greenMutedAlt : "transparent",
                        fontSize: 12,
                        color: searchMode === "ai" ? colors.greenText : colors.textSecondary,
                        cursor: "pointer",
                      }}
                    >
                      <Sparkles size={16} color={searchMode === "ai" ? colors.greenText : colors.textSecondary} />
                      {searchMode === "ai" && "AI Search"}
                    </div>
                    {/* Boolean Search toggle */}
                    <Tooltip text="Boolean Search Mode">
                      <div
                        onClick={() => setSearchMode("boolean")}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                          padding: 6,
                          borderRadius: 4,
                          backgroundColor: searchMode === "boolean" ? colors.greenMutedAlt : "transparent",
                          cursor: "pointer",
                        }}
                      >
                        <SearchCode size={16} color={searchMode === "boolean" ? colors.greenText : colors.textSecondary} />
                        {searchMode === "boolean" && (
                          <span style={{ fontSize: 12, color: colors.greenText }}>
                            Boolean Search Query
                          </span>
                        )}
                      </div>
                    </Tooltip>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    {/* Status badge */}
                    {searchMode === "boolean" && queryError && (
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 6,
                          padding: "4px 10px",
                          borderRadius: 4,
                          backgroundColor: "#fef2f2",
                          border: "1px solid #fca5a5",
                          fontSize: 12,
                          fontWeight: 500,
                          color: "#dc2626",
                          whiteSpace: "nowrap",
                        }}
                      >
                        <Info size={14} color="#dc2626" />
                        Invalid query error
                      </div>
                    )}
                    {searchMode === "boolean" && (queryValid || querySearched) && (
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 6,
                          padding: "4px 10px",
                          borderRadius: 4,
                          backgroundColor: colors.greenMutedAlt,
                          border: `1px solid ${colors.greenPrimary}`,
                          fontSize: 12,
                          fontWeight: 500,
                          color: colors.greenPrimary,
                          whiteSpace: "nowrap",
                        }}
                      >
                        <Check size={14} color={colors.greenPrimary} />
                        Query Validated
                      </div>
                    )}
                    {/* Action button */}
                    <button
                      onClick={searchMode === "boolean" ? (queryValid || querySearched ? handleSearchQuery : handleValidateQuery) : undefined}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 4,
                        height: 32,
                        padding: "0 12px",
                        borderRadius: 4,
                        border: searchMode === "boolean" && !queryValid && !querySearched ? `1px solid ${colors.borderPrimary}` : "none",
                        backgroundColor: searchMode === "ai" || queryValid || querySearched ? colors.greenPrimary : colors.bgWhite,
                        color: searchMode === "ai" || queryValid || querySearched ? "#fff" : colors.textPrimary,
                        fontSize: 14,
                        cursor: "pointer",
                        fontFamily: font.family,
                      }}
                    >
                      {searchMode === "boolean"
                        ? (queryValid || querySearched)
                          ? "Search Query"
                          : "Validate Query"
                        : "Search"}
                    </button>
                  </div>
                </div>

                {/* query area — switches based on mode */}
                {searchMode === "ai" ? (
                  /* AI Search: claim summaries + free text */
                  <div style={{ backgroundColor: "#fefefe" }}>
                    <div style={{ padding: 16, display: "flex", flexDirection: "column" }}>
                      <ClaimRow
                        label="Claim 1 Summary"
                        text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation"
                      />
                      <ClaimRow
                        label="Claim 2 Summary"
                        text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation"
                      />
                      <ClaimRow
                        label="Claim 3 Summary"
                        text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation"
                      />

                      {/* Filing Date row */}
                      <div style={{ padding: "8px 16px", borderBottom: `1px solid ${colors.borderAccent}` }}>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
                          <Badge
                            icon={<FileText size={14} />}
                            label="Filing Date"
                          />
                          <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, color: colors.textSecondary }}>
                            <CheckCheck size={16} />
                            PreAIA
                          </div>
                        </div>
                        <div style={{ padding: "6px 0 0", fontSize: 14, color: colors.textPrimary }}>
                          March 14, 2012
                        </div>
                      </div>

                      {/* Free Text Query */}
                      <div style={{ padding: "8px 16px", borderBottom: `1px solid ${colors.borderAccent}` }}>
                        <Badge
                          icon={<FileText size={14} />}
                          label="Free Text Query"
                        />
                        <div
                          style={{
                            padding: "6px 0 0",
                            fontSize: 14,
                            fontStyle: "italic",
                            color: colors.textTertiary,
                            lineHeight: 1.5,
                          }}
                        >
                          Describe any product features, chemical structures, processes, materials, or methods...
                        </div>
                      </div>

                      {/* Add query badges */}
                      <div style={{ display: "flex", gap: 4, paddingTop: 8 }}>
                        <Badge icon={<Plus size={14} />} label="Claims" variant="secondary" />
                        <Badge icon={<Plus size={14} />} label="Filing Date" variant="secondary" />
                        <Badge icon={<Plus size={14} />} label="Jurisdiction" variant="secondary" />
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Boolean Search: text input + filter badges */
                  <div style={{ backgroundColor: "#fefefe" }}>
                    <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 12 }}>
                      {/* Error message */}
                      {queryError && (
                        <div
                          style={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: 6,
                            padding: "8px 0",
                            fontSize: 13,
                            color: "#dc2626",
                            lineHeight: 1.4,
                          }}
                        >
                          <Info size={16} color="#dc2626" style={{ flexShrink: 0, marginTop: 1 }} />
                          <span>Syntax error. Expected "\"" or [ ^"] but end of input found.</span>
                        </div>
                      )}
                      {/* Boolean query input */}
                      {(queryValid || querySearched) ? (
                        <div
                          onClick={() => setQueryState(null)}
                          style={{
                            minHeight: 80,
                            padding: "8px 0",
                            fontSize: 14,
                            lineHeight: 1.8,
                            fontFamily: font.family,
                            whiteSpace: "pre-wrap",
                            wordBreak: "break-word",
                            color: colors.textPrimary,
                            cursor: "text",
                          }}
                        >
                          {booleanQuery}
                        </div>
                      ) : queryError ? (
                        <div
                          style={{
                            minHeight: 80,
                            padding: "8px 0",
                            fontSize: 14,
                            lineHeight: 1.8,
                            fontFamily: font.family,
                            whiteSpace: "pre-wrap",
                            wordBreak: "break-word",
                          }}
                        >
                          {booleanQuery.split("\n").map((line, i, arr) => {
                            const trimmed = line.trim();
                            const isOperator = ["AND", "OR", "NOT"].includes(trimmed);
                            const isLastLine = i === arr.length - 1;
                            // Standalone operators are gray, except NOT (red)
                            if (isOperator) {
                              return <div key={i} style={{ color: trimmed === "NOT" ? "#dc2626" : colors.textSecondary }}>{line}</div>;
                            }
                            // Last line after NOT gets red field names
                            const afterNot = arr.slice(0, i).reverse().find(l => ["AND", "OR", "NOT"].includes(l.trim()));
                            const isAfterNot = afterNot === "NOT";
                            // Color field names
                            const parts = line.split(/(\b\w[\w.]*:)/g);
                            return (
                              <div key={i}>
                                {parts.map((part, j) =>
                                  /^\w[\w.]*:$/.test(part) ? (
                                    <span key={j} style={{ color: isAfterNot ? "#dc2626" : colors.greenPrimary }}>{part}</span>
                                  ) : (
                                    <span key={j} style={{ color: colors.textPrimary }}>{part}</span>
                                  )
                                )}
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        <textarea
                          ref={booleanInputRef}
                          value={booleanQuery}
                          onChange={(e) => { setBooleanQuery(e.target.value); setQueryState(null); }}
                          placeholder="Enter Boolean Search Query"
                          style={{
                            minHeight: 80,
                            padding: "8px 0",
                            fontSize: 14,
                            color: colors.textPrimary,
                            lineHeight: 1.5,
                            outline: "none",
                            border: "none",
                            backgroundColor: "transparent",
                            resize: "vertical",
                            fontFamily: font.family,
                            width: "100%",
                          }}
                        />
                      )}

                      {/* Filter + operator badges */}
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                        {[
                          { label: "Title", insert: "title:" },
                          { label: "Claims", insert: "claims:" },
                          { label: "Filing Date", insert: "filing_date:" },
                          { label: "CPC", insert: "cpc:" },
                          { label: "Jurisdiction", insert: "jurisdiction:" },
                          { label: "Inventor", insert: "inventor:" },
                          { label: "XX Filters", insert: "xx_filters:" },
                        ].map(({ label, insert }) => (
                          <Badge
                            key={label}
                            icon={<Plus size={12} />}
                            label={label}
                            variant="secondary"
                            onClick={() => {
                              const suffix = booleanQuery && !booleanQuery.endsWith(" ") && !booleanQuery.endsWith("\n") ? " " : "";
                              setBooleanQuery((prev) => prev + suffix + insert + " ");
                              setTimeout(() => booleanInputRef.current?.focus(), 0);
                            }}
                          />
                        ))}
                        {["AND", "OR", "NOT"].map((op) => (
                          <Badge
                            key={op}
                            icon={<Plus size={12} />}
                            label={op}
                            variant="secondary"
                            onClick={() => {
                              setBooleanQuery((prev) => {
                                const trimmed = prev.trimEnd();
                                return trimmed ? trimmed + "\n" + op + " " : op + " ";
                              });
                              setTimeout(() => booleanInputRef.current?.focus(), 0);
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* ── Results section ── */}
            <div style={{ padding: "16px 16px 0" }}>
              {/* results header */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 16,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <span style={{ fontSize: 14, color: colors.textPrimary }}>35 results found.</span>
                  <IconButton size={24}><Download size={16} /></IconButton>
                </div>
                <button
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 4,
                    height: 24,
                    padding: "0 6px",
                    borderRadius: 4,
                    border: `1px solid ${colors.borderPrimary}`,
                    backgroundColor: colors.bgWhite,
                    fontSize: 12,
                    color: colors.textPrimary,
                    cursor: "pointer",
                    fontFamily: font.family,
                  }}
                >
                  Filter Qualifications
                  <ChevronDown size={14} />
                </button>
              </div>

              {/* patent cards */}
              <div style={{ display: "flex", flexDirection: "column", gap: 16, paddingBottom: 16 }}>
                <PatentCard
                  selected={selectedPatents.has(1)}
                  onToggle={() => togglePatent(1)}
                  showClaimsMatch={querySearched}
                />
                <PatentCard
                  selected={selectedPatents.has(2)}
                  onToggle={() => togglePatent(2)}
                  showClaimsMatch={querySearched}
                />
              </div>

              {/* zero-state hint */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  padding: "8px 0 16px",
                  fontSize: 14,
                  fontWeight: 600,
                  color: colors.textSecondary,
                }}
              >
                <Search size={16} />
                Try adding claims, provide a different free text search query, or adjust the publish date.
              </div>
            </div>
          </div>

          {/* ── Bottom bar ── */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "12px 16px",
              borderTop: `1px solid ${colors.borderLight}`,
              flexShrink: 0,
              backgroundColor: colors.bgWhite,
            }}
          >
            <button
              style={{
                display: "flex",
                alignItems: "center",
                gap: 4,
                height: 40,
                padding: "0 12px",
                borderRadius: 4,
                border: `1px solid ${colors.borderPrimary}`,
                backgroundColor: colors.bgWhite,
                fontSize: 14,
                color: colors.textPrimary,
                cursor: "pointer",
                fontFamily: font.family,
              }}
            >
              <ArrowLeft size={16} />
              Back to Charts
            </button>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <span style={{ fontSize: 14, color: colors.textPrimary }}>
                Selected {selectedPatents.size} prior art
              </span>
              <button
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  height: 40,
                  padding: "0 12px",
                  borderRadius: 4,
                  border: "none",
                  background:
                    selectedPatents.size > 0
                      ? colors.greenPrimary
                      : "linear-gradient(90deg, rgba(227,227,227,0.8) 0%, rgba(227,227,227,0.8) 100%), linear-gradient(90deg, #036246, #036246)",
                  color: "#fff",
                  fontSize: 14,
                  cursor: selectedPatents.size > 0 ? "pointer" : "default",
                  fontFamily: font.family,
                }}
              >
                <Plus size={16} />
                Add Selected Prior Art
              </button>
            </div>
          </div>
        </div>

        {/* resize divider */}
        <div style={{ width: 8, cursor: "col-resize", flexShrink: 0 }} />

        {/* ─── RIGHT COLUMN: AI Chat ─── */}
        <div
          style={{
            width: chatOpen ? 560 : 64,
            flexShrink: 0,
            display: "flex",
            borderRadius: 8,
            overflow: "hidden",
            backgroundColor: colors.bgSurfaceOverlay,
            boxShadow: "0 8px 16px rgba(0,0,0,0.1), 0 0 2px rgba(0,0,0,0.06)",
            transition: "width 0.2s ease",
          }}
        >
          {/* nav rail */}
          <div
            style={{
              width: 56,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              paddingTop: 8,
              gap: 32,
              flexShrink: 0,
            }}
          >
            <IconButton size={32} onClick={() => setChatOpen(!chatOpen)}>
              <PanelLeftClose size={16} style={{ transform: chatOpen ? "none" : "scaleX(-1)" }} />
            </IconButton>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              <div
                onClick={() => !chatOpen && setChatOpen(true)}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 4,
                  backgroundColor: chatOpen ? colors.greenMuted : "transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                  cursor: "pointer",
                }}
              >
                <Sparkles size={16} color={chatOpen ? colors.greenPrimary : colors.textSecondary} />
                {chatOpen && (
                  <div
                    style={{
                      position: "absolute",
                      left: 41,
                      top: "50%",
                      transform: "translateY(-50%)",
                      width: 3,
                      height: 36,
                      backgroundColor: colors.greenDark,
                      borderRadius: "4px 0 0 4px",
                    }}
                  />
                )}
              </div>
              <IconButton size={32}>
                <FileText size={16} />
              </IconButton>
              {chatOpen && (
                <div style={{ width: "100%", height: 1, backgroundColor: colors.borderLight }} />
              )}
              <IconButton size={32}>
                <HelpCircle size={16} />
              </IconButton>
            </div>
          </div>

          {/* chat panel — only rendered when open */}
          {chatOpen && (
            <div
              style={{
                flex: 1,
                backgroundColor: colors.bgWhite,
                border: `1px solid ${colors.borderLight}`,
                borderRadius: 8,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                overflow: "hidden",
                boxShadow: "0 8px 16px rgba(0,0,0,0.1), 0 0 2px rgba(0,0,0,0.06)",
              }}
            >
              <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 10, overflow: "auto" }}>
                <h3 style={{ fontSize: 16, fontWeight: 600, margin: 0, color: colors.textPrimary }}>
                  Ask me anything.
                </h3>
                <p style={{ fontSize: 14, color: colors.textPrimary, margin: 0, lineHeight: "20px" }}>
                  Patlytics AI chat can help you answer any questions, or add additional layers of analysis.
                </p>
                <p style={{ fontSize: 14, color: colors.textPrimary, margin: 0, lineHeight: "20px" }}>
                  {"{ Specific directions for the current flow or module }"}
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 4, padding: "4px 0" }}>
                  <Lightbulb size={16} color={colors.greenPrimary} />
                  <span style={{ fontSize: 14, fontWeight: 600, color: "#20604f" }}>You can also try:</span>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 8, paddingRight: 16 }}>
                  <SuggestionCard text="Draft amendment to my claims" highlighted />
                  <SuggestionCard text="Find references in the prior art that disclose this teaching" />
                  <SuggestionCard text="Generate draft of response for me" />
                </div>
              </div>

              {/* chat input */}
              <div style={{ padding: "0 16px 16px", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                <div
                  style={{
                    width: "100%",
                    borderRadius: 12,
                    border: `1px solid ${colors.borderPrimary}`,
                    padding: 8,
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                    boxShadow: "0 12px 64px rgba(35,37,41,0.2)",
                    backgroundColor: colors.bgWhite,
                  }}
                >
                  {/* context chips */}
                  <div style={{ display: "flex", gap: 4 }}>
                    <Badge icon={<GitGraph size={14} />} label="Analysis Summary" variant="accent" />
                    <Badge icon={<Award size={14} />} label="Context 2" variant="accent" />
                    <Badge icon={<Puzzle size={14} />} label="Context 3" variant="accent" />
                  </div>
                  {/* input row */}
                  <div style={{ display: "flex", alignItems: "flex-end", gap: 8, paddingLeft: 8 }}>
                    <div
                      style={{
                        flex: 1,
                        fontSize: 14,
                        color: colors.textPrimary,
                        lineHeight: 1.25,
                        minHeight: 20,
                      }}
                    >
                      {"{ User types input }"}
                    </div>
                    <IconButton size={32} style={{ color: colors.textSecondary }}>
                      <ArrowUp size={16} />
                    </IconButton>
                  </div>
                </div>
                <span style={{ fontSize: 12, color: colors.textSecondary }}>
                  Patlytics can make mistakes - please double-check responses.
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Small helper ── */
function TabItem({ label, icon, active }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: "12px 16px 8px",
        borderBottom: `2px solid ${active ? colors.greenBorder : colors.borderPrimary}`,
        cursor: "pointer",
      }}
    >
      <span style={{ color: active ? colors.textPrimary : colors.textSecondary }}>{icon}</span>
      <span
        style={{
          fontSize: 18,
          fontWeight: 500,
          color: active ? colors.textPrimary : colors.textSecondary,
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </span>
    </div>
  );
}

function NavButton({ icon, label }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 4,
        padding: "8px 8px",
        borderRadius: 4,
        cursor: "pointer",
        fontSize: 14,
        color: colors.textPrimary,
      }}
    >
      {icon}
      {label}
    </div>
  );
}