import { useState } from "react";

const NAV = [
  {
    section: "Showroom",
    items: [
      { icon: CarIcon, label: "All Vehicles", badge: "124" },
      { icon: SparkleIcon, label: "New Arrivals", badge: "8" },
      { icon: StarIcon, label: "Featured" },
    ],
  },
  {
    section: "Inventory",
    items: [
      { icon: TagIcon, label: "By Brand" },
      { icon: FilterIcon, label: "By Type" },
      { icon: LayersIcon, label: "Pre-Owned" },
    ],
  },
  {
    section: "Services",
    items: [
      { icon: WrenchIcon, label: "Maintenance" },
      { icon: ShieldIcon, label: "Warranty" },
      { icon: FinanceIcon, label: "Financing" },
    ],
  },
];

export default function Sidebar() {
  const [active, setActive] = useState("All Vehicles");
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      style={{
        width: collapsed ? "72px" : "260px",
        background: "#0A0A0A",
        borderRight: "1px solid #1E1E1E",
        transition: "width 0.3s cubic-bezier(0.4,0,0.2,1)",
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Gold top accent line */}
      <div style={{ height: "2px", background: "linear-gradient(90deg, #C9A96E, #E8C87A, transparent)", flexShrink: 0 }} />

      {/* Logo */}
      <div
        style={{
          padding: collapsed ? "24px 0" : "28px 24px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
          justifyContent: collapsed ? "center" : "flex-start",
          flexShrink: 0,
        }}
      >
        <div
          style={{
            width: "36px",
            height: "36px",
            borderRadius: "8px",
            border: "1px solid #C9A96E",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M5 17H3a2 2 0 01-2-2v-4a2 2 0 012-2h2l3-5h8l3 5h2a2 2 0 012 2v4a2 2 0 01-2 2h-2" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round"/>
            <circle cx="7.5" cy="17.5" r="1.5" fill="#C9A96E"/>
            <circle cx="16.5" cy="17.5" r="1.5" fill="#C9A96E"/>
          </svg>
        </div>
        {!collapsed && (
          <div>
            <p style={{ color: "#F5F0EB", fontSize: "15px", fontWeight: "600", margin: 0, letterSpacing: "0.04em", fontFamily: "Georgia, serif" }}>
              VELOCE
            </p>
            <p style={{ color: "#8A8680", fontSize: "11px", margin: 0, letterSpacing: "0.1em" }}>AUTO GROUP</p>
          </div>
        )}
      </div>

      {/* Divider */}
      <div style={{ height: "1px", background: "#1E1E1E", margin: "0 24px", flexShrink: 0 }} />

      {/* Nav */}
      <nav style={{ flex: 1, overflowY: "auto", padding: "16px 12px", scrollbarWidth: "none" }}>
        {NAV.map(({ section, items }) => (
          <div key={section} style={{ marginBottom: "24px" }}>
            {!collapsed && (
              <p style={{
                color: "#8A8680",
                fontSize: "10px",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                margin: "0 0 8px 8px",
                fontFamily: "Georgia, serif",
              }}>
                {section}
              </p>
            )}
            {items.map(({ icon: Icon, label, badge }) => {
              const isActive = active === label;
              return (
                <button
                  key={label}
                  onClick={() => setActive(label)}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    padding: collapsed ? "11px 0" : "11px 12px",
                    justifyContent: collapsed ? "center" : "flex-start",
                    borderRadius: "8px",
                    border: "none",
                    cursor: "pointer",
                    marginBottom: "2px",
                    background: isActive ? "rgba(201,169,110,0.1)" : "transparent",
                    transition: "background 0.15s",
                    position: "relative",
                  }}
                  onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = "rgba(255,255,255,0.04)"; }}
                  onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = "transparent"; }}
                >
                  {/* Active indicator */}
                  {isActive && (
                    <div style={{
                      position: "absolute",
                      left: 0,
                      top: "20%",
                      height: "60%",
                      width: "2px",
                      background: "linear-gradient(180deg, #C9A96E, #E8C87A)",
                      borderRadius: "0 2px 2px 0",
                    }} />
                  )}
                  <Icon color={isActive ? "#C9A96E" : "#8A8680"} />
                  {!collapsed && (
                    <>
                      <span style={{
                        flex: 1,
                        textAlign: "left",
                        fontSize: "13.5px",
                        color: isActive ? "#F5F0EB" : "#8A8680",
                        fontWeight: isActive ? "500" : "400",
                        letterSpacing: "0.01em",
                        transition: "color 0.15s",
                      }}>
                        {label}
                      </span>
                      {badge && (
                        <span style={{
                          fontSize: "11px",
                          padding: "2px 7px",
                          borderRadius: "20px",
                          background: isActive ? "rgba(201,169,110,0.15)" : "#1E1E1E",
                          color: isActive ? "#C9A96E" : "#8A8680",
                          fontVariantNumeric: "tabular-nums",
                        }}>
                          {badge}
                        </span>
                      )}
                    </>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Bottom profile */}
      <div style={{
        borderTop: "1px solid #1E1E1E",
        padding: collapsed ? "16px 0" : "16px 20px",
        display: "flex",
        alignItems: "center",
        gap: "12px",
        justifyContent: collapsed ? "center" : "flex-start",
        flexShrink: 0,
      }}>
        <div style={{
          width: "34px",
          height: "34px",
          borderRadius: "50%",
          background: "linear-gradient(135deg, #C9A96E, #E8C87A)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "12px",
          fontWeight: "600",
          color: "#0A0A0A",
          flexShrink: 0,
        }}>
          JD
        </div>
        {!collapsed && (
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ color: "#F5F0EB", fontSize: "13px", fontWeight: "500", margin: 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              John Dela Cruz
            </p>
            <p style={{ color: "#8A8680", fontSize: "11px", margin: 0 }}>Sales Manager</p>
          </div>
        )}
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(c => !c)}
        style={{
          position: "absolute",
          top: "72px",
          right: "-12px",
          width: "24px",
          height: "24px",
          borderRadius: "50%",
          background: "#141414",
          border: "1px solid #1E1E1E",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 10,
        }}
      >
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path
            d={collapsed ? "M3 2l4 3-4 3" : "M7 2L3 5l4 3"}
            stroke="#8A8680"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </aside>
  );
}

export { Sidebar };

/* ── Icons ── */
function CarIcon({ color }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
      <path d="M5 17H3a2 2 0 01-2-2v-4a2 2 0 012-2h2l3-5h8l3 5h2a2 2 0 012 2v4a2 2 0 01-2 2h-2" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="7.5" cy="17.5" r="1.5" stroke={color} strokeWidth="1.5"/>
      <circle cx="16.5" cy="17.5" r="1.5" stroke={color} strokeWidth="1.5"/>
    </svg>
  );
}
function SparkleIcon({ color }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
      <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6L12 2z" stroke={color} strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  );
}
function StarIcon({ color }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" stroke={color} strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  );
}
function TagIcon({ color }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="7" cy="7" r="1" fill={color}/>
    </svg>
  );
}
function FilterIcon({ color }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
      <path d="M4 6h16M7 12h10M10 18h4" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}
function LayersIcon({ color }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
function WrenchIcon({ color }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
      <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
function ShieldIcon({ color }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
function FinanceIcon({ color }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
      <rect x="2" y="5" width="20" height="14" rx="2" stroke={color} strokeWidth="1.5"/>
      <path d="M2 10h20" stroke={color} strokeWidth="1.5"/>
      <path d="M6 15h4" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}