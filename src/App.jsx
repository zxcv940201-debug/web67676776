import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import MetricCard from "./components/MetricCard";
import RevenueChart from "./components/RevenueChart";
import OrderTable from "./components/OrderTable";
import OrderDrawer from "./components/OrderDrawer";
import { mockOrders } from "./data/mockData";
import { 
  DollarSign, 
  ShoppingBag, 
  Truck, 
  AlertCircle,
  PlusCircle,
  RefreshCw,
  Info
} from "lucide-react";

export default function App() {
  const [orders, setOrders] = useState(mockOrders);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // 1. 狀態更新與刪除處理邏輯
  const handleUpdateStatus = (orderId, field, newValue) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === orderId ? { ...order, [field]: newValue } : order
      )
    );
    // 同步更新當前抽屜開啟的訂單詳情
    setSelectedOrder((prevSelected) => {
      if (prevSelected && prevSelected.id === orderId) {
        return { ...prevSelected, [field]: newValue };
      }
      return prevSelected;
    });
  };

  const handleDeleteOrder = (orderId) => {
    setOrders((prevOrders) => prevOrders.filter((order) => order.id !== orderId));
    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder(null);
    }
  };

  // 2. 全域搜尋與篩選 (過濾過後的訂單)
  const filteredOrders = orders.filter((order) => {
    const term = searchTerm.toLowerCase();
    return (
      order.id.toLowerCase().includes(term) ||
      order.customerName.toLowerCase().includes(term) ||
      (order.phone && order.phone.includes(term))
    );
  });

  // 3. 動態數據統計指標 (基於當前 state 自動重新計算，保證數據即時響應)
  const totalRevenue = orders
    .filter((o) => o.paymentStatus === "已付款")
    .reduce((sum, o) => sum + o.amount, 0);

  const pendingShipments = orders.filter((o) => o.shipmentStatus === "未出貨").length;
  
  const refundCount = orders.filter((o) => o.paymentStatus === "退款中").length;
  
  const orderSuccessRate = orders.length > 0 
    ? Math.round((orders.filter((o) => o.paymentStatus === "已付款" && o.shipmentStatus === "已送達").length / orders.length) * 100)
    : 0;

  // 4. 重設模擬資料 (方便演示)
  const handleResetData = () => {
    if (window.confirm("確定要重設所有資料回預設值嗎？")) {
      setOrders(mockOrders);
      setSelectedOrder(null);
      alert("數據已重設！");
    }
  };

  return (
    <div className="app-container">
      {/* 左側 Sidebar */}
      <div style={{
        ...styles.sidebarWrapper,
        transform: mobileSidebarOpen ? "translateX(0)" : "",
      }}>
        <Sidebar activeTab={activeTab} setActiveTab={(tab) => {
          setActiveTab(tab);
          setMobileSidebarOpen(false); // 手機板點選後關閉
        }} />
      </div>

      {/* 手機版側邊欄背景遮罩 */}
      {mobileSidebarOpen && (
        <div 
          style={styles.mobileBackdrop} 
          onClick={() => setMobileSidebarOpen(false)} 
        />
      )}

      {/* 主內容區 */}
      <main className="main-content">
        <Navbar 
          searchTerm={searchTerm} 
          setSearchTerm={setSearchTerm} 
          onToggleSidebar={() => setMobileSidebarOpen(!mobileSidebarOpen)}
        />

        <div className="content-body">
          
          {/* 頂部標題區 */}
          <div style={styles.headerArea}>
            <div>
              <h1 style={styles.pageTitle}>
                {activeTab === "dashboard" && "🪐 電商營運主儀表板"}
                {activeTab === "orders" && "📦 訂單管理系統"}
                {activeTab === "shipments" && "🚚 出貨物流中心"}
                {activeTab === "analytics" && "📊 營收數據分析"}
              </h1>
              <p style={styles.pageSubTitle}>
                {activeTab === "dashboard" && "歡迎回來！以下是今日電商平台即時營運數據指標與銷售走勢。"}
                {activeTab === "orders" && "管理買家訂單、即時審核付款狀態及快速篩選訂單。"}
                {activeTab === "shipments" && "處理包裹配送、填寫物流快遞單號，追蹤最新出貨流程。"}
                {activeTab === "analytics" && "多維度營收統計，掌握熱銷商品分類比例與業績成長。"}
              </p>
            </div>
            
            <div style={styles.headerBtnGroup}>
              <button 
                onClick={handleResetData}
                style={styles.resetBtn}
                className="btn btn-secondary"
                title="恢復成初始模擬數據"
              >
                <RefreshCw size={14} />
                重設模擬數據
              </button>
            </div>
          </div>

          {/* ==================== 1. 儀表板總覽分頁 ==================== */}
          {activeTab === "dashboard" && (
            <div>
              {/* 四個核心指標卡片 */}
              <div style={styles.metricsGrid}>
                <MetricCard
                  title="累積營業總額"
                  value={`NT$ ${totalRevenue.toLocaleString()}`}
                  sub="累計已完成付款的訂單總額"
                  icon={DollarSign}
                  color="primary"
                  percentage="+14.8%"
                  isTrendingUp={true}
                />
                <MetricCard
                  title="待出貨訂單"
                  value={`${pendingShipments} 筆`}
                  sub="已付款待倉庫安排配送訂單"
                  icon={Truck}
                  color="secondary"
                  percentage={`${orders.filter(o=>o.shipmentStatus==='未出貨').length} 待辦`}
                  isTrendingUp={pendingShipments > 0}
                />
                <MetricCard
                  title="待退款爭議"
                  value={`${refundCount} 筆`}
                  sub="退款中與爭議待處理訂單"
                  icon={AlertCircle}
                  color="accent"
                  percentage={refundCount > 2 ? "請儘速處理" : "風險低"}
                  isTrendingUp={refundCount > 2}
                />
                <MetricCard
                  title="營運完單率"
                  value={`${orderSuccessRate}%`}
                  sub="已收款且送達的訂單比例"
                  icon={ShoppingBag}
                  color="primary"
                  percentage="+4.2%"
                  isTrendingUp={true}
                />
              </div>

              {/* 統計圖表 (銷售走勢與商品佔比) */}
              <RevenueChart />

              {/* 最近訂單快照區 */}
              <div style={{ marginTop: "24px" }}>
                <div style={styles.sectionHeader}>
                  <h3 style={styles.sectionTitle}>近期交易快照 (Recent Transactions)</h3>
                  <button 
                    onClick={() => setActiveTab("orders")}
                    style={styles.viewAllBtn}
                  >
                    查看全部訂單 &rarr;
                  </button>
                </div>
                <OrderTable
                  orders={orders.slice(0, 5)}
                  onOrderSelect={setSelectedOrder}
                  onUpdateStatus={handleUpdateStatus}
                  onDeleteOrder={handleDeleteOrder}
                />
              </div>
            </div>
          )}

          {/* ==================== 2. 訂單管理分頁 ==================== */}
          {activeTab === "orders" && (
            <div>
              <div style={styles.alertBanner} className="glass-card">
                <Info size={16} color="var(--color-primary)" />
                <span>點擊「訂單編號」或右側「詳情圖示」，可拉出右側滑出式細節面板進行物流細節管理與列印出貨單。</span>
              </div>
              <OrderTable
                orders={filteredOrders}
                onOrderSelect={setSelectedOrder}
                onUpdateStatus={handleUpdateStatus}
                onDeleteOrder={handleDeleteOrder}
              />
            </div>
          )}

          {/* ==================== 3. 出貨追蹤分頁 ==================== */}
          {activeTab === "shipments" && (
            <div>
              <div style={styles.metricsGrid}>
                <MetricCard
                  title="未出貨訂單"
                  value={`${orders.filter(o => o.shipmentStatus === "未出貨").length} 筆`}
                  sub="等待物流安排中"
                  icon={AlertCircle}
                  color="accent"
                />
                <MetricCard
                  title="運送中訂單"
                  value={`${orders.filter(o => o.shipmentStatus === "已出貨").length} 筆`}
                  sub="快遞運送派遞中"
                  icon={Truck}
                  color="primary"
                />
                <MetricCard
                  title="已送達訂單"
                  value={`${orders.filter(o => o.shipmentStatus === "已送達").length} 筆`}
                  sub="買家已順利簽收"
                  icon={ShoppingBag}
                  color="secondary"
                />
              </div>

              {/* 出貨清單專用視圖 (只顯示需要配送的訂單) */}
              <div style={{ marginTop: "24px" }}>
                <h3 style={{ ...styles.sectionTitle, marginBottom: "16px" }}>出貨調度與派件面板</h3>
                <OrderTable
                  orders={orders.filter(o => o.shipmentStatus !== "已送達")}
                  onOrderSelect={setSelectedOrder}
                  onUpdateStatus={handleUpdateStatus}
                  onDeleteOrder={handleDeleteOrder}
                />
              </div>
            </div>
          )}

          {/* ==================== 4. 營收數據分頁 ==================== */}
          {activeTab === "analytics" && (
            <div>
              {/* 圖表大區塊 */}
              <RevenueChart />

              {/* 銷售數據與財務速覽卡片 */}
              <div style={{ ...styles.metricsGrid, marginTop: "24px" }}>
                <div className="glass-card" style={styles.infoSummaryCard}>
                  <h4 style={styles.cardHeaderTitle}>營運成效統計</h4>
                  <div style={styles.cardInfoRow}>
                    <span style={styles.infoKey}>平台總計訂單</span>
                    <span style={styles.infoVal}>{orders.length} 筆</span>
                  </div>
                  <div style={styles.cardInfoRow}>
                    <span style={styles.infoKey}>平均客單價 (AOV)</span>
                    <span style={styles.infoVal}>
                      NT$ {orders.length > 0 ? Math.round(orders.reduce((sum, o) => sum + o.amount, 0) / orders.length).toLocaleString() : 0}
                    </span>
                  </div>
                  <div style={styles.cardInfoRow}>
                    <span style={styles.infoKey}>付款成功總額</span>
                    <span style={{ ...styles.infoVal, color: "var(--color-primary)" }}>
                      NT$ {totalRevenue.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="glass-card" style={styles.infoSummaryCard}>
                  <h4 style={styles.cardHeaderTitle}>付款渠道概況</h4>
                  <div style={styles.cardInfoRow}>
                    <span style={styles.infoKey}>已付款總筆數</span>
                    <span style={styles.infoVal}>{orders.filter(o => o.paymentStatus === "已付款").length} 筆</span>
                  </div>
                  <div style={styles.cardInfoRow}>
                    <span style={styles.infoKey}>未付款筆數</span>
                    <span style={styles.infoVal}>{orders.filter(o => o.paymentStatus === "未付款").length} 筆</span>
                  </div>
                  <div style={styles.cardInfoRow}>
                    <span style={styles.infoKey}>退款處理中</span>
                    <span style={{ ...styles.infoVal, color: "var(--color-danger)" }}>
                      {orders.filter(o => o.paymentStatus === "退款中").length} 筆
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* 右側出貨詳情抽屜 */}
      {selectedOrder && (
        <OrderDrawer
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
          onUpdateStatus={handleUpdateStatus}
        />
      )}
    </div>
  );
}

const styles = {
  sidebarWrapper: {
    transition: "var(--transition-smooth)",
    zIndex: 105,
    "@media (max-width: 1024px)": {
      position: "fixed",
      left: 0,
      top: 0,
      bottom: 0,
      transform: "translateX(-100%)",
    }
  },
  mobileBackdrop: {
    position: "fixed",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    backdropFilter: "blur(4px)",
    zIndex: 102,
  },
  headerArea: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "24px",
    flexWrap: "wrap",
    gap: "16px",
  },
  pageTitle: {
    fontSize: "24px",
    fontWeight: "700",
    color: "var(--text-primary)",
    letterSpacing: "0.5px",
  },
  pageSubTitle: {
    fontSize: "13px",
    color: "var(--text-secondary)",
    marginTop: "6px",
  },
  headerBtnGroup: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  resetBtn: {
    padding: "8px 14px",
    fontSize: "12px",
    gap: "6px",
  },
  metricsGrid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "24px",
    width: "100%",
  },
  sectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "14px",
  },
  sectionTitle: {
    fontSize: "16px",
    fontWeight: "600",
    color: "var(--text-primary)",
  },
  viewAllBtn: {
    background: "transparent",
    border: "none",
    color: "var(--color-primary)",
    fontSize: "13px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "var(--transition-smooth)",
    ":hover": {
      textDecoration: "underline",
    }
  },
  alertBanner: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "12px 18px",
    borderRadius: "10px",
    fontSize: "13px",
    color: "var(--text-secondary)",
    backgroundColor: "rgba(0, 242, 254, 0.03)",
    borderColor: "rgba(0, 242, 254, 0.15)",
    marginBottom: "16px",
  },
  infoSummaryCard: {
    flex: 1,
    minWidth: "280px",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  cardHeaderTitle: {
    fontSize: "15px",
    fontWeight: "600",
    color: "var(--text-primary)",
    borderBottom: "1px solid var(--border-color)",
    paddingBottom: "10px",
  },
  cardInfoRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: "14px",
  },
  infoKey: {
    color: "var(--text-secondary)",
  },
  infoVal: {
    fontWeight: "600",
  }
};
