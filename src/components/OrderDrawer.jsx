import React, { useState, useEffect } from "react";
import { X, User, Phone, Mail, MapPin, ClipboardList, Clock, Truck, CreditCard, Receipt, FileText } from "lucide-react";

export default function OrderDrawer({ order, onClose, onUpdateStatus }) {
  const [trackingNo, setTrackingNo] = useState("");

  useEffect(() => {
    if (order) {
      setTrackingNo(order.trackingNumber || "");
    }
  }, [order]);

  if (!order) return null;

  // 計算物流進度步數
  const getTimelineSteps = () => {
    const steps = [
      { title: "訂單已成立", time: order.date, active: true },
      { 
        title: order.paymentStatus === "已付款" ? "付款完成" : order.paymentStatus === "退款中" ? "退款處理中" : "等待付款中", 
        time: order.paymentStatus === "已付款" ? order.date : "", 
        active: order.paymentStatus === "已付款" || order.paymentStatus === "退款中",
        status: order.paymentStatus
      },
      { 
        title: order.shipmentStatus === "已送達" ? "商品已送達" : order.shipmentStatus === "已出貨" ? "商品運送中" : "訂單準備出貨", 
        time: order.shipmentStatus !== "未出貨" ? "隨後出貨" : "", 
        active: order.shipmentStatus !== "未出貨" 
      }
    ];
    return steps;
  };

  const handleUpdateShipment = (newStatus) => {
    const tracking = newStatus === "已出貨" && !trackingNo ? "SF" + Math.floor(Math.random() * 1000000000) : trackingNo;
    if (newStatus === "已出貨" && !order.trackingNumber) {
      onUpdateStatus(order.id, "trackingNumber", tracking);
      setTrackingNo(tracking);
    }
    onUpdateStatus(order.id, "shipmentStatus", newStatus);
  };

  return (
    <div style={styles.overlay}>
      {/* 遮罩背景點擊關閉 */}
      <div style={styles.backdrop} onClick={onClose} />

      {/* 抽屜主體 */}
      <div style={styles.drawer} className="glass-card">
        {/* 標頭 */}
        <div style={styles.header}>
          <div style={styles.titleWrapper}>
            <Receipt size={22} color="var(--color-primary)" />
            <h3 style={styles.title}>訂單詳情</h3>
            <span style={styles.orderId}>{order.id}</span>
          </div>
          <button style={styles.closeBtn} onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* 抽屜內容 */}
        <div style={styles.content}>
          
          {/* 狀態快捷面板 */}
          <div style={styles.statusSection}>
            <div style={styles.statusBox}>
              <div style={styles.statusBoxLabel}>
                <CreditCard size={14} style={{ marginRight: "6px" }} />
                付款狀態
              </div>
              <select
                value={order.paymentStatus}
                onChange={(e) => onUpdateStatus(order.id, "paymentStatus", e.target.value)}
                className="select-field"
                style={{ ...styles.statusSelect, borderColor: order.paymentStatus === "已付款" ? "var(--color-success)" : "rgba(255,255,255,0.1)" }}
              >
                <option value="已付款">已付款</option>
                <option value="未付款">未付款</option>
                <option value="退款中">退款中</option>
              </select>
            </div>

            <div style={styles.statusBox}>
              <div style={styles.statusBoxLabel}>
                <Truck size={14} style={{ marginRight: "6px" }} />
                出貨狀態
              </div>
              <select
                value={order.shipmentStatus}
                onChange={(e) => handleUpdateShipment(e.target.value)}
                className="select-field"
                style={{ ...styles.statusSelect, borderColor: order.shipmentStatus !== "未出貨" ? "var(--color-primary)" : "rgba(255,255,255,0.1)" }}
              >
                <option value="未出貨">未出貨</option>
                <option value="已出貨">已出貨 (運送中)</option>
                <option value="已送達">已送達</option>
              </select>
            </div>
          </div>

          {/* 顧客資訊 */}
          <div style={styles.section}>
            <h4 style={styles.sectionTitle}>
              <User size={16} color="var(--color-primary)" />
              顧客與配送資訊
            </h4>
            <div style={styles.infoList}>
              <div style={styles.infoRow}>
                <span style={styles.infoLabel}>姓名：</span>
                <span style={styles.infoValue}>{order.customerName}</span>
              </div>
              <div style={styles.infoRow}>
                <span style={styles.infoLabel}>電話：</span>
                <span style={styles.infoValue}>{order.phone}</span>
              </div>
              <div style={styles.infoRow}>
                <span style={styles.infoLabel}>信箱：</span>
                <span style={styles.infoValue}>{order.email}</span>
              </div>
              <div style={styles.infoRow}>
                <span style={styles.infoLabel}><MapPin size={14} style={{ display: "inline", marginRight: "4px" }} />地址：</span>
                <span style={styles.infoValue}>{order.shippingAddress}</span>
              </div>
            </div>
          </div>

          {/* 商品明細 */}
          <div style={styles.section}>
            <h4 style={styles.sectionTitle}>
              <ClipboardList size={16} color="var(--color-primary)" />
              訂購商品清單
            </h4>
            <div style={styles.itemsTable}>
              {order.items.map((item, idx) => (
                <div key={idx} style={styles.itemRow}>
                  <div style={styles.itemNameWrapper}>
                    <div style={styles.itemName}>{item.name}</div>
                    <div style={styles.itemPrice}>NT$ {item.price.toLocaleString()} x {item.qty}</div>
                  </div>
                  <div style={styles.itemTotal}>
                    NT$ {(item.price * item.qty).toLocaleString()}
                  </div>
                </div>
              ))}
              <div style={styles.totalRow}>
                <span>總計金額</span>
                <span style={styles.totalAmount}>NT$ {order.amount.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* 物流編號 */}
          {order.shipmentStatus !== "未出貨" && (
            <div style={styles.section}>
              <h4 style={styles.sectionTitle}>
                <Truck size={16} color="var(--color-primary)" />
                物流追蹤
              </h4>
              <div style={styles.trackingBox}>
                <span style={styles.infoLabel}>快遞單號：</span>
                <input
                  type="text"
                  value={trackingNo}
                  onChange={(e) => {
                    setTrackingNo(e.target.value);
                    onUpdateStatus(order.id, "trackingNumber", e.target.value);
                  }}
                  placeholder="輸入快遞物流編號"
                  className="input-field"
                  style={styles.trackingInput}
                />
              </div>
            </div>
          )}

          {/* 進度時間軸 */}
          <div style={styles.section}>
            <h4 style={styles.sectionTitle}>
              <Clock size={16} color="var(--color-primary)" />
              訂單處理進度
            </h4>
            <div className="timeline">
              {getTimelineSteps().map((step, idx) => (
                <div 
                  key={idx} 
                  className={`timeline-item ${step.active ? "active" : ""}`}
                >
                  <div 
                    className="timeline-dot" 
                    style={{
                      borderColor: step.active 
                        ? (step.status === "退款中" ? "var(--color-danger)" : "var(--color-primary)") 
                        : "var(--text-muted)",
                      boxShadow: step.active ? `0 0 8px ${step.status === "退款中" ? "rgba(239, 68, 68, 0.4)" : "var(--color-primary-glow)"}` : "none"
                    }}
                  />
                  <div className="timeline-content">
                    <div style={{
                      ...styles.timelineTitle,
                      color: step.active ? "var(--text-primary)" : "var(--text-muted)"
                    }}>
                      {step.title}
                    </div>
                    {step.time && <div className="timeline-time">{step.time}</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 備註資訊 */}
          {order.note && (
            <div style={styles.section}>
              <h4 style={styles.sectionTitle}>備註</h4>
              <div style={styles.noteBox}>
                {order.note}
              </div>
            </div>
          )}
        </div>

        {/* 底部操作 */}
        <div style={styles.footer}>
          <button 
            style={styles.printBtn} 
            className="btn btn-secondary"
            onClick={() => {
              alert("正在生成出貨明細列印畫面...");
              window.print();
            }}
          >
            <FileText size={16} />
            列印出貨單
          </button>
          <button 
            style={styles.actionMainBtn} 
            className="btn btn-primary"
            onClick={() => {
              if (order.shipmentStatus === "未出貨") {
                handleUpdateShipment("已出貨");
                alert("已成功將訂單標記為「已出貨」！已產生模擬物流追蹤單號。");
              } else if (order.shipmentStatus === "已出貨") {
                handleUpdateShipment("已送達");
                alert("已確認訂單「已送達」買家！");
              } else {
                alert("訂單已完成派送！");
              }
            }}
          >
            {order.shipmentStatus === "未出貨" ? "確認安排出貨" : order.shipmentStatus === "已出貨" ? "確認送達完成" : "訂單已完成"}
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 200,
    display: "flex",
    justifyContent: "flex-end",
  },
  backdrop: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    backdropFilter: "blur(4px)",
  },
  drawer: {
    position: "relative",
    width: "480px",
    maxWidth: "100%",
    height: "100%",
    backgroundColor: "#0b1226",
    borderLeft: "1px solid var(--border-color)",
    borderRadius: "20px 0 0 20px",
    boxShadow: "-10px 0 40px rgba(0,0,0,0.5)",
    display: "flex",
    flexDirection: "column",
    animation: "slideIn 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    padding: 0, // 覆寫 glass-card 內建 padding
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "24px",
    borderBottom: "1px solid var(--border-color)",
  },
  titleWrapper: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  title: {
    fontSize: "18px",
    fontWeight: "700",
    color: "var(--text-primary)",
  },
  orderId: {
    fontSize: "12px",
    backgroundColor: "rgba(0, 242, 254, 0.1)",
    border: "1px solid rgba(0, 242, 254, 0.2)",
    color: "var(--color-primary)",
    padding: "2px 8px",
    borderRadius: "4px",
    fontFamily: "monospace",
  },
  closeBtn: {
    background: "transparent",
    border: "none",
    color: "var(--text-secondary)",
    cursor: "pointer",
    padding: "4px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "var(--transition-smooth)",
    ":hover": {
      backgroundColor: "rgba(255,255,255,0.05)",
      color: "var(--text-primary)"
    }
  },
  content: {
    flex: 1,
    overflowY: "auto",
    padding: "24px",
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },
  statusSection: {
    display: "flex",
    gap: "16px",
  },
  statusBox: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  statusBoxLabel: {
    fontSize: "12px",
    color: "var(--text-secondary)",
    display: "flex",
    alignItems: "center",
  },
  statusSelect: {
    width: "100%",
    padding: "8px 12px",
    backgroundColor: "rgba(255,255,255,0.02)",
  },
  section: {
    borderBottom: "1px solid rgba(255,255,255,0.03)",
    paddingBottom: "20px",
  },
  sectionTitle: {
    fontSize: "14px",
    fontWeight: "600",
    color: "var(--text-primary)",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginBottom: "12px",
  },
  infoList: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  infoRow: {
    display: "flex",
    fontSize: "13px",
    lineHeight: "1.5",
  },
  infoLabel: {
    width: "70px",
    color: "var(--text-secondary)",
    flexShrink: 0,
  },
  infoValue: {
    color: "var(--text-primary)",
    wordBreak: "break-all",
  },
  itemsTable: {
    backgroundColor: "rgba(255,255,255,0.01)",
    border: "1px solid var(--border-color)",
    borderRadius: "10px",
    padding: "16px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  itemRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: "13px",
    borderBottom: "1px solid rgba(255,255,255,0.02)",
    paddingBottom: "8px",
  },
  itemNameWrapper: {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
  },
  itemName: {
    fontWeight: "500",
    color: "var(--text-primary)",
  },
  itemPrice: {
    fontSize: "11px",
    color: "var(--text-muted)",
  },
  itemTotal: {
    fontWeight: "600",
    color: "var(--text-primary)",
  },
  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontWeight: "600",
    fontSize: "14px",
    marginTop: "8px",
    color: "var(--text-primary)",
  },
  totalAmount: {
    color: "var(--color-primary)",
    fontSize: "16px",
    fontWeight: "700",
  },
  trackingBox: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  trackingInput: {
    flex: 1,
    padding: "6px 12px",
  },
  timelineTitle: {
    fontSize: "13px",
    fontWeight: "600",
  },
  noteBox: {
    fontSize: "13px",
    color: "var(--text-secondary)",
    backgroundColor: "rgba(245, 175, 25, 0.05)",
    border: "1px solid rgba(245, 175, 25, 0.2)",
    padding: "12px",
    borderRadius: "8px",
    lineHeight: "1.4",
  },
  footer: {
    padding: "24px",
    borderTop: "1px solid var(--border-color)",
    display: "flex",
    gap: "12px",
  },
  printBtn: {
    flex: 1,
  },
  actionMainBtn: {
    flex: 1.5,
  }
};
