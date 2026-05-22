// 模擬電商後台數據

// 訂單狀態定義：
// 付款狀態: '已付款' | '未付款' | '退款中'
// 出貨狀態: '未出貨' | '已出貨' | '已送達'

export const mockOrders = [
  {
    id: "ORD-20260522001",
    customerName: "陳志豪",
    email: "chen.ch@example.com",
    phone: "0912-345-678",
    date: "2026-05-22 09:30",
    amount: 15400,
    paymentStatus: "已付款",
    shipmentStatus: "未出貨",
    shippingAddress: "台北市大安區信義路四段 234 號 5 樓",
    trackingNumber: "",
    items: [
      { name: "A7 Pro 降噪藍牙耳機", qty: 2, price: 6800 },
      { name: "氮化鎵 100W 快速充電頭", qty: 2, price: 900 }
    ],
    note: "請於下午兩點後配送，謝謝！"
  },
  {
    id: "ORD-20260522002",
    customerName: "林美玲",
    email: "mei.ling@example.com",
    phone: "0923-456-789",
    date: "2026-05-22 08:15",
    amount: 3200,
    paymentStatus: "已付款",
    shipmentStatus: "已出貨",
    shippingAddress: "新北市板橋區文化路二段 56 號",
    trackingNumber: "SF1689230495",
    items: [
      { name: "極簡真皮短夾 (經典黑)", qty: 1, price: 3200 }
    ],
    note: ""
  },
  {
    id: "ORD-20260521003",
    customerName: "王小明",
    email: "xiaoming.w@example.com",
    phone: "0934-567-890",
    date: "2026-05-21 21:40",
    amount: 8750,
    paymentStatus: "未付款",
    shipmentStatus: "未出貨",
    shippingAddress: "台中市西屯區台灣大道三段 99 號",
    trackingNumber: "",
    items: [
      { name: "人體工學透氣網椅", qty: 1, price: 7900 },
      { name: "多功能金屬滑鼠墊", qty: 1, price: 850 }
    ],
    note: "希望儘快出貨"
  },
  {
    id: "ORD-20260521004",
    customerName: "張雅婷",
    email: "yating.chang@example.com",
    phone: "0945-678-901",
    date: "2026-05-21 16:20",
    amount: 1980,
    paymentStatus: "已付款",
    shipmentStatus: "已送達",
    shippingAddress: "高雄市苓雅區五福三路 21 號",
    trackingNumber: "TWPOST9920349",
    items: [
      { name: "雙層不鏽鋼保溫杯 500ml", qty: 2, price: 990 }
    ],
    note: ""
  },
  {
    id: "ORD-20260521005",
    customerName: "李俊傑",
    email: "jjlee@example.com",
    phone: "0956-789-012",
    date: "2026-05-21 11:05",
    amount: 24500,
    paymentStatus: "退款中",
    shipmentStatus: "未出貨",
    shippingAddress: "桃園市中壢區中大路 300 號",
    trackingNumber: "",
    items: [
      { name: "4K 27吋專業色彩螢幕", qty: 1, price: 19900 },
      { name: "鋁合金螢幕雙關節支架", qty: 1, price: 4600 }
    ],
    note: "買錯規格，申請退款"
  },
  {
    id: "ORD-20260520006",
    customerName: "黃詩婷",
    email: "shiting.h@example.com",
    phone: "0967-890-123",
    date: "2026-05-20 18:50",
    amount: 4350,
    paymentStatus: "已付款",
    shipmentStatus: "已送達",
    shippingAddress: "新竹市東區光復路二段 101 號",
    trackingNumber: "SF1689230112",
    items: [
      { name: "極速無線充電座 (三合一)", qty: 1, price: 2150 },
      { name: "輕量化編織傳輸線 1.5m", qty: 2, price: 1100 }
    ],
    note: ""
  },
  {
    id: "ORD-20260520007",
    customerName: "吳建宏",
    email: "jhwu@example.com",
    phone: "0978-901-234",
    date: "2026-05-20 14:12",
    amount: 1250,
    paymentStatus: "未付款",
    shipmentStatus: "未出貨",
    shippingAddress: "台南市東區大學路 1 號",
    trackingNumber: "",
    items: [
      { name: "極簡電腦螢幕增高架", qty: 1, price: 1250 }
    ],
    note: "ATM轉帳中"
  },
  {
    id: "ORD-20260519008",
    customerName: "蔡佩芬",
    email: "pf.tsai@example.com",
    phone: "0989-012-345",
    date: "2026-05-19 10:25",
    amount: 8800,
    paymentStatus: "已付款",
    shipmentStatus: "已出貨",
    shippingAddress: "基隆市信義區信一路 180 號",
    trackingNumber: "SF1689228945",
    items: [
      { name: "智能除濕機 (靜音版)", qty: 1, price: 8800 }
    ],
    note: "管理室代收"
  },
  {
    id: "ORD-20260519009",
    customerName: "劉冠宇",
    email: "guanyu.liu@example.com",
    phone: "0990-123-456",
    date: "2026-05-19 09:05",
    amount: 5600,
    paymentStatus: "已付款",
    shipmentStatus: "已送達",
    shippingAddress: "宜蘭市神農路一段 1 號",
    trackingNumber: "TWPOST9918731",
    items: [
      { name: "高質感防潑水後背包", qty: 2, price: 2800 }
    ],
    note: ""
  },
  {
    id: "ORD-20260518010",
    customerName: "謝佳穎",
    email: "chiaying.hsieh@example.com",
    phone: "0911-222-333",
    date: "2026-05-18 15:45",
    amount: 3800,
    paymentStatus: "已付款",
    shipmentStatus: "已送達",
    shippingAddress: "花蓮市大學路二段 1 號",
    trackingNumber: "TWPOST9917621",
    items: [
      { name: "可折疊便攜式藍牙鍵盤", qty: 2, price: 1900 }
    ],
    note: ""
  }
];

// 營收走勢數據 (過去7天)
export const revenueTrend = [
  { date: "05-16", revenue: 42000, orders: 12 },
  { date: "05-17", revenue: 58000, orders: 15 },
  { date: "05-18", revenue: 38000, orders: 10 },
  { date: "05-19", revenue: 64000, orders: 18 },
  { date: "05-20", revenue: 52000, orders: 14 },
  { date: "05-21", revenue: 78000, orders: 22 },
  { date: "05-22", revenue: 95400, orders: 27 }
];

// 商品類別佔比
export const categoryDistribution = [
  { name: "3C數位科技", value: 45, color: "#00f2fe" },
  { name: "居家生活精品", value: 25, color: "#4facfe" },
  { name: "個人配件包袋", value: 20, color: "#7f00ff" },
  { name: "其他美妝保養", value: 10, color: "#f5af19" }
];
