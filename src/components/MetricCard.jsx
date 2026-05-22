import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

export default function MetricCard({ title, value, sub, icon: Icon, color, percentage, isTrendingUp }) {
  // 根據傳入的 color 設定對應的漸層與發光樣式
  const glowColor = color === "primary" 
    ? "var(--color-primary-glow)" 
    : color === "secondary" 
    ? "var(--color-secondary-glow)" 
    : "rgba(245, 175, 25, 0.4)";

  const iconColor = color === "primary" 
    ? "var(--color-primary)" 
    : color === "secondary" 
    ? "var(--color-secondary)" 
    : "var(--color-accent)";

  return (
    <div className="glass-card" style={styles.card}>
      <div style={styles.cardHeader}>
        <span style={styles.cardTitle}>{title}</span>
        <div style={{
          ...styles.iconContainer,
          background: `linear-gradient(135deg, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0.05) 100%)`,
          border: `1px solid ${glowColor}`,
          boxShadow: `0 0 10px ${glowColor}`
        }}>
          <Icon size={20} color={iconColor} />
        </div>
      </div>

      <div style={styles.cardContent}>
        <h3 style={styles.cardValue}>{value}</h3>
        <div style={styles.trendRow}>
          {percentage && (
            <span style={{
              ...styles.trendText,
              color: isTrendingUp ? "var(--color-success)" : "var(--color-danger)",
              backgroundColor: isTrendingUp ? "var(--color-success-bg)" : "var(--color-danger-bg)",
              border: isTrendingUp ? "1px solid rgba(16, 185, 129, 0.2)" : "1px solid rgba(239, 68, 68, 0.2)"
            }}>
              {isTrendingUp ? <TrendingUp size={12} style={styles.trendIcon} /> : <TrendingDown size={12} style={styles.trendIcon} />}
              {percentage}
            </span>
          )}
          <span style={styles.cardSubText}>{sub}</span>
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    minHeight: "150px",
    flex: "1 1 240px",
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "16px",
  },
  cardTitle: {
    fontSize: "14px",
    fontWeight: "500",
    color: "var(--text-secondary)",
  },
  iconContainer: {
    width: "40px",
    height: "40px",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "var(--transition-smooth)",
  },
  cardContent: {
    marginTop: "auto",
  },
  cardValue: {
    fontSize: "28px",
    fontWeight: "700",
    color: "var(--text-primary)",
    letterSpacing: "-0.5px",
    marginBottom: "8px",
    lineHeight: "1.2",
  },
  trendRow: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    flexWrap: "wrap",
  },
  trendText: {
    display: "inline-flex",
    alignItems: "center",
    padding: "2px 8px",
    borderRadius: "4px",
    fontSize: "12px",
    fontWeight: "600",
  },
  trendIcon: {
    marginRight: "4px",
  },
  cardSubText: {
    fontSize: "12px",
    color: "var(--text-muted)",
  }
};
