import React, { useState } from "react";
import { Search, Bell, Menu, User, Calendar, CheckCircle, AlertTriangle } from "lucide-react";

export default function Navbar({ searchTerm, setSearchTerm, onToggleSidebar }) {
  const [showNotifications, setShowNotifications] = useState(false);
  
  // 模擬通知資料
  const notifications = [
    {
      id: 1,
      title: "新訂單待出貨",
      desc: "陳志豪 已完成付款，訂單 ORD-20260522001 待出貨。",
      time: "10 分鐘前",
      type: "success",
      icon: CheckCircle
    },
    {
      id: 2,
      title: "訂單申請退款",
      desc: "李俊傑 提出退款申請，原因：規格買錯。",
      time: "2 小時前",
      type: "warning",
      icon: AlertTriangle
    },
    {
      id: 3,
      title: "庫存不足預警",
      desc: "「人體工學透氣網椅」庫存低於安全水位 (僅剩 2 件)。",
      time: "4 小時前",
      type: "warning",
      icon: AlertTriangle
    }
  ];

  const currentDate = new Date().toLocaleDateString("zh-TW", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long"
  });

  return (
    <header style={styles.navbar}>
      {/* 行動裝置側邊欄切換按鈕 */}
      <button 
        style={styles.menuBtn}
        onClick={onToggleSidebar}
      >
        <Menu size={20} color="var(--text-primary)" />
      </button>

      {/* 搜尋欄位 */}
      <div style={styles.searchContainer}>
        <Search size={18} color="var(--text-muted)" style={styles.searchIcon} />
        <input
          type="text"
          placeholder="搜尋訂單編號、顧客姓名..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.searchInput}
        />
      </div>

      {/* 右側工具列 */}
      <div style={styles.rightActions}>
        {/* 日期展示 */}
        <div style={styles.dateDisplay}>
          <Calendar size={16} color="var(--text-secondary)" />
          <span style={styles.dateText}>{currentDate}</span>
        </div>

        {/* 通知中心 */}
        <div style={styles.notificationWrapper}>
          <button 
            style={styles.actionBtn}
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <Bell size={20} color="var(--text-primary)" />
            <span style={styles.badge}>3</span>
          </button>

          {showNotifications && (
            <div style={styles.notificationDropdown} className="glass-card">
              <div style={styles.dropdownHeader}>
                <h4 style={styles.dropdownTitle}>通知中心</h4>
                <button 
                  style={styles.clearBtn}
                  onClick={() => alert("通知已全部標記為已讀")}
                >
                  全部標記已讀
                </button>
              </div>
              <div style={styles.dropdownList}>
                {notifications.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.id} style={styles.dropdownItem}>
                      <div style={{
                        ...styles.itemIconContainer,
                        backgroundColor: item.type === "success" ? "var(--color-success-bg)" : "var(--color-pending-bg)",
                        borderColor: item.type === "success" ? "rgba(16, 185, 129, 0.3)" : "rgba(245, 175, 25, 0.3)"
                      }}>
                        <Icon size={16} color={item.type === "success" ? "var(--color-success)" : "var(--color-pending)"} />
                      </div>
                      <div style={styles.itemContent}>
                        <div style={styles.itemTitle}>{item.title}</div>
                        <div style={styles.itemDesc}>{item.desc}</div>
                        <div style={styles.itemTime}>{item.time}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* 管理員帳號 */}
        <div style={styles.profileContainer}>
          <div style={styles.avatar}>
            <User size={18} color="var(--color-primary)" />
            <span style={styles.onlineStatus} />
          </div>
          <div style={styles.profileText}>
            <span style={styles.profileName}>林主管</span>
            <span style={styles.profileRole}>系統管理員</span>
          </div>
        </div>
      </div>
    </header>
  );
}

