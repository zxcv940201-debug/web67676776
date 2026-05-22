import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";
import { revenueTrend, categoryDistribution } from "../data/mockData";

// 自訂 Area 圖表提示框 (Tooltip)
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={styles.customTooltip}>
        <div style={styles.tooltipLabel}>{label}</div>
        <div style={{ ...styles.tooltipValue, color: "var(--color-primary)" }}>
          營收金額: NT$ {payload[0].value.toLocaleString()}
        </div>
        {payload[1] && (
          <div style={{ ...styles.tooltipValue, color: "var(--color-secondary)" }}>
            訂單總數: {payload[1].value} 筆
          </div>
        )}
      </div>
    );
  }
  return null;
};

// 自訂圓餅圖提示框
const CustomPieTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div style={styles.customTooltip}>
        <div style={{ ...styles.tooltipValue, color: payload[0].payload.color }}>
          {payload[0].name}: {payload[0].value}%
        </div>
      </div>
    );
  }
  return null;
};

export default function RevenueChart() {
  return (
    <div style={styles.chartsGrid}>
      {/* 銷售走勢卡片 */}
      <div className="glass-card" style={styles.chartCardLarge}>
        <div style={styles.cardHeader}>
          <div>
            <h3 style={styles.cardTitle}>銷售走勢統計 (7日)</h3>
            <p style={styles.cardSubTitle}>分析每日銷售總額與訂單成立總數</p>
          </div>
          <div style={styles.legendWrapper}>
            <div style={styles.legendItem}>
              <span style={{ ...styles.legendDot, backgroundColor: "var(--color-primary)" }} />
              <span style={styles.legendText}>日營收 (NTD)</span>
            </div>
            <div style={styles.legendItem}>
              <span style={{ ...styles.legendDot, backgroundColor: "var(--color-secondary)" }} />
              <span style={styles.legendText}>訂單數 (筆)</span>
            </div>
          </div>
        </div>
        <div style={styles.chartWrapper}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={revenueTrend}
              margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-secondary)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="var(--color-secondary)" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.04)" />
              <XAxis 
                dataKey="date" 
                stroke="var(--text-muted)" 
                fontSize={12}
                tickLine={false} 
              />
              <YAxis 
                yAxisId="left"
                stroke="var(--text-muted)" 
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${value / 1000}k`}
              />
              <YAxis 
                yAxisId="right"
                orientation="right"
                stroke="var(--text-muted)" 
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                yAxisId="left"
                type="monotone"
                dataKey="revenue"
                stroke="var(--color-primary)"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorRevenue)"
              />
              <Area
                yAxisId="right"
                type="monotone"
                dataKey="orders"
                stroke="var(--color-secondary)"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorOrders)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 分類銷售佔比卡片 */}
      <div className="glass-card" style={styles.chartCardSmall}>
        <h3 style={styles.cardTitle}>熱銷類別佔比</h3>
        <p style={styles.cardSubTitle}>商品分類銷售額比例分佈</p>
        
        <div style={styles.pieWrapper}>
          <div style={styles.pieChartContainer}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomPieTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div style={styles.pieLegendList}>
            {categoryDistribution.map((item, index) => (
              <div key={index} style={styles.pieLegendRow}>
                <span style={{ ...styles.pieLegendDot, backgroundColor: item.color }} />
                <span style={styles.pieLegendName}>{item.name}</span>
                <span style={styles.pieLegendValue}>{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  chartsGrid: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr",
    gap: "24px",
    marginTop: "24px",
    width: "100%",
    "@media (max-width: 1024px)": {
      gridTemplateColumns: "1fr",
    }
  },
  chartCardLarge: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },
  chartCardSmall: {
    display: "flex",
    flexDirection: "column",
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "16px",
    flexWrap: "wrap",
    gap: "12px",
  },
  cardTitle: {
    fontSize: "16px",
    fontWeight: "600",
    color: "var(--text-primary)",
  },
  cardSubTitle: {
    fontSize: "12px",
    color: "var(--text-muted)",
    marginTop: "4px",
  },
  legendWrapper: {
    display: "flex",
    gap: "16px",
  },
  legendItem: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },
  legendDot: {
    width: "8px",
    height: "8px",
    borderRadius: "50%",
  },
  legendText: {
    fontSize: "12px",
    color: "var(--text-secondary)",
  },
  chartWrapper: {
    width: "100%",
    height: "280px",
    marginTop: "16px",
  },
  customTooltip: {
    background: "rgba(11, 17, 38, 0.9)",
    border: "1px solid var(--border-color)",
    backdropFilter: "blur(10px)",
    padding: "12px",
    borderRadius: "8px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.5)",
  },
  tooltipLabel: {
    fontSize: "12px",
    color: "var(--text-secondary)",
    fontWeight: "600",
    marginBottom: "6px",
  },
  tooltipValue: {
    fontSize: "13px",
    fontWeight: "500",
    lineHeight: "1.6",
  },
  pieWrapper: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    paddingTop: "12px",
  },
  pieChartContainer: {
    width: "100%",
    height: "170px",
    position: "relative",
  },
  pieLegendList: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    width: "100%",
    marginTop: "16px",
  },
  pieLegendRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    fontSize: "13px",
  },
  pieLegendDot: {
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    marginRight: "8px",
  },
  pieLegendName: {
    flex: 1,
    color: "var(--text-secondary)",
  },
  pieLegendValue: {
    fontWeight: "600",
    color: "var(--text-primary)",
  }
};
