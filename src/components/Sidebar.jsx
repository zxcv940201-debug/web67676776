import React from "react";
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Truck, 
  BarChart3, 
  Settings, 
  LogOut,
  Sparkles
} from "lucide-react";

export default function Sidebar({ activeTab, setActiveTab }) {
  const menuItems = [
    { id: "dashboard", name: "儀表板總覽", icon: LayoutDashboard },
    { id: "orders", name: "訂單管理", icon: ShoppingBag },
    { id: "shipments", name: "出貨追蹤", icon: Truck },
    { id: "analytics", name: "營收數據", icon: BarChart3 },
  ];

  return (
    <aside style={styles.sidebar}>
      {/* Logo 區域 */}
      <div style={styles.logoContainer}>
        <div style={styles.logoIcon}>
          <Sparkles size={20} color="#00f2fe" style={styles.glowIcon} />
        </div>
        <div style={styles.logoText}>
          <span style={styles.logoMain}>ANTIGRAVITY</span>
          <span style={styles.logoSub}>E-COMMERCE</span>
        </div>
      </div>

      {/* 導覽選單 */}
      <nav style={styles.nav}>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              style={{
                ...styles.navItem,
                ...(isActive ? styles.navItemActive : {})
              }}
              className={isActive ? "glow-active-item" : ""}
            >
              <Icon 
                size={20} 
                style={{
                  ...styles.navIcon,
                  color: isActive ? "var(--color-primary)" : "var(--text-secondary)"
                }} 
              />
              <span style={{
                color: isActive ? "var(--text-primary)" : "var(--text-secondary)",
                fontWeight: isActive ? "600" : "400"
              }}>
                {item.name}
              </span>
              {isActive && <div style={styles.activeIndicator} />}
            </button>
          );
        })}
      </nav>

      {/* 底部設定與登出 */}
      <div style={styles.footer}>
        <button 
          style={styles.footerItem}
          onClick={() => alert("功能開發中，敬請期待！")}
        >
          <Settings size={18} style={styles.navIcon} />
          <span>系統設定</span>
        </button>
        <button 
          style={{ ...styles.footerItem, color: "var(--color-danger)" }}
          onClick={() => alert("登出成功！")}
        >
          <LogOut size={18} style={styles.navIcon} />
          <span>登出系統</span>
        </button>
      </div>
    </aside>
  );
}

const styles = {
  sidebar: {
    position: "fixed",
    left: 0,
    top: 0,
    bottom: 0,
    width: "260px",
    backgroundColor: "var(--bg-sidebar)",
    borderRight: "1px solid var(--border-color)",
    display: "flex",
    flexDirection: "column",
    padding: "24px 16px",
    zIndex: 100,
    transition: "var(--transition-smooth)",
  },
  logoContainer: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "8px 12px 24px 12px",
    borderBottom: "1px solid var(--border-color)",
    marginBottom: "24px",
  },
  logoIcon: {
    width: "36px",
    height: "36px",
    borderRadius: "10px",
    background: "linear-gradient(135deg, rgba(0,242,254,0.1) 0%, rgba(168,85,247,0.1) 100%)",
    border: "1px solid rgba(0,242,254,0.2)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  glowIcon: {
    filter: "drop-shadow(0 0 5px var(--color-primary-glow))",
  },
  logoText: {
    display: "flex",
    flexDirection: "column",
  },
  logoMain: {
    fontSize: "16px",
    fontWeight: "700",
    letterSpacing: "1.5px",
    background: "linear-gradient(135deg, #00f2fe 0%, #a855f7 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  logoSub: {
    fontSize: "9px",
    color: "var(--text-muted)",
    letterSpacing: "2px",
    marginTop: "2px",
  },
  nav: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    flex: 1,
  },
  navItem: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    gap: "14px",
    padding: "12px 16px",
    backgroundColor: "transparent",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "14px",
    textAlign: "left",
    transition: "var(--transition-smooth)",
    width: "100%",
  },
  navItemActive: {
    backgroundColor: "rgba(255, 255, 255, 0.04)",
  },
  navIcon: {
    transition: "var(--transition-smooth)",
  },
  activeIndicator: {
    position: "absolute",
    left: 0,
    top: "25%",
    height: "50%",
    width: "4px",
    backgroundColor: "var(--color-primary)",
    borderRadius: "0 4px 4px 0",
    boxShadow: "0 0 8px var(--color-primary-glow)",
  },
  footer: {
    borderTop: "1px solid var(--border-color)",
    paddingTop: "16px",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  footerItem: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "10px 16px",
    backgroundColor: "transparent",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    color: "var(--text-secondary)",
    fontSize: "14px",
    textAlign: "left",
    transition: "var(--transition-smooth)",
    width: "100%",
  }
};
