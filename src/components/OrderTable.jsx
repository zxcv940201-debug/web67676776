import React, { useState } from "react";
import { Eye, Edit3, Trash2, Filter, DollarSign, Truck } from "lucide-react";

export default function OrderTable({ orders, onOrderSelect, onUpdateStatus, onDeleteOrder }) {
  const [filterPayment, setFilterPayment] = useState("all");
  const [filterShipment, setFilterShipment] = useState("all");

  // 根據篩選器篩選訂單
  const filteredOrders = orders.filter((order) => {
    const matchPayment = filterPayment === "all" || order.paymentStatus === filterPayment;
    const matchShipment = filterShipment === "all" || order.shipmentStatus === filterShipment;
    return matchPayment && matchShipment;
  });

  // 取得狀態對應的 badge 類別
  const getPaymentBadge = (status) => {
    switch (status) {
      case "已付款": return "badge badge-success";
      case "未付款": return "badge badge-pending";
      case "退款中": return "badge badge-danger";
      default: return "badge";
    }
  };

  const getShipmentBadge = (status) => {
    switch (status) {
      case "已送達": return "badge badge-success";
      case "已出貨": return "badge badge-success"; // 已出貨也是正向狀態，但可與已送達區分
      case "未出貨": return "badge badge-pending";
      default: return "badge";
    }
  };

  return (
    <div className="glass-card" style={styles.container}>
      {/* 篩選控制器 */}
      <div style={styles.filterBar}>
        <div style={styles.filterTitle}>
          <Filter size={16} color="var(--color-primary)" />
          <span>條件篩選</span>
        </div>
        <div style={styles.filterGroup}>
          <div style={styles.selectWrapper}>
            <span style={styles.selectLabel}>付款狀態：</span>
            <select
              value={filterPayment}
              onChange={(e) => setFilterPayment(e.target.value)}
              className="select-field"
              style={styles.select}
            >
              <option value="all">全部</option>
              <option value="已付款">已付款</option>
              <option value="未付款">未付款</option>
              <option value="退款中">退款中</option>
            </select>
          </div>

          <div style={styles.selectWrapper}>
            <span style={styles.selectLabel}>出貨狀態：</span>
            <select
              value={filterShipment}
              onChange={(e) => setFilterShipment(e.target.value)}
              className="select-field"
              style={styles.select}
            >
              <option value="all">全部</option>
              <option value="未出貨">未出貨</option>
              <option value="已出貨">已出貨</option>
              <option value="已送達">已送達</option>
            </select>
          </div>
        </div>
        <div style={styles.countText}>
          共找到 <span style={{ color: "var(--color-primary)", fontWeight: "bold" }}>{filteredOrders.length}</span> 筆訂單
        </div>
      </div>

      {/* 訂單列表表格 */}
      <div className="table-wrapper">
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>訂單編號</th>
              <th>顧客資訊</th>
              <th>訂單金額</th>
              <th>付款狀態</th>
              <th>出貨狀態</th>
              <th>下單時間</th>
              <th style={{ textAlign: "center" }}>快捷操作 / 詳情</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order) => (
                <tr key={order.id}>
                  {/* 訂單編號 */}
                  <td style={{ fontWeight: "600", color: "var(--color-primary)" }}>
                    <button 
                      onClick={() => onOrderSelect(order)}
                      style={styles.orderLink}
                    >
                      {order.id}
                    </button>
                  </td>

                  {/* 顧客資訊 */}
                  <td>
                    <div style={styles.customerName}>{order.customerName}</div>
                    <div style={styles.customerContact}>{order.phone}</div>
                  </td>

                  {/* 訂單金額 */}
                  <td style={{ fontWeight: "600" }}>
                    NT$ {order.amount.toLocaleString()}
                  </td>

                  {/* 付款狀態 (可於表格中直接修改，展現高互動性) */}
                  <td>
                    <select
                      value={order.paymentStatus}
                      onChange={(e) => onUpdateStatus(order.id, "paymentStatus", e.target.value)}
                      className={getPaymentBadge(order.paymentStatus)}
                      style={styles.inlineSelect}
                    >
                      <option value="已付款">🟢 已付款</option>
                      <option value="未付款">🟡 未付款</option>
                      <option value="退款中">🔴 退款中</option>
                    </select>
                  </td>

                  {/* 出貨狀態 (可於表格中直接修改，展現高互動性) */}
                  <td>
                    <select
                      value={order.shipmentStatus}
                      onChange={(e) => onUpdateStatus(order.id, "shipmentStatus", e.target.value)}
                      className={getShipmentBadge(order.shipmentStatus)}
                      style={styles.inlineSelect}
                    >
                      <option value="未出貨">🟡 未出貨</option>
                      <option value="已出貨">🔵 已出貨</option>
                      <option value="已送達">🟢 已送達</option>
                    </select>
                  </td>

                  {/* 下單時間 */}
                  <td style={{ color: "var(--text-secondary)" }}>
                    {order.date}
                  </td>

                  {/* 操作 */}
                  <td>
                    <div style={styles.actionsCell}>
                      <button
                        title="查看訂單詳情"
                        onClick={() => onOrderSelect(order)}
                        style={{ ...styles.actionBtn, color: "var(--color-primary)" }}
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        title="刪除訂單"
                        onClick={() => {
                          if (window.confirm(`確定要刪除訂單 ${order.id} 嗎？`)) {
                            onDeleteOrder(order.id);
                          }
                        }}
                        style={{ ...styles.actionBtn, color: "var(--color-danger)" }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" style={styles.emptyCell}>
                  沒有符合篩選條件的訂單
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles = {
  container: {
    marginTop: "24px",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  filterBar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "16px",
    paddingBottom: "8px",
  },
  filterTitle: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontWeight: "600",
    fontSize: "14px",
  },
  filterGroup: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    flexWrap: "wrap",
  },
  selectWrapper: {
    display: "flex",
    alignItems: "center",
    fontSize: "13px",
  },
  selectLabel: {
    color: "var(--text-secondary)",
  },
  select: {
    padding: "6px 12px",
    borderRadius: "6px",
    background: "rgba(11, 17, 38, 0.8)",
  },
  countText: {
    fontSize: "13px",
    color: "var(--text-secondary)",
  },
  orderLink: {
    background: "transparent",
    border: "none",
    color: "var(--color-primary)",
    fontWeight: "600",
    cursor: "pointer",
    fontSize: "14px",
    textDecoration: "underline",
    padding: 0,
    outline: "none",
    textAlign: "left",
  },
  customerName: {
    fontWeight: "500",
  },
  customerContact: {
    fontSize: "12px",
    color: "var(--text-muted)",
    marginTop: "2px",
  },
  inlineSelect: {
    border: "none",
    cursor: "pointer",
    fontWeight: "500",
    paddingRight: "20px",
    outline: "none",
  },
  actionsCell: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "12px",
  },
  actionBtn: {
    background: "rgba(255, 255, 255, 0.04)",
    border: "1px solid var(--border-color)",
    borderRadius: "6px",
    width: "32px",
    height: "32px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    transition: "var(--transition-smooth)",
  },
  emptyCell: {
    textAlign: "center",
    padding: "40px",
    color: "var(--text-muted)",
  }
};