const styles = {
  navbar: {
    height: "70px",
    backgroundColor: "var(--bg-navbar)",
    backdropFilter: "blur(8px)",
    borderBottom: "1px solid var(--border-color)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 24px",
    position: "sticky",
    top: 0,
    zIndex: 90,
  },
  menuBtn: {
    display: "none",
    background: "transparent",
    border: "none",
    cursor: "pointer",
    padding: "8px",
    borderRadius: "6px",
    marginRight: "12px",
    "@media (max-width: 1024px)": {
      display: "block"
    }
  },
  searchContainer: {
    position: "relative",
    width: "320px",
    maxWidth: "100%",
  },
  searchIcon: {
    position: "absolute",
    left: "12px",
    top: "50%",
    transform: "translateY(-50%)",
    pointerEvents: "none",
  },
  searchInput: {
    width: "100%",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    border: "1px solid var(--border-color)",
    borderRadius: "9999px",
    padding: "10px 16px 10px 40px",
    color: "var(--text-primary)",
    fontSize: "14px",
    outline: "none",
    transition: "var(--transition-smooth)",
  },
  rightActions: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
  },
  dateDisplay: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "13px",
    color: "var(--text-secondary)",
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    padding: "8px 14px",
    borderRadius: "8px",
    border: "1px solid var(--border-color)",
  },
  dateText: {
    fontWeight: "400",
  },
  notificationWrapper: {
    position: "relative",
  },
  actionBtn: {
    position: "relative",
    background: "rgba(255, 255, 255, 0.04)",
    border: "1px solid var(--border-color)",
    borderRadius: "50%",
    width: "40px",
    height: "40px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    transition: "var(--transition-smooth)",
  },
  badge: {
    position: "absolute",
    top: "-2px",
    right: "-2px",
    backgroundColor: "var(--color-danger)",
    color: "white",
    fontSize: "10px",
    fontWeight: "bold",
    borderRadius: "50%",
    width: "18px",
    height: "18px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: "2px solid var(--bg-sidebar)",
  },
  notificationDropdown: {
    position: "absolute",
    right: 0,
    top: "50px",
    width: "360px",
    borderRadius: "12px",
    border: "1px solid var(--border-color)",
    padding: "16px",
    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.5)",
    zIndex: 110,
    animation: "fadeIn 0.2s ease-out",
  },
  dropdownHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "12px",
    paddingBottom: "8px",
    borderBottom: "1px solid var(--border-color)",
  },
  dropdownTitle: {
    fontSize: "14px",
    fontWeight: "600",
    color: "var(--text-primary)",
  },
  clearBtn: {
    background: "transparent",
    border: "none",
    color: "var(--color-primary)",
    fontSize: "12px",
    cursor: "pointer",
  },
  dropdownList: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    maxHeight: "300px",
    overflowY: "auto",
  },
  dropdownItem: {
    display: "flex",
    gap: "12px",
    padding: "8px 0",
    borderBottom: "1px solid rgba(255,255,255,0.03)",
  },
  itemIconContainer: {
    width: "32px",
    height: "32px",
    borderRadius: "8px",
    border: "1px solid",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  itemContent: {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
  },
  itemTitle: {
    fontSize: "13px",
    fontWeight: "600",
    color: "var(--text-primary)",
  },
  itemDesc: {
    fontSize: "12px",
    color: "var(--text-secondary)",
    lineHeight: "1.4",
  },
  itemTime: {
    fontSize: "10px",
    color: "var(--text-muted)",
    marginTop: "4px",
  },
  profileContainer: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  avatar: {
    position: "relative",
    width: "38px",
    height: "38px",
    borderRadius: "50%",
    backgroundColor: "rgba(0, 242, 254, 0.1)",
    border: "1px solid rgba(0, 242, 254, 0.3)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  onlineStatus: {
    position: "absolute",
    bottom: "0",
    right: "0",
    width: "10px",
    height: "10px",
    borderRadius: "50%",
    backgroundColor: "var(--color-success)",
    border: "2px solid var(--bg-main)",
  },
  profileText: {
    display: "flex",
    flexDirection: "column",
  },
  profileName: {
    fontSize: "13px",
    fontWeight: "600",
    color: "var(--text-primary)",
  },
  profileRole: {
    fontSize: "11px",
    color: "var(--text-muted)",
  }
};
