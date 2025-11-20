import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, ComposedChart, Legend, PieChart, Pie, Cell } from 'recharts';
import { TrendingDown, TrendingUp, ChevronDown, ChevronRight } from 'lucide-react';

const CEOReport = () => {
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard', 'income-statement', 'balance-sheet', 'cash-flow', 'operating-expense'
  const [showSalesDetail, setShowSalesDetail] = useState(true);
  const [showItemDetail, setShowItemDetail] = useState(true);
  const [showProfitDetail, setShowProfitDetail] = useState(true);
  const [showItemProfitDetail, setShowItemProfitDetail] = useState(true);
  const [showExpenseDetail, setShowExpenseDetail] = useState(true);
  const [showDiscountDetail, setShowDiscountDetail] = useState(true);
  const [showItemDiscountDetail, setShowItemDiscountDetail] = useState(true);
  const [showSeasonSalesDetail, setShowSeasonSalesDetail] = useState(true);
  const [showMuDetail, setShowMuDetail] = useState(true);
  const [showEndInventoryDetail, setShowEndInventoryDetail] = useState(true);
  const [expandedItems, setExpandedItems] = useState({});
  const [muType, setMuType] = useState('발주'); // '발주' 또는 '매출'
  const [costType, setCostType] = useState('발주'); // '발주' 또는 '매출' (25FW 원가현황)
  const [expenseType, setExpenseType] = useState('당월'); // '당월' 또는 '누적' (비용요약)
  const [expensePeriodType, setExpensePeriodType] = useState('YTD'); // 'YTD' 또는 '당월' (영업비 분석)
  const [selectedChannel, setSelectedChannel] = useState(null); // 채널별 매출 선택
  const [selectedSalesItem, setSelectedSalesItem] = useState(null); // 아이템별 매출 선택
  const [selectedInventoryItem, setSelectedInventoryItem] = useState(null); // 아이템별 재고 선택
  
  // 대분류별 영업비 토글 상태
  const [operatingExpenseToggles, setOperatingExpenseToggles] = useState({
    인건비: false,
    광고선전비: false,
    지급수수료: false,
    '식대/출장비': false,
    사무실임차료: false,
    '샘플/개발비': false,
    감가상각비: false,
    기타비용: false
  });

  const toggleOperatingExpense = (category) => {
    setOperatingExpenseToggles(prev => ({
      ...prev,
      [category]: !prev[category]
    }));
  };

  // 선택된 대분류 카테고리
  const [selectedCategory, setSelectedCategory] = useState(null);
  
  // 손익계산서 토글 상태 (기본값: 접힌 상태)
  const [incomeStatementToggles, setIncomeStatementToggles] = useState({
    tagSales: false,
    actualSales: false,
    cogs: false,
    directCost: false,
    operatingExpense: false,
    nonOperating: false
  });

  // 재무상태표 토글 상태 (기본값: 접힌 상태)
  const [balanceSheetToggles, setBalanceSheetToggles] = useState({
    currentAssets: false,
    nonCurrentAssets: false,
    currentLiabilities: false,
    nonCurrentLiabilities: false,
    equity: false
  });

  // 현금흐름표 토글 상태 (기본값: 접힌 상태)
  const [cashFlowToggles, setCashFlowToggles] = useState({
    operating: false,
    financing: false
  });

  // 채널별 YOY 데이터
  const channelYOY = {
    'US WHS': [36, 60, 84, 65, 43, 65, 71, 42, 44, 115],
    'US EC': [93, 88, 107, 95, 113, 135, 160, 110, 129, 129],
    'EU EC': [60, 53, 52, 46, 47, 53, 70, 36, 18, 32],
    'License': [156, 81, 146, 59, 92, 61, 80, 50, 100, 70]
  };

  // 아이템별 매출 YOY 데이터
  const salesItemYOY = {
    '25FW': [0, 0, 0, 0, 0, 0, 74, 40, 45, 67],
    '25SS': [48, 86, 185, 202, 355, 565, 501, 458, 468, 206],
    '24FW': [131, 107, 130, 104, 87, 171, 347, 258, 318, 383],
    '24SS': [204, 127, 136, 179, 290, 81, 119, 287, 201, 336],
    '과시즌': [629, 143, 44, 26, 17, 14, 25, 59, 259, 94]
  };

  // 아이템별 재고 YOY 데이터
  const inventoryItemYOY = {
    '25FW': [0, 0, 0, 0, 0, 632, 75, 113, 153, 131],
    '25SS': [87, 155, 185, 234, 262, 293, 321, 384, 433, 514],
    '24FW': [155, 191, 230, 286, 415, 483, 469, 495, 434, 536],
    '24SS': [120, 247, 134, 848, 1409, 1519, 756, 1315, 1263, 1020],
    '과시즌': [85, 130, 214, 181, 201, 226, 159, 290, 216, 149]
  };

  // 손익계산서 데이터
  const incomeStatementData = [
    { category: '1.TAG매출', jan: 2205, feb: 2255, mar: 3047, apr: 2578, may: 2592, jun: 2746, jul: 3194, aug: 3062, sep: 3298, oct: 3982, nov: 4710, dec: 4889, total: 38559, isHeader: true, toggleKey: 'tagSales' },
    { category: 'Ecommerce (US)', jan: 1732, feb: 1641, mar: 2162, apr: 1868, may: 2183, jun: 2431, jul: 2705, aug: 2459, sep: 2735, oct: 3266, nov: 4429, dec: 4644, total: 32256, indent: 1, parentToggle: 'tagSales' },
    { category: 'Ecommerce (EU)', jan: 129, feb: 118, mar: 145, apr: 138, may: 122, jun: 115, jul: 172, aug: 76, sep: 53, oct: 82, nov: 141, dec: 148, total: 1438, indent: 1, parentToggle: 'tagSales' },
    { category: 'Wholesale', jan: 255, feb: 450, mar: 657, apr: 510, may: 236, jun: 166, jul: 220, aug: 475, sep: 418, oct: 564, nov: 69, dec: 45, total: 4065, indent: 1, parentToggle: 'tagSales' },
    { category: 'Other Income', jan: 0, feb: 0, mar: 0, apr: 0, may: 0, jun: 0, jul: 0, aug: 0, sep: 8, oct: 0, nov: 0, dec: 0, total: 8, indent: 1, parentToggle: 'tagSales' },
    { category: 'License', jan: 89, feb: 46, mar: 83, apr: 62, may: 51, jun: 34, jul: 96, aug: 52, sep: 92, oct: 62, nov: 72, dec: 52, total: 791, indent: 1, parentToggle: 'tagSales' },
    { category: '2. 실판매출', jan: 1336, feb: 1246, mar: 1817, apr: 1633, may: 1696, jun: 1700, jul: 1631, aug: 1590, sep: 1695, oct: 1936, nov: 2632, dec: 2699, total: 21611, isHeader: true, toggleKey: 'actualSales' },
    { category: 'Ecommerce (US)', jan: 1069, feb: 957, mar: 1373, apr: 1267, may: 1489, jun: 1559, jul: 1386, aug: 1226, sep: 1396, oct: 1615, nov: 2459, dec: 2552, total: 18349, indent: 1, parentToggle: 'actualSales' },
    { category: 'Ecommerce (EU)', jan: 90, feb: 65, mar: 87, apr: 94, may: 83, jun: 69, jul: 87, aug: 42, sep: 30, oct: 48, nov: 76, dec: 79, total: 849, indent: 1, parentToggle: 'actualSales' },
    { category: 'Wholesale', jan: 89, feb: 178, mar: 274, apr: 210, may: 73, jun: 37, jul: 63, aug: 166, sep: 172, oct: 202, nov: 25, dec: 16, total: 1506, indent: 1, parentToggle: 'actualSales' },
    { category: 'Other Income', jan: 0, feb: 0, mar: 0, apr: 0, may: 0, jun: 0, jul: 0, aug: 103, sep: 5, oct: 8, nov: 0, dec: 0, total: 116, indent: 1, parentToggle: 'actualSales' },
    { category: 'License', jan: 89, feb: 46, mar: 83, apr: 62, may: 51, jun: 34, jul: 96, aug: 52, sep: 92, oct: 62, nov: 72, dec: 52, total: 791, indent: 1, parentToggle: 'actualSales' },
    { category: '3. 매출원가', jan: 382, feb: 390, mar: 543, apr: 538, may: 544, jun: 570, jul: 651, aug: 691, sep: 694, oct: 812, nov: 925, dec: 966, total: 7705, isHeader: true, toggleKey: 'cogs' },
    { category: 'Ecommerce (US)', jan: 365, feb: 326, mar: 474, apr: 410, may: 469, jun: 513, jul: 576, aug: 501, sep: 576, oct: 675, nov: 886, dec: 929, total: 6699, indent: 1, parentToggle: 'cogs' },
    { category: 'Ecommerce (EU)', jan: 27, feb: 25, mar: 35, apr: 26, may: 28, jun: 25, jul: 34, aug: 17, sep: 15, oct: 15, nov: 27, dec: 29, total: 304, indent: 1, parentToggle: 'cogs' },
    { category: 'Wholesale', jan: 40, feb: 84, mar: 130, apr: 101, may: 47, jun: 32, jul: 41, aug: 89, sep: 102, oct: 122, nov: 12, dec: 8, total: 808, indent: 1, parentToggle: 'cogs' },
    { category: 'Other Income', jan: -49, feb: -46, mar: -95, apr: 0, may: 0, jun: 0, jul: 0, aug: 84, sep: 0, oct: 0, nov: 0, dec: 0, total: -106, indent: 1, parentToggle: 'cogs' },
    { category: '매출총이익', jan: 954, feb: 856, mar: 1273, apr: 1096, may: 1152, jun: 1130, jul: 980, aug: 900, sep: 1001, oct: 1124, nov: 1707, dec: 1734, total: 13906, isHeader: true, highlight: 'blue' },
    { category: '4. 직접비', jan: 479, feb: 441, mar: 585, apr: 590, may: 592, jun: 567, jul: 568, aug: 534, sep: 727, oct: 869, nov: 834, dec: 926, total: 7714, isHeader: true, toggleKey: 'directCost' },
    { category: 'SEM광고비', jan: 194, feb: 186, mar: 259, apr: 253, may: 273, jun: 260, jul: 213, aug: 224, sep: 375, oct: 459, nov: 390, dec: 437, total: 3523, indent: 1, parentToggle: 'directCost' },
    { category: '운반비', jan: 72, feb: 56, mar: 67, apr: 77, may: 77, jun: 82, jul: 91, aug: 68, sep: 95, oct: 120, nov: 104, dec: 115, total: 1025, indent: 1, parentToggle: 'directCost' },
    { category: '보관료', jan: 69, feb: 70, mar: 99, apr: 99, may: 98, jun: 89, jul: 111, aug: 112, sep: 103, oct: 122, nov: 129, dec: 142, total: 1243, indent: 1, parentToggle: 'directCost' },
    { category: '지급수수료', jan: 145, feb: 129, mar: 161, apr: 160, may: 145, jun: 137, jul: 153, aug: 129, sep: 153, oct: 168, nov: 211, dec: 232, total: 1924, indent: 1, parentToggle: 'directCost' },
    { category: '직접이익', jan: 474, feb: 415, mar: 688, apr: 506, may: 560, jun: 563, jul: 412, aug: 365, sep: 274, oct: 255, nov: 873, dec: 807, total: 6192, isHeader: true, highlight: 'green' },
    { category: '5. 영업비', jan: 632, feb: 524, mar: 693, apr: 566, may: 547, jun: 633, jul: 630, aug: 602, sep: 534, oct: 643, nov: 597, dec: 623, total: 7224, isHeader: true, toggleKey: 'operatingExpense' },
    { category: '급여', jan: 381, feb: 321, mar: 365, apr: 362, may: 214, jun: 374, jul: 412, aug: 339, sep: 342, oct: 361, nov: 374, dec: 373, total: 4219, indent: 1, parentToggle: 'operatingExpense' },
    { category: '광고선전비', jan: 118, feb: 70, mar: 122, apr: 54, may: 60, jun: 87, jul: 78, aug: 88, sep: 77, oct: 62, nov: 78, dec: 86, total: 980, indent: 1, parentToggle: 'operatingExpense' },
    { category: '출장비/식대', jan: 5, feb: 5, mar: 24, apr: 5, may: 12, jun: 1, jul: 1, aug: 1, sep: 1, oct: 2, nov: 12, dec: 14, total: 82, indent: 1, parentToggle: 'operatingExpense' },
    { category: '사무실임차료', jan: 25, feb: 25, mar: 25, apr: 25, may: 25, jun: 25, jul: 25, aug: 25, sep: 25, oct: 25, nov: 25, dec: 25, total: 296, indent: 1, parentToggle: 'operatingExpense' },
    { category: '샘플', jan: 38, feb: 5, mar: 3, apr: 19, may: 2, jun: 5, jul: 5, aug: 2, sep: 10, oct: 57, nov: 17, dec: 19, total: 183, indent: 1, parentToggle: 'operatingExpense' },
    { category: '지급수수료', jan: 53, feb: 82, mar: 57, apr: 90, may: 218, jun: 112, jul: 90, aug: 118, sep: 105, oct: 121, nov: 54, dec: 65, total: 1163, indent: 1, parentToggle: 'operatingExpense' },
    { category: '기타비용', jan: 8, feb: 12, mar: 97, apr: 7, may: 11, jun: 25, jul: 15, aug: 26, sep: -30, oct: 12, nov: 33, dec: 37, total: 253, indent: 1, parentToggle: 'operatingExpense' },
    { category: '감가상각비', jan: 4, feb: 4, mar: 0, apr: 5, may: 4, jun: 4, jul: 4, aug: 4, sep: 4, oct: 4, nov: 4, dec: 5, total: 47, indent: 1, parentToggle: 'operatingExpense' },
    { category: '영업이익', jan: -158, feb: -109, mar: -5, apr: -60, may: 13, jun: -70, jul: -219, aug: -237, sep: -259, oct: -389, nov: 275, dec: 184, total: -1031, isHeader: true, highlight: 'red' },
    { category: '24년 대비 영업이익 증감', jan: -253, feb: -184, mar: -405, apr: -293, may: 22, jun: -55, jul: 126, aug: -167, sep: -240, oct: -278, nov: 329, dec: 283, total: -1114, indent: 1, isSubInfo: true },
    { category: '5.영업외 수익비용', jan: -243, feb: -304, mar: -993, apr: -363, may: -347, jun: -744, jul: -1443, aug: -147, sep: 305, oct: -374, nov: -429, dec: -429, total: -5508, isHeader: true, toggleKey: 'nonOperating' },
    { category: 'JVA중재 법률비용', jan: -185, feb: -260, mar: -729, apr: -446, may: -281, jun: -704, jul: -1298, aug: -150, sep: 359, oct: -237, nov: -300, dec: -300, total: -4532, indent: 1, parentToggle: 'nonOperating' },
    { category: '이자비용', jan: -49, feb: -45, mar: -52, apr: -57, may: -58, jun: -56, jul: -63, aug: -73, sep: -71, oct: -84, nov: -77, dec: -77, total: -763, indent: 1, parentToggle: 'nonOperating' },
    { category: '법인세비용', jan: 0, feb: 0, mar: -248, apr: 0, may: 0, jun: 0, jul: 0, aug: 0, sep: 0, oct: 0, nov: 0, dec: 0, total: -248, indent: 1, parentToggle: 'nonOperating' },
    { category: '기타비용', jan: -8, feb: 1, mar: 36, apr: 140, may: -7, jun: 17, jul: -82, aug: 76, sep: 17, oct: -52, nov: -52, dec: -52, total: 34, indent: 1, parentToggle: 'nonOperating' },
    { category: '당기순이익', jan: -400, feb: -413, mar: -998, apr: -422, may: -334, jun: -813, jul: -1662, aug: -383, sep: 46, oct: -762, nov: -153, dec: -245, total: -6539, isHeader: true, highlight: 'purple' },
  ];

  const toggleIncomeStatement = (key) => {
    setIncomeStatementToggles(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const toggleBalanceSheet = (key) => {
    setBalanceSheetToggles(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const toggleCashFlow = (key) => {
    setCashFlowToggles(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // 현금흐름표 데이터
  const cashFlowData = [
    { category: '기초현금', jan: 3565, feb: 1342, mar: 680, apr: 1947, may: 1280, jun: 1479, jul: 495, aug: 792, sep: 167, oct: 346, nov: 2842, dec: 2389, total: 3565, isHeader: true, highlight: 'blue' },
    { category: '(1) 영업활동', jan: -2223, feb: -662, mar: -1233, apr: -667, may: 200, jun: -984, jul: -1703, aug: -2625, sep: 179, oct: -504, nov: -453, dec: 272, total: -10404, isHeader: true, toggleKey: 'operating' },
    { category: '당기순이익 (법률비용 제외)', jan: -215, feb: -153, mar: -269, apr: 24, may: -52, jun: -109, jul: -364, aug: -233, sep: -314, oct: -525, nov: 147, dec: 55, total: -2008, indent: 1, parentToggle: 'operating' },
    { category: '매출채권 증감', jan: -167, feb: -88, mar: 565, apr: -136, may: -12, jun: 187, jul: 17, aug: -221, sep: 191, oct: 74, nov: 0, dec: 0, total: 411, indent: 1, parentToggle: 'operating' },
    { category: '매입채무 증감', jan: -605, feb: 235, mar: -1621, apr: -22, may: 582, jun: 126, jul: 1001, aug: -946, sep: 108, oct: -733, nov: -652, dec: 272, total: -2256, indent: 1, parentToggle: 'operating' },
    { category: '재고자산 증감', jan: -1144, feb: -2165, mar: -76, apr: -143, may: 482, jun: 352, jul: -976, aug: -1726, sep: -498, oct: 942, nov: 925, dec: 966, total: -3060, indent: 1, parentToggle: 'operating' },
    { category: '리스자산부채', jan: 434, feb: -42, mar: 7, apr: 58, may: -48, jun: -48, jul: 33, aug: -49, sep: -50, oct: 56, nov: -68, dec: -48, total: 235, indent: 1, parentToggle: 'operating' },
    { category: '모빈 법률 비용', jan: -185, feb: -260, mar: -729, apr: -446, may: -281, jun: -704, jul: -1298, aug: -150, sep: 359, oct: -237, nov: -300, dec: -300, total: -4532, indent: 1, parentToggle: 'operating' },
    { category: '기타', jan: -340, feb: 1811, mar: 889, apr: -4, may: -471, jun: -788, jul: -116, aug: 700, sep: 382, oct: -81, nov: -504, dec: -673, total: 805, indent: 1, parentToggle: 'operating' },
    { category: '(2) 재무활동', jan: 0, feb: 0, mar: 2500, apr: 0, may: 0, jun: 0, jul: 2000, aug: 2000, sep: 0, oct: 3000, nov: 0, dec: 0, total: 9500, isHeader: true, toggleKey: 'financing' },
    { category: '본사 차입금', jan: 0, feb: 0, mar: 2500, apr: 0, may: 0, jun: 0, jul: 2000, aug: 2000, sep: 0, oct: 3000, nov: 0, dec: 0, total: 9500, indent: 1, parentToggle: 'financing' },
    { category: '기말현금', jan: 1342, feb: 680, mar: 1947, apr: 1280, may: 1479, jun: 495, jul: 792, aug: 167, sep: 346, oct: 2842, nov: 2389, dec: 2661, total: 2661, isHeader: true, highlight: 'green' },
  ];

  // 재무상태표 데이터
  const balanceSheetData = [
    { category: '1. 자산총계', jan: 65013, feb: 64901, mar: 64866, apr: 64570, may: 64502, jun: 63476, jul: 65518, aug: 65964, sep: 65746, oct: 67170, nov: 66270, dec: 66223, isHeader: true },
    { category: '(1) 유동자산', jan: 12396, feb: 12310, mar: 12299, apr: 12033, may: 11992, jun: 10992, jul: 13060, aug: 13535, sep: 13345, oct: 14797, nov: 13928, dec: 13912, isHeader: true, toggleKey: 'currentAssets' },
    { category: '현금', jan: 1342, feb: 680, mar: 1947, apr: 1280, may: 1479, jun: 495, jul: 792, aug: 167, sep: 346, oct: 2842, nov: 2389, dec: 2661, indent: 1, parentToggle: 'currentAssets' },
    { category: '매출채권', jan: 1332, feb: 1420, mar: 855, apr: 990, may: 1003, jun: 815, jul: 798, aug: 1019, sep: 828, oct: 754, nov: 754, dec: 754, indent: 1, parentToggle: 'currentAssets' },
    { category: '재고자산', jan: 4467, feb: 6632, mar: 6708, apr: 6850, may: 6368, jun: 6016, jul: 6992, aug: 8718, sep: 9216, oct: 8274, nov: 7349, dec: 6383, indent: 1, parentToggle: 'currentAssets' },
    { category: '기타채권', jan: 1438, feb: 1441, mar: 1114, apr: 1134, may: 1133, jun: 1202, jul: 1142, aug: 1168, sep: 1215, oct: 1157, nov: 1157, dec: 1157, indent: 1, parentToggle: 'currentAssets' },
    { category: '선급비용', jan: 1317, feb: 1423, mar: 1477, apr: 1535, may: 1612, jun: 1561, jul: 1651, aug: 1673, sep: 1643, oct: 1607, nov: 1607, dec: 1607, indent: 1, parentToggle: 'currentAssets' },
    { category: '기타 유동자산', jan: 2500, feb: 714, mar: 199, apr: 244, may: 397, jun: 903, jul: 1684, aug: 789, sep: 97, oct: 163, nov: 671, dec: 1350, indent: 1, parentToggle: 'currentAssets' },
    { category: '(2) 비유동자산', jan: 52616, feb: 52591, mar: 52566, apr: 52537, may: 52510, jun: 52483, jul: 52458, aug: 52429, sep: 52401, oct: 52373, nov: 52342, dec: 52310, isHeader: true, toggleKey: 'nonCurrentAssets' },
    { category: '유형자산', jan: 46, feb: 47, mar: 49, apr: 45, may: 45, jun: 45, jul: 46, aug: 44, sep: 42, oct: 41, nov: 36, dec: 31, indent: 1, parentToggle: 'nonCurrentAssets' },
    { category: '리스자산', jan: -712, feb: -738, mar: 712, apr: 686, may: 659, jun: 633, jul: 607, aug: 580, sep: 554, oct: 527, nov: 501, dec: 474, indent: 1, parentToggle: 'nonCurrentAssets' },
    { category: '보증금', jan: 95, feb: 95, mar: 95, apr: 95, may: 95, jun: 95, jul: 95, aug: 95, sep: 95, oct: 95, nov: 95, dec: 95, indent: 1, parentToggle: 'nonCurrentAssets' },
    { category: '무형자산', jan: 49452, feb: 49452, mar: 47975, apr: 47975, may: 47975, jun: 47975, jul: 47975, aug: 47975, sep: 47975, oct: 47975, nov: 47975, dec: 47975, indent: 1, parentToggle: 'nonCurrentAssets' },
    { category: '기타 비유동자산', jan: 3735, feb: 3735, mar: 3735, apr: 3735, may: 3735, jun: 3735, jul: 3735, aug: 3735, sep: 3735, oct: 3735, nov: 3735, dec: 3735, indent: 1, parentToggle: 'nonCurrentAssets' },
    { category: '2. 부채 및 자본 총계', jan: 65013, feb: 64901, mar: 64866, apr: 64570, may: 64502, jun: 63476, jul: 65518, aug: 65964, sep: 65746, oct: 67170, nov: 66270, dec: 66223, isHeader: true, highlight: 'blue' },
    { category: '(1) 유동부채', jan: 4612, feb: 4948, mar: 3314, apr: 3438, may: 3730, jun: 3545, jul: 5189, aug: 4031, sep: 3782, oct: 2864, nov: 2214, dec: 2490, isHeader: true, toggleKey: 'currentLiabilities' },
    { category: '매입채무', jan: 3624, feb: 3822, mar: 2157, apr: 2086, may: 2617, jun: 2694, jul: 3639, aug: 2627, sep: 2670, oct: 1859, nov: 1207, dec: 1479, indent: 1, parentToggle: 'currentLiabilities' },
    { category: '유동리스부채', jan: 286, feb: 290, mar: 217, apr: 296, may: 298, jun: 301, jul: 304, aug: 307, sep: 309, oct: 312, nov: 315, dec: 318, indent: 1, parentToggle: 'currentLiabilities' },
    { category: '기타유동부채', jan: 702, feb: 837, mar: 940, apr: 1056, may: 814, jun: 550, jul: 1246, aug: 1098, sep: 803, oct: 692, nov: 692, dec: 692, indent: 1, parentToggle: 'currentLiabilities' },
    { category: '(2) 비유동부채', jan: 12582, feb: 12547, mar: 15144, apr: 15147, may: 15120, jun: 15092, jul: 17152, aug: 19139, sep: 19124, oct: 22229, nov: 22131, dec: 22054, isHeader: true, toggleKey: 'nonCurrentLiabilities' },
    { category: '본사 차입금(이자)', jan: 512, feb: 549, mar: 594, apr: 643, may: 694, jun: 743, jul: 799, aug: 865, sep: -2071, oct: -1993, nov: -1993, dec: -1993, indent: 1, parentToggle: 'nonCurrentLiabilities' },
    { category: '본사 차입금(원금)', jan: 10500, feb: 10500, mar: 13000, apr: 13000, may: 13000, jun: 13000, jul: 15000, aug: 17000, sep: 20000, oct: 23000, nov: 23000, dec: 23000, indent: 1, parentToggle: 'nonCurrentLiabilities' },
    { category: '선수수익', jan: 873, feb: 827, mar: 840, apr: 896, may: 844, jun: 793, jul: 823, aug: 771, sep: 719, oct: 773, nov: 701, dec: 649, indent: 1, parentToggle: 'nonCurrentLiabilities' },
    { category: '비유동리스부채', jan: 696, feb: 670, mar: 710, apr: 608, may: 583, jun: 556, jul: 530, aug: 503, sep: 477, oct: 450, nov: 424, dec: 398, indent: 1, parentToggle: 'nonCurrentLiabilities' },
    { category: '(3) 자본', jan: 47819, feb: 47406, mar: 46408, apr: 45985, may: 45652, jun: 44838, jul: 43177, aug: 42794, sep: 42839, oct: 42077, nov: 41924, dec: 41679, isHeader: true, toggleKey: 'equity' },
    { category: '자본금', jan: 60672, feb: 60672, mar: 60672, apr: 60672, may: 60672, jun: 60672, jul: 60672, aug: 60672, sep: 60672, oct: 60672, nov: 60672, dec: 60672, indent: 1, parentToggle: 'equity' },
    { category: '누적이익잉여금', jan: -12853, feb: -13267, mar: -14264, apr: -14687, may: -15020, jun: -15834, jul: -17495, aug: -17878, sep: -17833, oct: -18595, nov: -18748, dec: -18993, indent: 1, parentToggle: 'equity' },
  ];

  const months = ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월'];

  // 영업비 분석 데이터 (K USD 단위)
  const operatingExpenseData = [
    // YTD 데이터
    { category: '인건비', subCategory: '정규직인건비', ytd24: 2389, per24: 14.4, ytd25: 2451, per25: 15.1, diff: 61, rate: 2.6, monthly24: 273, monthly25: 240, monthlyDiff: -33, monthlyRate: -12.0 },
    { category: '인건비', subCategory: '계약직인건비', ytd24: 322, per24: 1.9, ytd25: 483, per25: 3.0, diff: 160, rate: 49.8, monthly24: 52, monthly25: 58, monthlyDiff: 6, monthlyRate: 11.0 },
    { category: '인건비', subCategory: '해고급여', ytd24: 0, per24: 0.0, ytd25: 31, per25: 0.2, diff: 31, rate: null, monthly24: 0, monthly25: 0, monthlyDiff: 0, monthlyRate: null },
    { category: '인건비', subCategory: '급여관련충당금', ytd24: 129, per24: 0.8, ytd25: -180, per25: -1.1, diff: -310, rate: -239.3, monthly24: 39, monthly25: 0, monthlyDiff: -39, monthlyRate: -100.0 },
    { category: '인건비', subCategory: 'PTO(퇴직자 휴가급여)', ytd24: 0, per24: 0.0, ytd25: 28, per25: 0.2, diff: 28, rate: null, monthly24: 0, monthly25: 0, monthlyDiff: 0, monthlyRate: null },
    { category: '인건비', subCategory: '기타복후비', ytd24: 6, per24: 0.0, ytd25: 3, per25: 0.0, diff: -3, rate: -55.7, monthly24: 1, monthly25: 1, monthlyDiff: 0, monthlyRate: -29.0 },
    { category: '인건비', subCategory: '직원복후비', ytd24: 255, per24: 1.5, ytd25: 363, per25: 2.2, diff: 109, rate: 42.8, monthly24: 29, monthly25: 40, monthlyDiff: 11, monthlyRate: 37.0 },
    { category: '인건비', subCategory: '직원보험', ytd24: 270, per24: 1.6, ytd25: 293, per25: 1.8, diff: 23, rate: 8.5, monthly24: 24, monthly25: 23, monthlyDiff: -1, monthlyRate: -5.0 },
    { category: '인건비', subCategory: '커미션', ytd24: 43, per24: 0.3, ytd25: 0, per25: 0.0, diff: -43, rate: -100.0, monthly24: 5, monthly25: 0, monthlyDiff: -5, monthlyRate: -100.0 },
    { category: '광고선전비', subCategory: 'Photography', ytd24: 365, per24: 2.2, ytd25: 506, per25: 3.1, diff: 141, rate: 38.6, monthly24: 48, monthly25: 45, monthlyDiff: -3, monthlyRate: -5.0 },
    { category: '광고선전비', subCategory: 'Advertising', ytd24: 17, per24: 0.1, ytd25: 24, per25: 0.1, diff: 7, rate: 40.8, monthly24: 16, monthly25: 3, monthlyDiff: -13, monthlyRate: -79.0 },
    { category: '광고선전비', subCategory: 'SEM 브랜드 마케팅', ytd24: 0, per24: 0.0, ytd25: 144, per25: 0.9, diff: 144, rate: null, monthly24: 0, monthly25: 0, monthlyDiff: 0, monthlyRate: null },
    { category: '광고선전비', subCategory: 'Events', ytd24: 13, per24: 0.1, ytd25: 34, per25: 0.2, diff: 20, rate: 149.2, monthly24: 0, monthly25: 0, monthlyDiff: 0, monthlyRate: null },
    { category: '광고선전비', subCategory: 'Model', ytd24: 47, per24: 0.3, ytd25: 42, per25: 0.3, diff: -5, rate: -11.6, monthly24: 1, monthly25: 5, monthlyDiff: 4, monthlyRate: 540.0 },
    { category: '광고선전비', subCategory: 'Seeding', ytd24: 49, per24: 0.3, ytd25: 67, per25: 0.4, diff: 18, rate: 37.4, monthly24: 6, monthly25: 8, monthlyDiff: 2, monthlyRate: 37.0 },
    { category: '지급수수료', subCategory: '리크루팅서비스', ytd24: 121, per24: 0.7, ytd25: 232, per25: 1.4, diff: 110, rate: 91.0, monthly24: 0, monthly25: 0, monthlyDiff: 0, monthlyRate: null },
    { category: '지급수수료', subCategory: '페이롤서비스', ytd24: 68, per24: 0.4, ytd25: 62, per25: 0.4, diff: -6, rate: -8.7, monthly24: 5, monthly25: 8, monthlyDiff: 3, monthlyRate: 53.0 },
    { category: '지급수수료', subCategory: '회계법률서비스', ytd24: 333, per24: 2.0, ytd25: 240, per25: 1.5, diff: -93, rate: -28.0, monthly24: 35, monthly25: 50, monthlyDiff: 14, monthlyRate: 40.0 },
    { category: '지급수수료', subCategory: '전문용역비', ytd24: 94, per24: 0.6, ytd25: 239, per25: 1.5, diff: 144, rate: 152.7, monthly24: 14, monthly25: 17, monthlyDiff: 3, monthlyRate: 23.0 },
    { category: '지급수수료', subCategory: '보험료', ytd24: 36, per24: 0.2, ytd25: 59, per25: 0.4, diff: 22, rate: 61.9, monthly24: 8, monthly25: 22, monthlyDiff: 14, monthlyRate: 172.0 },
    { category: '지급수수료', subCategory: '소프트웨어 사용비', ytd24: 159, per24: 1.0, ytd25: 179, per25: 1.1, diff: 20, rate: 12.9, monthly24: 42, monthly25: 23, monthlyDiff: -19, monthlyRate: -46.0 },
    { category: '지급수수료', subCategory: '결제수수료', ytd24: 7, per24: 0.0, ytd25: 19, per25: 0.1, diff: 12, rate: 180.9, monthly24: 0, monthly25: 1, monthlyDiff: 1, monthlyRate: 18975.0 },
    { category: '지급수수료', subCategory: '멤버쉽', ytd24: 26, per24: 0.2, ytd25: 3, per25: 0.0, diff: -23, rate: -88.1, monthly24: 3, monthly25: 0, monthlyDiff: -3, monthlyRate: -94.0 },
    { category: '식대/출장비', subCategory: '식대/출장비', ytd24: 99, per24: 0.6, ytd25: 56, per25: 0.3, diff: -42, rate: -43.0, monthly24: 4, monthly25: 2, monthlyDiff: -1, monthlyRate: -42.0 },
    { category: '사무실임차료', subCategory: '사무실임차료', ytd24: 246, per24: 1.5, ytd25: 247, per25: 1.5, diff: 0, rate: 0.2, monthly24: 25, monthly25: 25, monthlyDiff: 0, monthlyRate: 0.0 },
    { category: '샘플/개발비', subCategory: '원단 & 소재샘플', ytd24: 1, per24: 0.0, ytd25: 3, per25: 0.0, diff: 2, rate: 193.0, monthly24: 0, monthly25: 0, monthlyDiff: 0, monthlyRate: null },
    { category: '샘플/개발비', subCategory: '개발 모델 피팅', ytd24: 24, per24: 0.1, ytd25: 18, per25: 0.1, diff: -6, rate: -25.7, monthly24: 1, monthly25: 2, monthlyDiff: 1, monthlyRate: 102.0 },
    { category: '샘플/개발비', subCategory: '상품 개발비', ytd24: 48, per24: 0.3, ytd25: 88, per25: 0.5, diff: 40, rate: 83.3, monthly24: 2, monthly25: 42, monthlyDiff: 40, monthlyRate: 1955.0 },
    { category: '샘플/개발비', subCategory: '샘플비', ytd24: 72, per24: 0.4, ytd25: 38, per25: 0.2, diff: -34, rate: -46.6, monthly24: 15, monthly25: 13, monthlyDiff: -2, monthlyRate: -11.0 },
    { category: '감가상각비', subCategory: '감가상각비', ytd24: 39, per24: 0.2, ytd25: 38, per25: 0.2, diff: -1, rate: -3.4, monthly24: 4, monthly25: 4, monthlyDiff: 0, monthlyRate: -4.0 },
    { category: '기타비용', subCategory: '기타 버퍼 비용', ytd24: 55, per24: 0.3, ytd25: 34, per25: 0.2, diff: -22, rate: -39.2, monthly24: 2, monthly25: 1, monthlyDiff: -1, monthlyRate: -60.0 },
    { category: '기타비용', subCategory: '수도광열비', ytd24: 9, per24: 0.1, ytd25: 8, per25: 0.0, diff: -2, rate: -17.1, monthly24: 1, monthly25: 1, monthlyDiff: 0, monthlyRate: 13.0 },
    { category: '기타비용', subCategory: '매출채널 외 운반비', ytd24: 75, per24: 0.5, ytd25: 74, per25: 0.5, diff: -1, rate: -1.3, monthly24: 8, monthly25: 10, monthlyDiff: 2, monthlyRate: 22.0 },
    { category: '기타비용', subCategory: '전화', ytd24: 0, per24: 0.0, ytd25: 0, per25: 0.0, diff: 0, rate: -100.0, monthly24: 0, monthly25: 0, monthlyDiff: 0, monthlyRate: null },
    { category: '기타비용', subCategory: '대손상각비', ytd24: -79, per24: -0.5, ytd25: 4, per25: 0.0, diff: 83, rate: -105.2, monthly24: 0, monthly25: 0, monthlyDiff: 0, monthlyRate: null },
    { category: '기타비용', subCategory: '재고평가감', ytd24: -14, per24: -0.1, ytd25: 57, per25: 0.3, diff: 70, rate: -517.2, monthly24: 0, monthly25: 0, monthlyDiff: 0, monthlyRate: null },
    { category: '기타비용', subCategory: '세금과공과', ytd24: 21, per24: 0.1, ytd25: 8, per25: 0.0, diff: -13, rate: -61.9, monthly24: 3, monthly25: 0, monthlyDiff: -3, monthlyRate: -100.0 }
  ];

  // 전체 상세보기 토글
  const toggleAllDetails = () => {
    const newState = !showSalesDetail;
    setShowSalesDetail(newState);
    setShowItemDetail(newState);
    setShowProfitDetail(newState);
    setShowItemProfitDetail(newState);
    setShowExpenseDetail(newState);
    setShowDiscountDetail(newState);
    setShowItemDiscountDetail(newState);
    setShowSeasonSalesDetail(newState);
    setShowMuDetail(newState);
    setShowEndInventoryDetail(newState);
  };

  const toggleActionItem = (index) => {
    setExpandedItems(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="bg-gradient-to-r from-slate-800 to-slate-600 text-white rounded-lg p-6 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-1">STO 25년 10월 경영실적</h1>
            <p className="text-slate-200">(보고일 : 2025년 11월 17일)</p>
          </div>
        </div>
      </div>

      {/* 탭 메뉴 */}
      <div className="mb-6">
        <div className="bg-white rounded-lg shadow-md p-2 flex gap-2">
          <button
            onClick={() => setActiveTab('analyst-report')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'analyst-report'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            📋 Executive Summary
          </button>
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'dashboard'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            📊 대시보드
          </button>
          <button
            onClick={() => setActiveTab('income-statement')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'income-statement'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            📈 손익계산서
          </button>
          <button
            onClick={() => setActiveTab('balance-sheet')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'balance-sheet'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            💼 재무상태표
          </button>
          <button
            onClick={() => setActiveTab('cash-flow')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'cash-flow'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            💰 현금흐름표
          </button>
          <button
            onClick={() => setActiveTab('operating-expense')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'operating-expense'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            📊 영업비 분석
          </button>
        </div>
      </div>

      {/* 애널리스트 리포트 탭 */}
      {activeTab === 'analyst-report' && (
        <div className="bg-white rounded-sm shadow-2xl border-t-4 border-slate-900">
          {/* 헤더 */}
          <div className="bg-slate-900 px-8 py-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Executive Summary Report</div>
                <h3 className="text-3xl font-light text-white tracking-tight">
                  STO 2025년 10월 경영실적 분석
                </h3>
              </div>
              <div className="text-right">
                <div className="text-xs text-slate-400 mb-1">보고일</div>
                <div className="text-sm font-semibold text-white">2025년 11월 17일</div>
              </div>
            </div>
          </div>

          {/* 메인 컨텐츠 */}
          <div className="p-8">
            {/* Executive Summary */}
            <div className="mb-10">
              <div className="border-l-4 border-slate-900 pl-4 mb-6">
                <h4 className="text-xl font-bold text-slate-900 uppercase tracking-wider">Executive Summary</h4>
                <p className="text-sm text-slate-500 mt-1">경영진 요약</p>
              </div>
              
              <div className="prose prose-slate max-w-none">
                <p className="text-base leading-relaxed text-slate-700 mb-4">
                  STO는 2025년 10월 <span className="font-bold text-slate-900">$1,936K의 실판매출</span>을 기록하며 전년 동기 대비 <span className="font-bold text-green-600">15.2% 성장</span>을 달성했습니다. 
                  이는 US EC 채널의 안정적인 성장세와 25FW 신규 시즌의 본격적인 판매 개시에 기인합니다. 그러나 수익성 측면에서는 심각한 도전에 직면해 있습니다. 
                  10월 영업이익은 <span className="font-bold text-red-600">-$389K의 적자</span>를 기록했으며, 영업이익률은 <span className="font-bold text-red-600">-20.1%</span>로 전년 동기 -6.6% 대비 13.5%p 악화되었습니다.
                </p>
                
                <p className="text-base leading-relaxed text-slate-700 mb-4">
                  누적 실적을 살펴보면, 1-10월 누적 실판매출은 <span className="font-bold text-slate-900">$16,282K</span>로 전년 동기 $16,641K 대비 <span className="font-bold text-red-600">2.2% 감소</span>했습니다. 
                  더욱 우려스러운 점은 누적 영업손실이 <span className="font-bold text-red-600">-$1,491K</span>에 달하며, 전년 동기 $235K 흑자 대비 <span className="font-bold text-red-600">$1,726K 악화</span>되었다는 것입니다. 
                  이러한 수익성 악화의 주요 원인은 <span className="font-bold text-slate-900">US EC 할인율 상승(전년 대비 +5.9%p)</span>, <span className="font-bold text-slate-900">영업비 증가(YOY +12.1%)</span>, 
                                      그리고 <span className="font-bold text-slate-900">직접비 부담 확대(YOY +2.2%p)</span>가 복합적으로 작용한 결과입니다.
                </p>
              </div>
            </div>

            {/* 1. 매출 분석 */}
            <div className="mb-10">
              <div className="border-l-4 border-blue-700 pl-4 mb-6">
                <h4 className="text-xl font-bold text-slate-900 uppercase tracking-wider">1. 매출 분석</h4>
                <p className="text-sm text-slate-500 mt-1">Revenue Analysis</p>
              </div>
              
              <div className="prose prose-slate max-w-none">
                <h5 className="text-lg font-bold text-slate-900 mb-3">1.1. 채널별 매출 현황</h5>
                <p className="text-base leading-relaxed text-slate-700 mb-4">
                  10월 실판매출 $1,936K는 전년 동기 $1,680K 대비 15.2% 성장한 수치입니다. 채널별로 살펴보면, <span className="font-bold text-slate-900">US EC가 $1,615K</span>로 
                  전체 매출의 83.4%를 차지하며 핵심 매출 채널로 자리매김했습니다. US EC는 전년 동기 대비 29% 성장하며 안정적인 성장세를 유지하고 있습니다. 
                  반면, <span className="font-bold text-slate-900">US 홀세일은 $202K</span>로 전년 동기 대비 15% 성장했으나, 전체 매출에서 차지하는 비중은 10.4%에 불과합니다. 
                  <span className="font-bold text-red-600">EU EC는 $48K</span>로 전년 동기 대비 68% 감소하며 우려스러운 하락세를 보이고 있습니다. 
                  라이선스 수익은 $62K로 전년 동기 대비 62%를 기록했으며, 기타 수익 $8K가 추가되었습니다.
                </p>

                <h5 className="text-lg font-bold text-slate-900 mb-3 mt-6">1.2. 시즌별 매출 구조</h5>
                <p className="text-base leading-relaxed text-slate-700 mb-4">
                  10월 매출을 시즌별로 분석하면, <span className="font-bold text-slate-900">25FW가 $617K</span>로 전체 매출의 31.9%를 차지하며 본격적인 시즌 판매에 진입했습니다. 
                  그러나 전년 동기 25FW 매출과 비교하면 67% 수준에 불과해, 신규 시즌의 판매 모멘텀이 예상보다 약한 것으로 평가됩니다. 
                  <span className="font-bold text-slate-900">25SS는 $842K</span>로 전체 매출의 43.5%를 차지하며 여전히 주력 매출 시즌으로 기능하고 있습니다. 
                  25SS는 전년 동기 대비 206% 성장하며 강력한 판매 성과를 보였습니다.
                </p>
                
                <p className="text-base leading-relaxed text-slate-700 mb-4">
                  과거 시즌의 경우, <span className="font-bold text-slate-900">24FW가 $180K</span>(전년 대비 383%), <span className="font-bold text-slate-900">24SS가 $41K</span>(전년 대비 336%)로 
                  높은 YOY 성장률을 보이고 있으나, 이는 전년 동기 기저가 매우 낮았기 때문이며 절대 금액 측면에서는 미미한 수준입니다. 
                  과시즌 재고는 $132K 매출을 기록하며 전년 동기 대비 211% 성장했으나, 여전히 상당한 과시즌 재고가 남아있어 지속적인 소진 노력이 필요합니다.
                </p>

                <h5 className="text-lg font-bold text-slate-900 mb-3 mt-6">1.3. 누적 매출 실적 및 실판매율</h5>
                <p className="text-base leading-relaxed text-slate-700 mb-4">
                  1-10월 누적 실판매출은 $16,282K로 전년 동기 $16,641K 대비 2.2% 감소했습니다. TAG 매출은 $29,473K로 전년 동기 $27,603K 대비 6.8% 증가했으나, 
                  <span className="font-bold text-red-600">출고율이 55.2%</span>로 전년 동기 60.3% 대비 5.1%p 하락하며 매출 실현에 어려움을 겪고 있습니다. 
                  이는 높은 할인율과 재고 소진 압박이 복합적으로 작용한 결과로 분석됩니다.
                </p>
              </div>
            </div>

            {/* 2. 수익성 분석 */}
            <div className="mb-10">
              <div className="border-l-4 border-red-700 pl-4 mb-6">
                <h4 className="text-xl font-bold text-slate-900 uppercase tracking-wider">2. 수익성 분석</h4>
                <p className="text-sm text-slate-500 mt-1">Profitability Analysis</p>
              </div>
              
              <div className="prose prose-slate max-w-none">
                <h5 className="text-lg font-bold text-slate-900 mb-3">2.1. 매출총이익 분석</h5>
                <p className="text-base leading-relaxed text-slate-700 mb-4">
                  10월 매출총이익은 <span className="font-bold text-slate-900">$1,124K</span>로 전년 동기 $1,111K 대비 1.1% 증가에 그쳤습니다. 
                  매출총이익률은 <span className="font-bold text-orange-600">58.1%</span>로 전년 동기 66.1% 대비 8.0%p 하락했습니다. 
                  이러한 마진율 악화는 <span className="font-bold text-slate-900">25FW 생산원가 상승</span>(전년 21.4% → 당년 21.8%, +0.4%p)과 
                  <span className="font-bold text-slate-900">전체 생산원가 증가</span>(전년 19.0% → 당년 20.7%, +1.7%p)가 주요 원인입니다.
                  생산원가의 증가는 트럼프 정부 출범 이후 대 중국 관세 증가의 영향으로 전체적인 M/U이 하락했습니다.
                </p>

                <h5 className="text-lg font-bold text-slate-900 mb-3 mt-6">2.2. 직접이익 분석</h5>
                <p className="text-base leading-relaxed text-slate-700 mb-4">
                  10월 직접이익은 <span className="font-bold text-red-600">$255K</span>로 전년 동기 $553K 대비 46.0% 수준으로 급감했습니다. 
                  직접이익률은 <span className="font-bold text-red-600">13.2%</span>로 전년 동기 32.9% 대비 19.7%p 하락하며 심각한 수익성 악화를 보였습니다. 
                  이는 직접비가 <span className="font-bold text-red-600">$869K</span>로 전년 동기 $558K 대비 55.8% 급증한 것이 주요 원인입니다. 
                  직접비율은 44.9%로 전년 동기 33.2% 대비 11.7%p 상승했습니다.
                </p>
                
                <p className="text-base leading-relaxed text-slate-700 mb-4">
                  직접비 증가의 주요 원인을 세부적으로 살펴보면, <span className="font-bold text-slate-900">SEM 광고비가 $459K</span>로 전년 동기 $130K 대비 252% 급증했습니다. 
                  10월 SEM 광고비율은 28%로 전년 동기 19% 대비 9%p 상승했습니다. 이는 10월 매출 모멘텀을 활용하기 위해 광고비를 전년 대비 50% 증가시켜 집행한 전략적 결정의 결과입니다. 
                  운반비는 $120K로 전년 동기 $77K 대비 20% 증가했으며, 보관료는 $122K로 전년 동기 $99K 대비 23% 증가했습니다. 
                  지급수수료는 $168K로 전년 동기 $160K 대비 5% 증가에 그쳤습니다.
                </p>

                <h5 className="text-lg font-bold text-slate-900 mb-3 mt-6">2.3. 영업이익 분석</h5>
                <p className="text-base leading-relaxed text-slate-700 mb-4">
                  10월 영업이익은 <span className="font-bold text-red-600">-$389K</span>의 적자를 기록하며 전년 동기 -$111K 대비 적자 폭이 278K 확대되었습니다. 
                  영업이익률은 <span className="font-bold text-red-600">-20.1%</span>로 전년 동기 적자 대비 더욱 악화되었습니다. 
                  영업비는 <span className="font-bold text-slate-900">$643K</span>로 전년 동기 $664K 대비 3.2% 감소했으나, 매출 대비 영업비율은 33.2%로 전년 동기 39.5% 대비 6.3%p 개선되었습니다. 
                  영업비 감소의 주요 원인은 인건비가 $361K로 전년 동기 $422K 대비 14% 감소한 것입니다.
                </p>
                
                <p className="text-base leading-relaxed text-slate-700 mb-4">
                  누적 영업이익을 살펴보면, 1-10월 영업손실은 <span className="font-bold text-red-600">-$1,491K</span>로 전년 동기 $235K 흑자 대비 $1,726K 악화되었습니다. 
                  누적 영업이익률은 <span className="font-bold text-red-600">-9.2%</span>로 전년 동기 1.4% 대비 10.6%p 하락했습니다. 
                  누적 직접이익은 $4,502K로 전년 동기 $5,583K 대비 19.4% 감소했으며, 직접이익률은 27.6%로 전년 동기 33.5% 대비 5.9%p 하락했습니다. 
                  누적 영업비는 $5,993K로 전년 동기 $5,348K 대비 12.1% 증가했으며, 영업비율은 36.8%로 전년 동기 32.1% 대비 4.7%p 상승했습니다.
                </p>
              </div>
            </div>

            {/* 3. 할인율 및 가격 전략 분석 */}
            <div className="mb-10">
              <div className="border-l-4 border-orange-700 pl-4 mb-6">
                <h4 className="text-xl font-bold text-slate-900 uppercase tracking-wider">3. 할인율 및 가격 전략 분석</h4>
                <p className="text-sm text-slate-500 mt-1">Discount Rate & Pricing Strategy Analysis</p>
              </div>
              
              <div className="prose prose-slate max-w-none">
                <h5 className="text-lg font-bold text-slate-900 mb-3">3.1. 전체 할인율 현황</h5>
                <p className="text-base leading-relaxed text-slate-700 mb-4">
                  10월 전체 할인율은 <span className="font-bold text-red-600">52.3%</span>로 전년 동기 42.0% 대비 10.3%p 상승했습니다. 
                  이는 수익성 악화의 가장 직접적인 원인 중 하나로, 높은 할인율이 매출총이익률과 직접이익률을 동시에 압박하고 있습니다. 
                  채널별로 살펴보면, <span className="font-bold text-slate-900">US EC의 할인율이 50.5%</span>로 전년 동기 38.7% 대비 11.8%p 상승하며 가장 큰 폭의 증가를 보였습니다. 
                  US 홀세일은 64.2%로 전년 동기 62.6% 대비 1.6%p 소폭 상승했으며, <span className="font-bold text-slate-900">EU EC는 41.7%</span>로 전년 동기 26.9% 대비 14.8%p 급등했습니다.
                </p>

                <h5 className="text-lg font-bold text-slate-900 mb-3 mt-6">3.2. US EC 아이템별 할인율 분석</h5>
                <p className="text-base leading-relaxed text-slate-700 mb-4">
                  US EC의 아이템별 할인율을 세부적으로 분석하면, <span className="font-bold text-green-600">25FW는 11.0%</span>의 낮은 할인율을 유지하며 전년 동기 20.4% 대비 9.4%p 개선되었습니다. 
                  이는 신규 시즌 제품의 가격 프리미엄을 성공적으로 유지하고 있음을 의미합니다. 
                  그러나 <span className="font-bold text-red-600">25SS는 59.5%</span>의 높은 할인율을 보이며, 재고 소진 압박이 가격 전략에 반영되고 있습니다. 
                  
                  이러한 할인율 구조는 신규 시즌과 과거 시즌 간 명확한 차별화를 보여주고 있습니다. 25FW의 낮은 할인율은 긍정적이나, 
                  25SS와 과거 시즌의 높은 할인율은 재고 부담이 가격 전략을 제약하고 있음을 시사합니다. 
                  향후 25FW 할인율이 시즌 진행에 따라 어떻게 변화하는지, 그리고 25SS 재고 소진이 연말까지 목표대로 진행되는지가 
                  4분기 수익성의 핵심 관건이 될 것입니다.
                </p>
              </div>
            </div>

            {/* 4. 재고 관리 분석 */}
            <div className="mb-10">
              <div className="border-l-4 border-amber-700 pl-4 mb-6">
                <h4 className="text-xl font-bold text-slate-900 uppercase tracking-wider">4. 재고 관리 분석</h4>
                <p className="text-sm text-slate-500 mt-1">Inventory Management Analysis</p>
              </div>
              
              <div className="prose prose-slate max-w-none">
                <h5 className="text-lg font-bold text-slate-900 mb-3">4.1. 기말재고 현황</h5>
                <p className="text-base leading-relaxed text-slate-700 mb-4">
                  10월 말 기말재고는 <span className="font-bold text-red-600">$38,777K</span>로 전년 동기 $17,982K 대비 116% 급증했습니다. 
                  이는 전년 동기 대비 2배 이상 증가한 수치로, 재고 관리의 효율성이 크게 저하되었음을 보여줍니다. 
                  시즌별로 살펴보면, <span className="font-bold text-slate-900">25FW 재고가 $19,602K</span>로 전체 재고의 50.5%를 차지하며 가장 큰 비중을 보이고 있습니다. 
                  25FW는 전년 동기 대비 152% 수준으로, 신규 시즌 발주 물량이 상당 부분 재고로 적체되어 있습니다.
                </p>
                
                <p className="text-base leading-relaxed text-slate-700 mb-4">
                  더욱 우려스러운 것은 <span className="font-bold text-red-600">25SS 재고가 $13,172K</span>로 전년 동기 대비 479% 급증했다는 점입니다. 
                  25SS는 전체 재고의 34.0%를 차지하며, 시즌이 거의 종료되는 시점임에도 불구하고 상당한 재고가 남아있습니다. 
                  24FW 재고는 $1,754K로 전년 동기 대비 140% 수준이며, CORE 제품 재고는 $2,706K로 전년 동기 대비 396% 급증했습니다. 
                  과시즌 재고는 $830K로 전년 동기 대비 219% 수준입니다.
                </p>

                <h5 className="text-lg font-bold text-slate-900 mb-3 mt-6">4.2. 재고 회전율 및 소진 계획</h5>
                <p className="text-base leading-relaxed text-slate-700 mb-4">
                  연말 재고 시뮬레이션에 따르면, 11월 예상 재고는 $32,684K, 12월 예상 재고는 $25,914K로 점진적인 감소가 예상됩니다. 
                  그러나 12월 말에도 여전히 $25,914K의 상당한 재고가 남을 것으로 전망됩니다. 
                  특히 <span className="font-bold text-slate-900">25SS 재고는 12월 말 $5,177K로 예상</span>되며, 10월 말 $13,172K 대비 60% 소진이 목표입니다. 
                  이는 매우 공격적인 소진 계획으로, 높은 할인율과 적극적인 마케팅이 수반될 것으로 예상됩니다.
                </p>
                
                <p className="text-base leading-relaxed text-slate-700 mb-4">
                  재고 회전율 측면에서, 현재 재고 수준은 약 2개월 매출에 해당하는 과다 수준입니다. 
                  정상적인 재고 회전율을 고려하면 재고를 현재의 50% 수준으로 축소해야 하나, 
                  25FW 신규 시즌 재고와 25SS 미소진 재고가 중복되면서 재고 부담이 가중되고 있습니다. 
                  이러한 재고 과다는 운전자본 부담을 증가시키고, 할인 판매 압박을 통해 수익성을 저해하는 악순환을 초래하고 있습니다.
                </p>
              </div>
            </div>

            {/* 5. 영업비 효율성 분석 */}
            <div className="mb-10">
              <div className="border-l-4 border-purple-700 pl-4 mb-6">
                <h4 className="text-xl font-bold text-slate-900 uppercase tracking-wider">5. 영업비 효율성 분석</h4>
                <p className="text-sm text-slate-500 mt-1">Operating Expense Efficiency Analysis</p>
              </div>
              
              <div className="prose prose-slate max-w-none">
                <h5 className="text-lg font-bold text-slate-900 mb-3">5.1. 영업비 구조 분석</h5>
                <p className="text-base leading-relaxed text-slate-700 mb-4">
                  10월 영업비는 <span className="font-bold text-slate-900">$643K</span>로 전년 동기 $664K 대비 3.2% 감소했으나, 
                  누적 영업비는 $5,993K로 전년 동기 $5,348K 대비 12.1% 증가했습니다. 
                  영업비율은 당월 33.2%로 전년 동기 39.5% 대비 개선되었으나, 누적 기준으로는 36.8%로 전년 동기 32.1% 대비 4.7%p 악화되었습니다. 
                  이는 영업비 절대액의 증가와 매출 감소가 복합적으로 작용한 결과입니다.
                </p>
                
                <p className="text-base leading-relaxed text-slate-700 mb-4">
                  영업비 구조를 10월 누적으로 살펴보면, <span className="font-bold text-slate-900">인건비가 $3,471K</span>로 전체 영업비의 57.9%를 차지하며 가장 큰 비중을 보입니다. 
                  인건비는 전년 동기 $3,414K 대비 1.7% 증가에 그쳐 상대적으로 안정적인 모습을 보였습니다. 
                  반면, <span className="font-bold text-red-600">광고비가 $817K</span>로 전년 동기 $492K 대비 66.1% 급증하며 영업비 증가의 주요 원인이 되었습니다. 
                  광고비 비중은 13.6%로 전년 동기 9.2% 대비 크게 증가했습니다.
                </p>

                <h5 className="text-lg font-bold text-slate-900 mb-3 mt-6">5.2. 세부 비용 항목 분석</h5>
                <p className="text-base leading-relaxed text-slate-700 mb-4">
                  지급수수료는 누적 $1,032K로 전년 동기 $845K 대비 22.1% 증가했으며, 영업비의 17.2%를 차지합니다. 
                  증가의 주요 원인은 리크루팅 서비스가 $232K로 전년 동기 $121K 대비 91% 급증한 것과, 
                  전문용역비가 $239K로 전년 동기 $94K 대비 152.7% 급증한 것입니다. 
                  반면, 회계법률서비스는 $240K로 전년 동기 $333K 대비 28% 감소했습니다.
                </p>
                
                <p className="text-base leading-relaxed text-slate-700 mb-4">
                  식대/출장비는 $56K로 전년 동기 $99K 대비 43% 감소하며 긴축 경영의 효과를 보였습니다. 
                  사무실임차료는 $247K로 전년 동기와 거의 동일한 수준을 유지했습니다. 
                  샘플/개발비는 $147K로 전년 동기 $145K와 유사한 수준이었으나, 당월 기준으로는 $57K로 전년 동기 $17K 대비 231.2% 급증했습니다. 
                  이는 26SS 시즌 개발이 본격화되면서 샘플 비용이 증가한 것으로 해석됩니다.
                </p>

                <h5 className="text-lg font-bold text-slate-900 mb-3 mt-6">5.3. 인당 효율성 지표</h5>
                <p className="text-base leading-relaxed text-slate-700 mb-4">
                  10월 말 기준 인원수는 26명으로 전년 동기 27명 대비 1명 감소했습니다. 
                  인당 인건비는 $11.0K로 전년 동기 $12.0K 대비 8% 감소했으며, 인당 매출액은 $74.4K로 전년 동기 $62.2K 대비 20% 증가했습니다. 
                  인당 영업비는 $24.7K로 전년 동기 $24.6K와 유사한 수준을 유지했습니다. 
                  이러한 지표들은 인력 효율성이 개선되고 있음을 보여주나, 절대적인 수익성 확보를 위해서는 추가적인 비용 절감이 필요합니다.
                </p>
              </div>
            </div>

            {/* 6. 마케팅 효율성 분석 */}
            <div className="mb-10">
              <div className="border-l-4 border-pink-700 pl-4 mb-6">
                <h4 className="text-xl font-bold text-slate-900 uppercase tracking-wider">6. 마케팅 효율성 분석</h4>
                <p className="text-sm text-slate-500 mt-1">Marketing Efficiency Analysis</p>
              </div>
              
              <div className="prose prose-slate max-w-none">
                <h5 className="text-lg font-bold text-slate-900 mb-3">6.1. SEM 광고비 집행 현황</h5>
                <p className="text-base leading-relaxed text-slate-700 mb-4">
                  US EC의 SEM 광고비는 10월 <span className="font-bold text-red-600">$459K</span>로 전년 동기 $130K 대비 252% 급증했습니다. 
                  광고비율은 28%로 전년 동기 19% 대비 9%p 상승했습니다. 
                  이는 10월 매출 모멘텀을 활용하기 위해 전년 대비 50% 증가된 광고비를 전략적으로 집행한 결과입니다. 
                  누적 SEM 광고비는 $2,696K로 전년 동기 $2,519K 대비 7% 증가했으며, 평균 광고비율은 20%로 전년 동기 21.5% 대비 1.5%p 개선되었습니다.
                </p>

                <h5 className="text-lg font-bold text-slate-900 mb-3 mt-6">6.2. 광고 효율성 평가</h5>
                <p className="text-base leading-relaxed text-slate-700 mb-4">
                  SEM 광고의 ROI를 평가하면, 10월 US EC 매출 $1,615K 중 광고비가 $459K로 28%를 차지했습니다. 
                  광고비 1달러당 매출은 $3.52로, 전년 동기 $6.85 대비 48.6% 감소했습니다. 
                  이는 광고 효율성이 크게 저하되었음을 의미합니다. 
                  광고비를 대폭 증액했음에도 불구하고 US EC 매출이 전년 동기 대비 29% 성장에 그쳤다는 점은, 
                  광고비 증가 대비 매출 증가가 비례하지 않았음을 보여줍니다.
                </p>
                
                <p className="text-base leading-relaxed text-slate-700 mb-4">
                  11월과 12월 광고 계획을 살펴보면, 광고비율을 25년 평균 20% 수준으로 조정할 예정입니다. 
                  이는 10월의 공격적인 광고 집행에서 벗어나 효율성 중심의 광고 전략으로 전환하는 것을 의미합니다. 
                  향후 광고 전략은 단순한 광고비 증액보다는 타겟팅 정교화, 전환율 개선, 고객 생애 가치(LTV) 극대화에 초점을 맞춰야 할 것입니다.
                </p>
              </div>
            </div>

            {/* 7. 제품 포트폴리오 분석 */}
            <div className="mb-10">
              <div className="border-l-4 border-cyan-700 pl-4 mb-6">
                <h4 className="text-xl font-bold text-slate-900 uppercase tracking-wider">7. 제품 포트폴리오 분석</h4>
                <p className="text-sm text-slate-500 mt-1">Product Portfolio Analysis</p>
              </div>
              
              <div className="prose prose-slate max-w-none">
                <h5 className="text-lg font-bold text-slate-900 mb-3">7.1. 당시즌 판매율 분석</h5>
                <p className="text-base leading-relaxed text-slate-700 mb-4">
                  US EC의 25FW 당시즌 판매율은 <span className="font-bold text-orange-600">4.5%</span>로 전년 동기 7.1% 대비 2.6%p 하락했습니다. 
                  이는 신규 시즌 제품의 판매 속도가 전년 대비 둔화되고 있음을 의미하며, 재고 적체 우려를 높이는 요인입니다. 
                  아이템별로 살펴보면, 트랙자켓의 발주액은 $8,404K로 전체 25FW 발주의 43.2%를 차지하며, 당시즌 판매율은 4.0%입니다. 
                  트랙팬츠는 발주액 $6,407K(32.9%), 판매율 4.4%를 기록했으며, 기타 아이템은 발주액 $4,628K(23.8%), 판매율 5.5%를 보였습니다.
                </p>

                <h5 className="text-lg font-bold text-slate-900 mb-3 mt-6">7.2. 제품 집중도 리스크</h5>
                <p className="text-base leading-relaxed text-slate-700 mb-4">
                  현재 제품 포트폴리오의 가장 큰 우려는 <span className="font-bold text-red-600">트랙자켓과 트랙팬츠에 대한 높은 의존도</span>입니다. 
                  전체 25FW 발주 중 이 두 아이템이 차지하는 비중은 76.2%로, 단일 카테고리에 대한 집중도가 매우 높습니다. 
                  이는 해당 아이템의 판매 부진 시 전체 시즌 성과에 치명적인 영향을 미칠 수 있는 구조적 리스크를 내포하고 있습니다. 
                  기타 아이템의 판매율이 5.5%로 상대적으로 높다는 점은, 제품 다각화가 리스크 완화뿐만 아니라 
                  판매 성과 향상에도 기여할 수 있음을 시사합니다.
                </p>

                <h5 className="text-lg font-bold text-slate-900 mb-3 mt-6">7.3. 10월 판매 Mark-up 분석</h5>
                <p className="text-base leading-relaxed text-slate-700 mb-4">
                  US EC의 25FW Mark-up은 <span className="font-bold text-slate-900">4.9</span>로 전년 동기 5.0 대비 0.1 하락했습니다. 
                  아이템별로 살펴보면, 트랙자켓은 4.8(전년 4.9), 트랙팬츠는 4.8(전년 4.9), 기타 아이템은 4.9(전년 5.1)를 기록했습니다. 
                  전반적으로 Mark-up이 소폭 하락했으나, 4.9 수준은 여전히 건전한 수준으로 평가됩니다. 
                  그러나 할인율 상승을 고려하면 실질적인 마진은 Mark-up 수치보다 낮아질 것으로 예상됩니다.
                </p>
              </div>
            </div>

            {/* 8. 전략적 제언 */}
            <div className="mb-10">
              <div className="border-l-4 border-green-700 pl-4 mb-6">
                <h4 className="text-xl font-bold text-slate-900 uppercase tracking-wider">8. 전략적 제언</h4>
                <p className="text-sm text-slate-500 mt-1">Strategic Recommendations</p>
              </div>
              
              <div className="prose prose-slate max-w-none">
                <h5 className="text-lg font-bold text-slate-900 mb-3">8.1. 수익성 회복 로드맵</h5>
                <p className="text-base leading-relaxed text-slate-700 mb-4">
                  <span className="font-bold text-slate-900">첫째, 할인율 관리를 통한 마진 개선이 최우선 과제입니다.</span> 
                  현재 52.3%의 높은 할인율은 수익성을 심각하게 저해하고 있습니다. 
                  25FW의 낮은 할인율(11.0%)을 시즌 후반까지 유지하면서, 25SS 재고는 계획대로 60% 소진을 달성해야 합니다. 
                  이를 위해 선택적 할인 전략을 구사하되, 전체 평균 할인율을 45% 이하로 관리하는 것이 목표가 되어야 합니다. 
                  채널별로는 EU EC의 할인율 개선이 시급하며, US EC는 아이템별 차별화된 할인 전략이 필요합니다.
                </p>
                
                <p className="text-base leading-relaxed text-slate-700 mb-4">
                  <span className="font-bold text-slate-900">둘째, SEM 광고비의 효율성 개선이 필요합니다.</span> 
                  10월 광고비 1달러당 매출이 $3.52로 전년 동기 $6.85 대비 48.6% 감소한 것은 광고 효율성이 크게 저하되었음을 의미합니다. 
                  단순한 광고비 증액이 아니라 타겟팅 정교화, A/B 테스트 강화, 전환율 최적화에 집중해야 합니다. 
                  11-12월 광고비율을 20% 수준으로 조정하는 것은 적절하나, ROI 모니터링을 강화하고 비효율적인 캠페인은 즉시 중단하는 민첩성이 필요합니다.
                </p>

                <h5 className="text-lg font-bold text-slate-900 mb-3 mt-6">8.2. 재고 최적화 전략</h5>
                <p className="text-base leading-relaxed text-slate-700 mb-4">
                  <span className="font-bold text-slate-900">셋째, 재고 소진 가속화를 통한 운전자본 개선이 시급합니다.</span> 
                  현재 $38,777K의 과다 재고가 STO에 부담을 주고있습니다. 
                  25SS 재고 $13,172K를 12월까지 $5,177K로 축소하는 계획은 매우 공격적이지만 반드시 달성해야 하는 목표입니다.
                </p>

                <h5 className="text-lg font-bold text-slate-900 mb-3 mt-6">8.3. 직접비 최적화</h5>
                <p className="text-base leading-relaxed text-slate-700 mb-4">
                  <span className="font-bold text-slate-900">넷째, 직접비 최적화로 직접이익률 개선이 필요합니다.</span> 
                  직접이익률이 13.2%로 전년 동기 32.9% 대비 19.7%p 급락한 것은 심각한 문제입니다. 
                  운반비는 건당 비용 관리를 강화하고, EU EC의 고객 부담률 75%를 유지해야 합니다. 
                  보관료는 재고 축소와 함께 자연스럽게 감소할 것으로 예상됩니다. 
                  지급수수료는 결제 프로세스 최적화와 협상을 통해 절감 여지를 찾아야 합니다. 
                  목표는 직접이익률을 30% 이상으로 회복하는 것이며, 이를 위해 각 비용 항목별 벤치마킹과 개선 계획 수립이 필요합니다.
                </p>

                <h5 className="text-lg font-bold text-slate-900 mb-3 mt-6">8.4. 채널 전략 재정립</h5>
                <p className="text-base leading-relaxed text-slate-700 mb-4">
                  <span className="font-bold text-slate-900">다섯째, US EC 채널의 성장 모멘텀을 지속적으로 강화해야 합니다.</span> 
                  US EC는 전체 매출의 83.4%를 차지하는 핵심 채널로, YOY 129% 성장을 지속하고 있습니다. 
                  이러한 성장세를 유지하기 위해 고객 만족도 제고, 리피트 구매율 향상, 그리고 신규 고객 확보에 집중해야 합니다. 
                  특히 CRM 강화를 통한 고객 생애 가치(LTV) 극대화가 중요하며, 
                  데이터 분석 기반의 개인화된 마케팅으로 전환율을 높여야 합니다.
                </p>
              </div>
            </div>

            {/* 결론 */}
            <div className="bg-slate-900 text-white p-8 -mx-8 -mb-8 mt-10">
              <div className="border-l-4 border-white pl-4 mb-6">
                <h4 className="text-xl font-bold uppercase tracking-wider">결론</h4>
                <p className="text-sm text-slate-300 mt-1">Conclusion</p>
              </div>
              
              <div className="prose prose-invert max-w-none">
                <p className="text-base leading-relaxed text-slate-200 mb-4">
                  STO의 2025년 10월 실적은 매출 성장과 수익성 악화라는 상반된 결과를 보여주고 있습니다. 
                  실판매출 $1,936K(YOY 115%)는 긍정적이나, 영업손실 -$389K와 누적 영업손실 -$1,491K는 심각한 우려를 자아냅니다. 
                  <span className="font-bold text-white">핵심 문제는 높은 할인율(52.3%), 과다 재고($38,777K), 그리고 비효율적인 마케팅 비용 집행</span>입니다.
                </p>
                
                <p className="text-base leading-relaxed text-slate-200 mb-4">
                  4분기는 연간 실적을 결정짓는 중요한 시기입니다. 
                  25FW 판매 극대화, 25SS 재고 60% 소진, 평균 할인율 45% 이하 관리, 그리고 영업비율 30% 이하 달성이라는 
                  네 가지 핵심 목표를 반드시 달성해야 합니다. 
                  <span className="font-bold text-white">현재의 비용 구조와 재고 수준으로는 수익성 회복이 불가능하며, 
                  과감한 구조 조정과 전략적 의사결정이 시급합니다.</span>
                </p>
                
                <p className="text-base leading-relaxed text-slate-200">
                  경영진은 단기 실적 압박에서 벗어나 중장기적 관점에서 지속 가능한 성장 모델을 구축해야 합니다. 
                  제품 포트폴리오 다각화, 고객 중심의 마케팅 혁신, 데이터 기반 의사결정 체계 구축, 
                  그리고 민첩한 재고 관리 시스템 도입이 향후 경쟁력의 핵심이 될 것입니다. 
                  <span className="font-bold text-white">지금이 STO의 미래를 결정짓는 중요한 전환점입니다.</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 손익계산서 탭 */}
      {activeTab === 'income-statement' && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">손익계산서 (K USD)</h2>
            <button
              onClick={() => {
                const allExpanded = Object.values(incomeStatementToggles).every(v => v);
                setIncomeStatementToggles({
                  tagSales: !allExpanded,
                  actualSales: !allExpanded,
                  cogs: !allExpanded,
                  directCost: !allExpanded,
                  operatingExpense: !allExpanded,
                  nonOperating: !allExpanded
                });
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors text-sm font-semibold"
            >
              <span>{Object.values(incomeStatementToggles).every(v => v) ? '전체 접기' : '전체 펼치기'}</span>
              {Object.values(incomeStatementToggles).every(v => v) ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="bg-gradient-to-r from-slate-700 to-slate-600 text-white h-10">
                  <th className="border border-slate-400 px-3 text-left font-semibold sticky left-0 bg-slate-700 z-10">구분</th>
                  <th className="border border-slate-400 px-3 text-center font-semibold">Jan-25A</th>
                  <th className="border border-slate-400 px-3 text-center font-semibold">Feb-25A</th>
                  <th className="border border-slate-400 px-3 text-center font-semibold">Mar-25A</th>
                  <th className="border border-slate-400 px-3 text-center font-semibold">Apr-25A</th>
                  <th className="border border-slate-400 px-3 text-center font-semibold">May-25A</th>
                  <th className="border border-slate-400 px-3 text-center font-semibold">Jun-25A</th>
                  <th className="border border-slate-400 px-3 text-center font-semibold">Jul-25A</th>
                  <th className="border border-slate-400 px-3 text-center font-semibold">Aug-25A</th>
                  <th className="border border-slate-400 px-3 text-center font-semibold">Sep-25A</th>
                  <th className="border border-slate-400 px-3 text-center font-semibold bg-blue-800">Oct-25A</th>
                  <th className="border border-slate-400 px-3 text-center font-semibold bg-purple-800">Nov-25F</th>
                  <th className="border border-slate-400 px-3 text-center font-semibold bg-purple-800">Dec-25F</th>
                  <th className="border border-slate-400 px-3 text-center font-semibold bg-emerald-800">Total</th>
                </tr>
              </thead>
              <tbody>
                {incomeStatementData.map((row, idx) => {
                  // 토글 버튼이 있는 행은 항상 표시
                  // 하위 항목은 부모 토글 상태에 따라 표시/숨김
                  if (row.parentToggle && !incomeStatementToggles[row.parentToggle]) {
                    return null; // 부모가 접혀있으면 숨김
                  }

                  const bgColor = row.isHeader 
                    ? row.highlight === 'blue' 
                      ? 'bg-blue-50'
                      : row.highlight === 'green'
                      ? 'bg-green-50'
                      : row.highlight === 'red'
                      ? 'bg-red-50'
                      : row.highlight === 'purple'
                      ? 'bg-purple-50'
                      : 'bg-gray-100'
                    : row.isSubInfo
                    ? 'bg-amber-50'
                    : idx % 2 === 0 ? 'bg-white' : 'bg-gray-50';
                  
                  const fontWeight = row.isHeader ? 'font-bold' : row.isSubInfo ? 'font-semibold' : 'font-normal';
                  const paddingLeft = row.indent ? `pl-${row.indent * 4 + 3}` : 'pl-3';
                  const textColor = row.isSubInfo ? 'text-amber-900' : 'text-gray-800';
                  
                  return (
                    <tr key={idx} className={`${bgColor} hover:bg-blue-50 transition-colors h-10`}>
                      <td className={`border border-gray-300 ${paddingLeft} ${textColor} ${fontWeight} sticky left-0 ${bgColor} z-10`}>
                        <div className="flex items-center justify-between">
                          <span>{row.category}</span>
                          {row.toggleKey && (
                            <button
                              onClick={() => toggleIncomeStatement(row.toggleKey)}
                              className="ml-2 p-1 hover:bg-gray-200 rounded transition-colors"
                            >
                              {incomeStatementToggles[row.toggleKey] ? (
                                <ChevronDown className="w-4 h-4 text-gray-600" />
                              ) : (
                                <ChevronRight className="w-4 h-4 text-gray-600" />
                              )}
                            </button>
                          )}
                        </div>
                      </td>
                      <td className={`border border-gray-300 px-3 text-right ${row.jan < 0 ? 'text-red-600' : row.jan > 0 && row.isSubInfo ? 'text-green-600' : 'text-gray-700'} ${fontWeight}`}>
                        ${row.jan?.toLocaleString() || '-'}
                      </td>
                      <td className={`border border-gray-300 px-3 text-right ${row.feb < 0 ? 'text-red-600' : row.feb > 0 && row.isSubInfo ? 'text-green-600' : 'text-gray-700'} ${fontWeight}`}>
                        ${row.feb?.toLocaleString() || '-'}
                      </td>
                      <td className={`border border-gray-300 px-3 text-right ${row.mar < 0 ? 'text-red-600' : row.mar > 0 && row.isSubInfo ? 'text-green-600' : 'text-gray-700'} ${fontWeight}`}>
                        ${row.mar?.toLocaleString() || '-'}
                      </td>
                      <td className={`border border-gray-300 px-3 text-right ${row.apr < 0 ? 'text-red-600' : row.apr > 0 && row.isSubInfo ? 'text-green-600' : 'text-gray-700'} ${fontWeight}`}>
                        ${row.apr?.toLocaleString() || '-'}
                      </td>
                      <td className={`border border-gray-300 px-3 text-right ${row.may < 0 ? 'text-red-600' : row.may > 0 && row.isSubInfo ? 'text-green-600' : 'text-gray-700'} ${fontWeight}`}>
                        ${row.may?.toLocaleString() || '-'}
                      </td>
                      <td className={`border border-gray-300 px-3 text-right ${row.jun < 0 ? 'text-red-600' : row.jun > 0 && row.isSubInfo ? 'text-green-600' : 'text-gray-700'} ${fontWeight}`}>
                        ${row.jun?.toLocaleString() || '-'}
                      </td>
                      <td className={`border border-gray-300 px-3 text-right ${row.jul < 0 ? 'text-red-600' : row.jul > 0 && row.isSubInfo ? 'text-green-600' : 'text-gray-700'} ${fontWeight}`}>
                        ${row.jul?.toLocaleString() || '-'}
                      </td>
                      <td className={`border border-gray-300 px-3 text-right ${row.aug < 0 ? 'text-red-600' : row.aug > 0 && row.isSubInfo ? 'text-green-600' : 'text-gray-700'} ${fontWeight}`}>
                        ${row.aug?.toLocaleString() || '-'}
                      </td>
                      <td className={`border border-gray-300 px-3 text-right ${row.sep < 0 ? 'text-red-600' : row.sep > 0 && row.isSubInfo ? 'text-green-600' : 'text-gray-700'} ${fontWeight}`}>
                        ${row.sep?.toLocaleString() || '-'}
                      </td>
                      <td className={`border border-gray-300 px-3 text-right ${row.oct < 0 ? 'text-red-600' : row.oct > 0 && row.isSubInfo ? 'text-green-600' : 'text-blue-700'} ${fontWeight} bg-blue-50`}>
                        ${row.oct?.toLocaleString() || '-'}
                      </td>
                      <td className={`border border-gray-300 px-3 text-right ${row.nov < 0 ? 'text-red-600' : row.nov > 0 && row.isSubInfo ? 'text-green-600' : 'text-purple-700'} ${fontWeight} bg-purple-50`}>
                        ${row.nov?.toLocaleString() || '-'}
                      </td>
                      <td className={`border border-gray-300 px-3 text-right ${row.dec < 0 ? 'text-red-600' : row.dec > 0 && row.isSubInfo ? 'text-green-600' : 'text-purple-700'} ${fontWeight} bg-purple-50`}>
                        ${row.dec?.toLocaleString() || '-'}
                      </td>
                      <td className={`border border-gray-300 px-3 text-right ${row.total < 0 ? 'text-red-600' : row.total > 0 && row.isSubInfo ? 'text-green-600' : 'text-emerald-700'} ${fontWeight} bg-emerald-50`}>
                        ${row.total?.toLocaleString() || '-'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* 주요 지표 요약 - 컨설팅 스타일 */}
          <div className="mt-6 grid grid-cols-4 gap-4">
            <div className="border border-slate-200 p-6 bg-white">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">실판매출 (Oct)</div>
              <div className="space-y-3">
                <div className="flex justify-between items-baseline border-b border-slate-100 pb-2">
                  <span className="text-xs text-slate-600">당월</span>
                  <span className="text-base font-bold text-slate-900">$1,936K</span>
                </div>
                <div className="flex justify-between items-baseline pb-2 bg-slate-50 -mx-6 px-6 py-2">
                  <span className="text-xs font-semibold text-slate-700">YTD 누적</span>
                  <span className="text-base font-bold text-slate-900">$16,282K</span>
                </div>
                <div className="flex justify-between items-baseline pt-2">
                  <span className="text-xs text-slate-600">당월 매출 전년대비</span>
                  <span className="text-sm font-bold text-green-600">+15.2%</span>
                </div>
              </div>
            </div>
            
            <div className="border border-slate-200 p-6 bg-white">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">매출총이익 (Oct)</div>
              <div className="space-y-3">
                <div className="flex justify-between items-baseline border-b border-slate-100 pb-2">
                  <span className="text-xs text-slate-600">당월</span>
                  <span className="text-base font-bold text-slate-900">$1,124K</span>
                </div>
                <div className="flex justify-between items-baseline border-b border-slate-100 pb-2">
                  <span className="text-xs text-slate-600">이익률</span>
                  <span className="text-sm font-semibold text-slate-900">58.1%</span>
                </div>
                <div className="flex justify-between items-baseline pb-2 bg-slate-50 -mx-6 px-6 py-2">
                  <span className="text-xs font-semibold text-slate-700">YTD 누적</span>
                  <span className="text-base font-bold text-slate-900">$10,468K</span>
                </div>
              </div>
            </div>
            
            <div className="border border-slate-200 p-6 bg-white">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">영업이익 (Oct)</div>
              <div className="space-y-3">
                <div className="flex justify-between items-baseline border-b border-slate-100 pb-2">
                  <span className="text-xs text-slate-600">당월</span>
                  <span className="text-base font-bold text-red-700">-$389K</span>
                </div>
                <div className="flex justify-between items-baseline border-b border-slate-100 pb-2">
                  <span className="text-xs text-slate-600">이익률</span>
                  <span className="text-sm font-semibold text-red-700">-20.1%</span>
                </div>
                <div className="flex justify-between items-baseline pb-2 bg-slate-50 -mx-6 px-6 py-2">
                  <span className="text-xs font-semibold text-slate-700">전월 대비</span>
                  <span className="text-sm font-bold text-red-600">-$130K</span>
                </div>
              </div>
            </div>
            
            <div className="border border-slate-200 p-6 bg-white">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">누적 영업이익</div>
              <div className="space-y-3">
                <div className="flex justify-between items-baseline border-b border-slate-100 pb-2">
                  <span className="text-xs text-slate-600">YTD 누적</span>
                  <span className="text-base font-bold text-red-700">-$1,491K</span>
                </div>
                <div className="flex justify-between items-baseline border-b border-slate-100 pb-2">
                  <span className="text-xs text-slate-600">이익률</span>
                  <span className="text-sm font-semibold text-red-700">-9.2%</span>
                </div>
                <div className="flex justify-between items-baseline pb-2 bg-slate-50 -mx-6 px-6 py-2">
                  <span className="text-xs font-semibold text-slate-700">전년 대비</span>
                  <span className="text-sm font-bold text-red-600">-$1,726K</span>
                </div>
              </div>
            </div>
          </div>

          {/* 1-10월 누적 손익계산서 분석 - 전문 컨설팅 스타일 */}
          <div className="mt-8 bg-white rounded-sm shadow-2xl border-t-4 border-slate-900">
            {/* 헤더 */}
            <div className="bg-slate-900 px-8 py-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">경영진 요약 보고서</div>
                  <h3 className="text-2xl font-light text-white tracking-tight">
                    2025년 1-10월 누적 손익계산서 분석
                  </h3>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-400 mb-1">보고 기간</div>
                  <div className="text-sm font-semibold text-white">2025.01 - 2025.10</div>
                </div>
              </div>
            </div>

            {/* 메인 컨텐츠 */}
            <div className="p-8">
              {/* 핵심 재무지표 - 3단 구조 */}
              <div className="mb-8">
                <div className="border-l-4 border-slate-900 pl-4 mb-6">
                  <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">핵심 재무지표</h4>
                  <p className="text-xs text-slate-500 mt-1">전략적 의사결정을 위한 누적 성과 지표</p>
                </div>

                <div className="grid grid-cols-3 gap-6">
                  {/* 매출 실적 */}
                  <div className="border border-slate-200 p-6">
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">매출 실적</div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-baseline border-b border-slate-100 pb-2">
                        <span className="text-xs text-slate-600">TAG 매출</span>
                        <span className="text-sm font-semibold text-slate-900">$29,473K</span>
                      </div>
                      <div className="flex justify-between items-baseline border-b border-slate-100 pb-2">
                        <span className="text-xs text-slate-600">실판매출</span>
                        <span className="text-base font-bold text-slate-900">$16,282K</span>
                      </div>
                      <div className="flex justify-between items-baseline pb-2 bg-slate-50 -mx-6 px-6 py-2">
                        <span className="text-xs font-semibold text-slate-700">출고율</span>
                        <span className="text-base font-bold text-slate-900">55.2%</span>
                      </div>
                      <div className="flex justify-between items-baseline pt-2">
                        <span className="text-xs text-slate-600">전년 대비</span>
                        <span className="text-sm font-bold text-red-600">-2.2% ▼$359K</span>
                      </div>
                    </div>
                  </div>

                  {/* 수익성 분석 */}
                  <div className="border border-slate-200 p-6">
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">수익성 분석</div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-baseline border-b border-slate-100 pb-2">
                        <span className="text-xs text-slate-600">매출원가</span>
                        <span className="text-sm text-slate-900">$5,814K <span className="text-xs text-slate-500">(35.7%)</span></span>
                      </div>
                      <div className="flex justify-between items-baseline border-b border-slate-100 pb-2">
                        <span className="text-xs text-slate-600">매출총이익</span>
                        <span className="text-sm font-semibold text-slate-900">$10,468K <span className="text-xs text-slate-500">(64.3%)</span></span>
                      </div>
                      <div className="flex justify-between items-baseline border-b border-slate-100 pb-2">
                        <span className="text-xs text-slate-600">직접비</span>
                        <span className="text-sm text-slate-900">$5,966K <span className="text-xs text-slate-500">(36.6%)</span></span>
                      </div>
                      <div className="flex justify-between items-baseline border-b border-slate-100 pb-2">
                        <span className="text-xs text-slate-600">직접이익</span>
                        <span className="text-sm font-semibold text-slate-900">$4,502K <span className="text-xs text-slate-500">(27.6%)</span></span>
                      </div>
                      <div className="flex justify-between items-baseline pb-2">
                        <span className="text-xs text-slate-600">영업비</span>
                        <span className="text-sm text-slate-900">$5,993K <span className="text-xs text-slate-500">(36.8%)</span></span>
                      </div>
                      <div className="flex justify-between items-baseline pt-2 bg-red-50 -mx-6 px-6 py-2">
                        <span className="text-xs font-bold text-slate-700">영업이익</span>
                        <span className="text-base font-bold text-red-700">-$1,491K <span className="text-xs">(-9.2%)</span></span>
                      </div>
                    </div>
                  </div>

                  {/* 비영업 손익 */}
                  <div className="border border-slate-200 p-6">
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">비영업 손익</div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-baseline border-b border-slate-100 pb-2">
                        <span className="text-xs text-slate-600">영업외 수익비용</span>
                        <span className="text-sm text-red-600 font-semibold">-$4,653K</span>
                      </div>
                      <div className="flex justify-between items-baseline border-b border-slate-100 pb-2 pl-3">
                        <span className="text-xs text-slate-500">∟ JVA중재 법률비용</span>
                        <span className="text-xs text-red-600">-$4,532K</span>
                      </div>
                      <div className="flex justify-between items-baseline border-b border-slate-100 pb-2 pl-3">
                        <span className="text-xs text-slate-500">∟ 이자비용</span>
                        <span className="text-xs text-red-600">-$613K</span>
                      </div>
                      <div className="flex justify-between items-baseline border-b border-slate-100 pb-2 pl-3">
                        <span className="text-xs text-slate-500">∟ 법인세비용</span>
                        <span className="text-xs text-red-600">-$248K</span>
                      </div>
                      <div className="flex justify-between items-baseline border-b border-slate-100 pb-2 pl-3">
                        <span className="text-xs text-slate-500">∟ 기타비용</span>
                        <span className="text-xs text-green-600">+$740K</span>
                      </div>
                      <div className="flex justify-between items-baseline pt-3 bg-slate-900 text-white -mx-6 px-6 py-3 mt-4">
                        <span className="text-xs font-bold uppercase tracking-wider">당기순손익</span>
                        <span className="text-base font-bold">-$6,141K</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 핵심 이슈 & 전략적 제언 */}
              <div className="grid grid-cols-2 gap-8 mt-10">
                {/* 핵심 이슈 */}
                <div>
                  <div className="border-l-4 border-red-700 pl-4 mb-6">
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">핵심 이슈</h4>
                    <p className="text-xs text-slate-500 mt-1">즉각적인 대응이 필요한 4대 주요 과제</p>
                  </div>

                  <div className="space-y-4">
                    {/* Issue 1 */}
                    <div className="border-l-2 border-red-600 pl-4 py-2">
                      <div className="flex items-start mb-2">
                        <span className="text-xs font-bold text-red-700 bg-red-50 px-2 py-1 rounded mr-3">01</span>
                        <div className="flex-1">
                          <h5 className="text-sm font-bold text-slate-900 mb-2">영업이익 적자 심화</h5>
                          <div className="text-xs text-slate-700 space-y-1 leading-relaxed">
                            <p>• 영업이익: <span className="font-bold text-slate-900">-$1,491K</span> (전년 +$235K 대비 악화)</p>
                            <p>• 영업이익률: <span className="font-bold text-slate-900">-9.2%</span> (전년 대비 10.6%p 하락)</p>
                            <p>• 매출 감소와 비용 증가 동시 발생</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Issue 2 */}
                    <div className="border-l-2 border-orange-600 pl-4 py-2">
                      <div className="flex items-start mb-2">
                        <span className="text-xs font-bold text-orange-700 bg-orange-50 px-2 py-1 rounded mr-3">02</span>
                        <div className="flex-1">
                          <h5 className="text-sm font-bold text-slate-900 mb-2">매출 실적 부진</h5>
                          <div className="text-xs text-slate-700 space-y-1 leading-relaxed">
                            <p>• 실판매출: $16,282K (<span className="font-bold text-slate-900">-2.2% YoY</span>)</p>
                            <p>• 실판매율: <span className="font-bold text-slate-900">55.2%</span> (60.3% 대비 5.1%p 하락)</p>
                            <p>• 높은 할인율로 인한 매출 실현 저하</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Issue 3 */}
                    <div className="border-l-2 border-amber-600 pl-4 py-2">
                      <div className="flex items-start mb-2">
                        <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2 py-1 rounded mr-3">03</span>
                        <div className="flex-1">
                          <h5 className="text-sm font-bold text-slate-900 mb-2">마진율 압박</h5>
                          <div className="text-xs text-slate-700 space-y-1 leading-relaxed">
                            <p>• 매출총이익률: <span className="font-bold text-slate-900">64.3%</span> (전년 대비 3.7%p 하락)</p>
                            <p>• 직접이익률: <span className="font-bold text-slate-900">27.6%</span> (전년 대비 5.9%p 하락)</p>
                            <p>• 원가 상승 및 직접비 부담 증가</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Issue 4 */}
                    <div className="border-l-2 border-yellow-600 pl-4 py-2">
                      <div className="flex items-start mb-2">
                        <span className="text-xs font-bold text-yellow-700 bg-yellow-50 px-2 py-1 rounded mr-3">04</span>
                        <div className="flex-1">
                          <h5 className="text-sm font-bold text-slate-900 mb-2">영업비 증가</h5>
                          <div className="text-xs text-slate-700 space-y-1 leading-relaxed">
                            <p>• 영업비: $5,993K (<span className="font-bold text-slate-900">+12.1% YoY</span>)</p>
                            <p>• 영업비율: <span className="font-bold text-slate-900">36.8%</span> (32.1% 대비 4.7%p 상승)</p>
                            <p>• 광고비 +66%, 지급수수료 +22% 증가</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 전략적 제언 */}
                <div>
                  <div className="border-l-4 border-slate-900 pl-4 mb-6">
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">전략적 제언</h4>
                    <p className="text-xs text-slate-500 mt-1">수익성 회복 및 성장 동력 확보를 위한 실행 계획</p>
                  </div>

                  {/* 제언 내용 */}
                  <div className="space-y-4 mb-6">
                    <div className="border border-slate-200 p-4">
                      <div className="flex items-start mb-2">
                        <div className="w-8 h-8 bg-slate-900 text-white flex items-center justify-center text-xs font-bold mr-3 flex-shrink-0">1</div>
                        <div>
                          <h5 className="text-sm font-bold text-slate-900 mb-2">매출 회복 이니셔티브</h5>
                          <p className="text-xs text-slate-700 leading-relaxed">25FW 시즌 판매 가속화 및 할인 전략 최적화를 통한 실판매출 증대와 소진율 개선</p>
                        </div>
                      </div>
                    </div>

                    <div className="border border-slate-200 p-4">
                      <div className="flex items-start mb-2">
                        <div className="w-8 h-8 bg-slate-900 text-white flex items-center justify-center text-xs font-bold mr-3 flex-shrink-0">2</div>
                        <div>
                          <h5 className="text-sm font-bold text-slate-900 mb-2">마진 개선 프로그램</h5>
                          <p className="text-xs text-slate-700 leading-relaxed">공급업체 협상을 통한 원가 절감 및 직접비 효율화로 직접이익률 30% 이상 목표 달성</p>
                        </div>
                      </div>
                    </div>

                    <div className="border border-slate-200 p-4">
                      <div className="flex items-start mb-2">
                        <div className="w-8 h-8 bg-slate-900 text-white flex items-center justify-center text-xs font-bold mr-3 flex-shrink-0">3</div>
                        <div>
                          <h5 className="text-sm font-bold text-slate-900 mb-2">비용 최적화 프레임워크</h5>
                          <p className="text-xs text-slate-700 leading-relaxed">제로베이스 영업비 검토 및 SEM 광고 ROI 개선을 통한 영업비율 33% 이하 달성</p>
                        </div>
                      </div>
                    </div>

                    <div className="border border-slate-200 p-4">
                      <div className="flex items-start mb-2">
                        <div className="w-8 h-8 bg-slate-900 text-white flex items-center justify-center text-xs font-bold mr-3 flex-shrink-0">4</div>
                        <div>
                          <h5 className="text-sm font-bold text-slate-900 mb-2">재고 관리 고도화</h5>
                          <p className="text-xs text-slate-700 leading-relaxed">25SS 재고 공격적 청산 전략 실행 및 26SS 발주량 최적화로 재고 비용 및 진부화 리스크 감축</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 경영진 관점 */}
                  <div className="bg-slate-900 text-white p-6 mt-6">
                    <div className="flex items-start mb-3">
                      <div className="w-1 h-full bg-white mr-4"></div>
                      <div>
                        <h5 className="text-xs font-bold uppercase tracking-wider mb-2">경영진 관점</h5>
                        <p className="text-xs leading-relaxed text-slate-200">
                          YTD 영업 실적은 매출 감소와 비용 상승으로 인한 <span className="font-bold text-white">-$1,491K 영업손실</span>을 기록하고 있습니다. 
                          여기에 JVA중재 법률비용 $4,532K와 이자비용 $613K 등 영업외 비용 $4,653K이 가중되어 
                          <span className="font-bold text-white">당기순손실은 -$6,141K</span>에 달하고 있습니다. 
                          <span className="font-bold text-white">36.8%의 영업비율</span>은 구조적 문제를 야기하며 즉각적인 매출 회복이 필요합니다. 
                          4분기는 25FW 매출 극대화 및 25SS 재고 청산에 집중하여 연말 수익성 개선을 달성해야 합니다. 
                          <span className="font-bold text-white">현재의 비용 구조 하에서는 결단력 있는 조치 없이 손익분기점 달성이 불가능합니다.</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 재무상태표 탭 */}
      {activeTab === 'balance-sheet' && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">재무상태표 (K USD)</h2>
            <button
              onClick={() => {
                const allExpanded = Object.values(balanceSheetToggles).every(v => v);
                setBalanceSheetToggles({
                  currentAssets: !allExpanded,
                  nonCurrentAssets: !allExpanded,
                  currentLiabilities: !allExpanded,
                  nonCurrentLiabilities: !allExpanded,
                  equity: !allExpanded
                });
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors text-sm font-semibold"
            >
              <span>{Object.values(balanceSheetToggles).every(v => v) ? '전체 접기' : '전체 펼치기'}</span>
              {Object.values(balanceSheetToggles).every(v => v) ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="bg-gradient-to-r from-slate-700 to-slate-600 text-white h-10">
                  <th className="border border-slate-400 px-3 text-left font-semibold sticky left-0 bg-slate-700 z-10">구분</th>
                  <th className="border border-slate-400 px-3 text-center font-semibold">Jan-25A</th>
                  <th className="border border-slate-400 px-3 text-center font-semibold">Feb-25A</th>
                  <th className="border border-slate-400 px-3 text-center font-semibold">Mar-25A</th>
                  <th className="border border-slate-400 px-3 text-center font-semibold">Apr-25A</th>
                  <th className="border border-slate-400 px-3 text-center font-semibold">May-25A</th>
                  <th className="border border-slate-400 px-3 text-center font-semibold">Jun-25A</th>
                  <th className="border border-slate-400 px-3 text-center font-semibold">Jul-25A</th>
                  <th className="border border-slate-400 px-3 text-center font-semibold">Aug-25A</th>
                  <th className="border border-slate-400 px-3 text-center font-semibold">Sep-25A</th>
                  <th className="border border-slate-400 px-3 text-center font-semibold bg-blue-800">Oct-25A</th>
                  <th className="border border-slate-400 px-3 text-center font-semibold bg-purple-800">Nov-25F</th>
                  <th className="border border-slate-400 px-3 text-center font-semibold bg-purple-800">Dec-25F</th>
                </tr>
              </thead>
              <tbody>
                {balanceSheetData.map((row, idx) => {
                  if (row.parentToggle && !balanceSheetToggles[row.parentToggle]) {
                    return null;
                  }

                  const bgColor = row.isHeader 
                    ? row.highlight === 'blue' 
                      ? 'bg-blue-50'
                      : 'bg-gray-100'
                    : idx % 2 === 0 ? 'bg-white' : 'bg-gray-50';
                  
                  const fontWeight = row.isHeader ? 'font-bold' : 'font-normal';
                  const paddingLeft = row.indent ? `pl-${row.indent * 4 + 3}` : 'pl-3';
                  
                  return (
                    <tr key={idx} className={`${bgColor} hover:bg-blue-50 transition-colors h-10`}>
                      <td className={`border border-gray-300 ${paddingLeft} text-gray-800 ${fontWeight} sticky left-0 ${bgColor} z-10`}>
                        <div className="flex items-center justify-between">
                          <span>{row.category}</span>
                          {row.toggleKey && (
                            <button
                              onClick={() => toggleBalanceSheet(row.toggleKey)}
                              className="ml-2 p-1 hover:bg-gray-200 rounded transition-colors"
                            >
                              {balanceSheetToggles[row.toggleKey] ? (
                                <ChevronDown className="w-4 h-4 text-gray-600" />
                              ) : (
                                <ChevronRight className="w-4 h-4 text-gray-600" />
                              )}
                            </button>
                          )}
                        </div>
                      </td>
                      <td className={`border border-gray-300 px-3 text-right ${row.jan < 0 ? 'text-red-600' : 'text-gray-700'} ${fontWeight}`}>
                        ${row.jan?.toLocaleString() || '-'}
                      </td>
                      <td className={`border border-gray-300 px-3 text-right ${row.feb < 0 ? 'text-red-600' : 'text-gray-700'} ${fontWeight}`}>
                        ${row.feb?.toLocaleString() || '-'}
                      </td>
                      <td className={`border border-gray-300 px-3 text-right ${row.mar < 0 ? 'text-red-600' : 'text-gray-700'} ${fontWeight}`}>
                        ${row.mar?.toLocaleString() || '-'}
                      </td>
                      <td className={`border border-gray-300 px-3 text-right ${row.apr < 0 ? 'text-red-600' : 'text-gray-700'} ${fontWeight}`}>
                        ${row.apr?.toLocaleString() || '-'}
                      </td>
                      <td className={`border border-gray-300 px-3 text-right ${row.may < 0 ? 'text-red-600' : 'text-gray-700'} ${fontWeight}`}>
                        ${row.may?.toLocaleString() || '-'}
                      </td>
                      <td className={`border border-gray-300 px-3 text-right ${row.jun < 0 ? 'text-red-600' : 'text-gray-700'} ${fontWeight}`}>
                        ${row.jun?.toLocaleString() || '-'}
                      </td>
                      <td className={`border border-gray-300 px-3 text-right ${row.jul < 0 ? 'text-red-600' : 'text-gray-700'} ${fontWeight}`}>
                        ${row.jul?.toLocaleString() || '-'}
                      </td>
                      <td className={`border border-gray-300 px-3 text-right ${row.aug < 0 ? 'text-red-600' : 'text-gray-700'} ${fontWeight}`}>
                        ${row.aug?.toLocaleString() || '-'}
                      </td>
                      <td className={`border border-gray-300 px-3 text-right ${row.sep < 0 ? 'text-red-600' : 'text-gray-700'} ${fontWeight}`}>
                        ${row.sep?.toLocaleString() || '-'}
                      </td>
                      <td className={`border border-gray-300 px-3 text-right ${row.oct < 0 ? 'text-red-600' : 'text-blue-700'} ${fontWeight} bg-blue-50`}>
                        ${row.oct?.toLocaleString() || '-'}
                      </td>
                      <td className={`border border-gray-300 px-3 text-right ${row.nov < 0 ? 'text-red-600' : 'text-purple-700'} ${fontWeight} bg-purple-50`}>
                        ${row.nov?.toLocaleString() || '-'}
                      </td>
                      <td className={`border border-gray-300 px-3 text-right ${row.dec < 0 ? 'text-red-600' : 'text-purple-700'} ${fontWeight} bg-purple-50`}>
                        ${row.dec?.toLocaleString() || '-'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* 1-10월 재무상태표 분석 - 전문 컨설팅 스타일 */}
          <div className="mt-8 bg-white rounded-sm shadow-2xl border-t-4 border-slate-900">
            {/* 헤더 */}
            <div className="bg-slate-900 px-8 py-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">경영진 요약 보고서</div>
                  <h3 className="text-2xl font-light text-white tracking-tight">
                    2025년 10월 재무상태표 분석
                  </h3>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-400 mb-1">기준일</div>
                  <div className="text-sm font-semibold text-white">2025.10.31</div>
                </div>
              </div>
            </div>

            {/* 메인 컨텐츠 */}
            <div className="p-8">
              {/* 핵심 재무지표 - 3단 구조 */}
              <div className="mb-8">
                <div className="border-l-4 border-slate-900 pl-4 mb-6">
                  <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">핵심 재무지표</h4>
                  <p className="text-xs text-slate-500 mt-1">재무 건전성 및 유동성 평가 지표</p>
                </div>

                <div className="grid grid-cols-3 gap-6">
                  {/* 자산 구조 */}
                  <div className="border border-slate-200 p-6">
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">자산 구조</div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-baseline border-b border-slate-100 pb-2">
                        <span className="text-xs text-slate-600">자산총계</span>
                        <span className="text-base font-bold text-slate-900">$67,170K</span>
                      </div>
                      <div className="flex justify-between items-baseline border-b border-slate-100 pb-2">
                        <span className="text-xs text-slate-600">유동자산</span>
                        <span className="text-sm font-semibold text-slate-900">$14,797K <span className="text-xs text-slate-500">(22.0%)</span></span>
                      </div>
                      <div className="flex justify-between items-baseline border-b border-slate-100 pb-2 pl-3">
                        <span className="text-xs text-slate-500">∟ 현금</span>
                        <span className="text-xs text-slate-700">$2,842K</span>
                      </div>
                      <div className="flex justify-between items-baseline border-b border-slate-100 pb-2 pl-3">
                        <span className="text-xs text-slate-500">∟ 매출채권</span>
                        <span className="text-xs text-slate-700">$754K</span>
                      </div>
                      <div className="flex justify-between items-baseline border-b border-slate-100 pb-2 pl-3">
                        <span className="text-xs text-slate-500">∟ 재고자산</span>
                        <span className="text-xs text-slate-700">$8,274K</span>
                      </div>
                      <div className="flex justify-between items-baseline pb-2 bg-slate-50 -mx-6 px-6 py-2">
                        <span className="text-xs font-semibold text-slate-700">비유동자산</span>
                        <span className="text-sm font-semibold text-slate-900">$52,373K <span className="text-xs text-slate-500">(78.0%)</span></span>
                      </div>
                      <div className="flex justify-between items-baseline pt-2">
                        <span className="text-xs text-slate-600">전월 대비</span>
                        <span className="text-sm font-bold text-green-600">+$1,424K</span>
                      </div>
                    </div>
                  </div>

                  {/* 부채 구조 */}
                  <div className="border border-slate-200 p-6">
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">부채 구조</div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-baseline border-b border-slate-100 pb-2">
                        <span className="text-xs text-slate-600">부채총계</span>
                        <span className="text-base font-bold text-slate-900">$25,093K</span>
                      </div>
                      <div className="flex justify-between items-baseline border-b border-slate-100 pb-2">
                        <span className="text-xs text-slate-600">유동부채</span>
                        <span className="text-sm text-slate-900">$2,864K <span className="text-xs text-slate-500">(11.4%)</span></span>
                      </div>
                      <div className="flex justify-between items-baseline border-b border-slate-100 pb-2 pl-3">
                        <span className="text-xs text-slate-500">∟ 매입채무</span>
                        <span className="text-xs text-slate-700">$1,859K</span>
                      </div>
                      <div className="flex justify-between items-baseline border-b border-slate-100 pb-2">
                        <span className="text-xs text-slate-600">비유동부채</span>
                        <span className="text-sm font-semibold text-slate-900">$22,229K <span className="text-xs text-slate-500">(88.6%)</span></span>
                      </div>
                      <div className="flex justify-between items-baseline border-b border-slate-100 pb-2 pl-3">
                        <span className="text-xs text-slate-500">∟ 본사차입금</span>
                        <span className="text-xs text-slate-700">$21,007K</span>
                      </div>
                      <div className="flex justify-between items-baseline pt-2 bg-red-50 -mx-6 px-6 py-2">
                        <span className="text-xs font-bold text-slate-700">부채비율</span>
                        <span className="text-base font-bold text-red-700">59.6%</span>
                      </div>
                    </div>
                  </div>

                  {/* 자본 구조 */}
                  <div className="border border-slate-200 p-6">
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">자본 구조</div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-baseline border-b border-slate-100 pb-2">
                        <span className="text-xs text-slate-600">자본금</span>
                        <span className="text-sm font-semibold text-slate-900">$60,672K</span>
                      </div>
                      <div className="flex justify-between items-baseline border-b border-slate-100 pb-2">
                        <span className="text-xs text-slate-600">누적결손금</span>
                        <span className="text-sm text-red-600 font-semibold">-$18,595K</span>
                      </div>
                      <div className="flex justify-between items-baseline pt-3 bg-slate-900 text-white -mx-6 px-6 py-3 mt-4">
                        <span className="text-xs font-bold uppercase tracking-wider">자본총계</span>
                        <span className="text-base font-bold">$42,077K</span>
                      </div>
                      <div className="flex justify-between items-baseline pt-2 bg-green-50 -mx-6 px-6 py-2 mt-3">
                        <span className="text-xs font-bold text-slate-700">자본비율</span>
                        <span className="text-base font-bold text-green-700">62.7%</span>
                      </div>
                      <div className="flex justify-between items-baseline pt-2">
                        <span className="text-xs text-slate-600">전월 대비</span>
                        <span className="text-sm font-bold text-red-600">-$762K</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 핵심 이슈 & 전략적 제언 */}
              <div className="grid grid-cols-2 gap-8 mt-10">
                {/* 핵심 이슈 */}
                <div>
                  <div className="border-l-4 border-red-700 pl-4 mb-6">
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">핵심 이슈</h4>
                    <p className="text-xs text-slate-500 mt-1">재무 건전성 관련 주요 리스크 요인</p>
                  </div>

                  <div className="space-y-4">
                    {/* Issue 1 */}
                    <div className="border-l-2 border-red-600 pl-4 py-2">
                      <div className="flex items-start mb-2">
                        <span className="text-xs font-bold text-red-700 bg-red-50 px-2 py-1 rounded mr-3">01</span>
                        <div className="flex-1">
                          <h5 className="text-sm font-bold text-slate-900 mb-2">재고자산 과다 보유</h5>
                          <div className="text-xs text-slate-700 space-y-1 leading-relaxed">
                            <p>• 재고자산: <span className="font-bold text-slate-900">$8,274K</span> (유동자산의 55.9%)</p>
                            <p>• 전년 동기: <span className="font-bold text-slate-900">$3,822K</span> (YoY +116.5%)</p>
                            <p>• 재고회전율 저하 및 진부화 리스크 증가</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Issue 2 */}
                    <div className="border-l-2 border-orange-600 pl-4 py-2">
                      <div className="flex items-start mb-2">
                        <span className="text-xs font-bold text-orange-700 bg-orange-50 px-2 py-1 rounded mr-3">02</span>
                        <div className="flex-1">
                          <h5 className="text-sm font-bold text-slate-900 mb-2">본사 차입금 급증</h5>
                          <div className="text-xs text-slate-700 space-y-1 leading-relaxed">
                            <p>• 본사 차입금: <span className="font-bold text-slate-900">$21,007K</span> (원금+이자)</p>
                            <p>• 기초 대비: <span className="font-bold text-slate-900">+$10,000K</span> (95.2% 증가)</p>
                            <p>• 이자비용 부담 증가로 수익성 압박</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Issue 3 */}
                    <div className="border-l-2 border-amber-600 pl-4 py-2">
                      <div className="flex items-start mb-2">
                        <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2 py-1 rounded mr-3">03</span>
                        <div className="flex-1">
                          <h5 className="text-sm font-bold text-slate-900 mb-2">누적 결손금 확대</h5>
                          <div className="text-xs text-slate-700 space-y-1 leading-relaxed">
                            <p>• 누적결손금: <span className="font-bold text-slate-900">-$18,595K</span></p>
                            <p>• 자본금 대비: <span className="font-bold text-slate-900">30.6%</span> 잠식</p>
                            <p>• 지속적 적자로 자본 잠식 심화 중</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Issue 4 */}
                    <div className="border-l-2 border-yellow-600 pl-4 py-2">
                      <div className="flex items-start mb-2">
                        <span className="text-xs font-bold text-yellow-700 bg-yellow-50 px-2 py-1 rounded mr-3">04</span>
                        <div className="flex-1">
                          <h5 className="text-sm font-bold text-slate-900 mb-2">운전자본 부담 가중</h5>
                          <div className="text-xs text-slate-700 space-y-1 leading-relaxed">
                            <p>• 운전자본: <span className="font-bold text-slate-900">$7,169K</span></p>
                            <p>• 매출 대비: <span className="font-bold text-slate-900">370%</span> (과다)</p>
                            <p>• 높은 재고 수준으로 현금흐름 압박</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 전략적 제언 */}
                <div>
                  <div className="border-l-4 border-slate-900 pl-4 mb-6">
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">전략적 제언</h4>
                    <p className="text-xs text-slate-500 mt-1">재무 건전성 회복을 위한 실행 계획</p>
                  </div>

                  {/* 제언 내용 */}
                  <div className="space-y-4 mb-6">
                    <div className="border border-slate-200 p-4">
                      <div className="flex items-start mb-2">
                        <div className="w-8 h-8 bg-slate-900 text-white flex items-center justify-center text-xs font-bold mr-3 flex-shrink-0">1</div>
                        <div>
                          <h5 className="text-sm font-bold text-slate-900 mb-2">재고 자산 최적화</h5>
                          <p className="text-xs text-slate-700 leading-relaxed">공격적 재고 청산 전략 실행으로 재고자산을 매출액의 150% 수준($3,000K)으로 축소하여 현금흐름 개선</p>
                        </div>
                      </div>
                    </div>

                    <div className="border border-slate-200 p-4">
                      <div className="flex items-start mb-2">
                        <div className="w-8 h-8 bg-slate-900 text-white flex items-center justify-center text-xs font-bold mr-3 flex-shrink-0">2</div>
                        <div>
                          <h5 className="text-sm font-bold text-slate-900 mb-2">차입금 상환 계획 수립</h5>
                          <p className="text-xs text-slate-700 leading-relaxed">영업이익 개선을 통한 현금창출력 확보 및 단계적 본사 차입금 상환으로 이자비용 부담 경감</p>
                        </div>
                      </div>
                    </div>

                    <div className="border border-slate-200 p-4">
                      <div className="flex items-start mb-2">
                        <div className="w-8 h-8 bg-slate-900 text-white flex items-center justify-center text-xs font-bold mr-3 flex-shrink-0">3</div>
                        <div>
                          <h5 className="text-sm font-bold text-slate-900 mb-2">수익성 회복을 통한 자본 확충</h5>
                          <p className="text-xs text-slate-700 leading-relaxed">흑자 전환 및 지속적 이익 창출로 누적결손금 해소 및 자본 건전성 회복</p>
                        </div>
                      </div>
                    </div>

                    <div className="border border-slate-200 p-4">
                      <div className="flex items-start mb-2">
                        <div className="w-8 h-8 bg-slate-900 text-white flex items-center justify-center text-xs font-bold mr-3 flex-shrink-0">4</div>
                        <div>
                          <h5 className="text-sm font-bold text-slate-900 mb-2">운전자본 효율성 제고</h5>
                          <p className="text-xs text-slate-700 leading-relaxed">매출채권 회수 기간 단축 및 매입채무 지급 조건 개선으로 운전자본 소요 최소화</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 경영진 관점 */}
                  <div className="bg-slate-900 text-white p-6 mt-6">
                    <div className="flex items-start mb-3">
                      <div className="w-1 h-full bg-white mr-4"></div>
                      <div>
                        <h5 className="text-xs font-bold uppercase tracking-wider mb-2">경영진 관점</h5>
                        <p className="text-xs leading-relaxed text-slate-200">
                          10월 말 재무상태는 <span className="font-bold text-white">$67,170K의 자산</span>과 <span className="font-bold text-white">$42,077K의 자본</span>을 보유하고 있으나, 
                          재고자산 $8,274K(전년 대비 +116%)와 본사 차입금 $21,007K(+95%)가 재무 건전성을 위협하고 있습니다. 
                          <span className="font-bold text-white">누적결손금 $18,595K</span>는 자본금의 30.6%를 잠식하고 있어 조속한 수익성 회복이 필수적입니다. 
                          <span className="font-bold text-white">재고 청산을 통한 현금 확보와 영업흑자 전환이 최우선 과제입니다.</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 운전자본 분석 - 컨설팅 스타일 */}
          <div className="mt-8 bg-white rounded-sm shadow-2xl border-t-4 border-slate-900">
            {/* 헤더 */}
            <div className="bg-slate-900 px-8 py-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">재무 효율성 분석</div>
                  <h3 className="text-2xl font-light text-white tracking-tight">
                    운전자본 분석
                  </h3>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-400 mb-1">분석 기준</div>
                  <div className="text-sm font-semibold text-white">매출채권 + 재고자산 - 매입채무</div>
                </div>
              </div>
            </div>

            {/* 메인 컨텐츠 */}
            <div className="p-8">
              {/* 핵심 지표 - 3단 구조 */}
              <div className="mb-8">
                <div className="border-l-4 border-slate-900 pl-4 mb-6">
                  <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">핵심 지표</h4>
                  <p className="text-xs text-slate-500 mt-1">운전자본 구성요소 및 변동 추이</p>
                </div>

                <div className="grid grid-cols-3 gap-6">
                  {/* 10월 현황 */}
                  <div className="border border-slate-200 p-6">
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">10월 현황</div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-baseline border-b border-slate-100 pb-2">
                        <span className="text-xs text-slate-600">매출채권</span>
                        <span className="text-sm font-semibold text-slate-900">$754K</span>
                      </div>
                      <div className="flex justify-between items-baseline border-b border-slate-100 pb-2">
                        <span className="text-xs text-slate-600">재고자산</span>
                        <span className="text-sm font-semibold text-slate-900">$8,274K</span>
                      </div>
                      <div className="flex justify-between items-baseline border-b border-slate-100 pb-2">
                        <span className="text-xs text-slate-600">매입채무</span>
                        <span className="text-sm font-semibold text-slate-900">$1,859K</span>
                      </div>
                      <div className="flex justify-between items-baseline pt-2 bg-slate-50 -mx-6 px-6 py-2">
                        <span className="text-xs font-bold text-slate-700">운전자본</span>
                        <span className="text-base font-bold text-slate-900">$7,169K</span>
                      </div>
                      <div className="flex justify-between items-baseline pt-2">
                        <span className="text-xs text-slate-600">전월 대비</span>
                        <span className="text-sm font-bold text-green-600">-$205K</span>
                      </div>
                    </div>
                  </div>

                  {/* 주요 변동 */}
                  <div className="border border-slate-200 p-6">
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">주요 변동</div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-baseline border-b border-slate-100 pb-2">
                        <span className="text-xs text-slate-600">8월 피크</span>
                        <span className="text-sm font-semibold text-amber-900">$7,110K</span>
                      </div>
                      <div className="flex justify-between items-baseline border-b border-slate-100 pb-2">
                        <span className="text-xs text-slate-600">재고 주요인</span>
                        <span className="text-sm text-slate-700">$8,718K</span>
                      </div>
                      <div className="flex justify-between items-baseline border-b border-slate-100 pb-2">
                        <span className="text-xs text-slate-600">10월 감소</span>
                        <span className="text-sm font-semibold text-green-700">-$205K</span>
                      </div>
                      <div className="flex justify-between items-baseline border-b border-slate-100 pb-2">
                        <span className="text-xs text-slate-600">12월 예상</span>
                        <span className="text-sm font-semibold text-slate-900">$5,658K</span>
                      </div>
                      <div className="flex justify-between items-baseline pt-2 bg-green-50 -mx-6 px-6 py-2">
                        <span className="text-xs font-bold text-slate-700">개선 목표</span>
                        <span className="text-base font-bold text-green-700">-$1,511K</span>
                      </div>
                    </div>
                  </div>

                  {/* 효율성 지표 */}
                  <div className="border border-slate-200 p-6">
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">효율성 지표</div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-baseline border-b border-slate-100 pb-2">
                        <span className="text-xs text-slate-600">매출 대비 비율</span>
                        <span className="text-sm font-semibold text-red-700">370%</span>
                      </div>
                      <div className="flex justify-between items-baseline border-b border-slate-100 pb-2">
                        <span className="text-xs text-slate-600">전년 동기</span>
                        <span className="text-sm text-slate-700">187%</span>
                      </div>
                      <div className="flex justify-between items-baseline border-b border-slate-100 pb-2">
                        <span className="text-xs text-slate-600">악화 폭</span>
                        <span className="text-sm font-semibold text-red-700">+183%p</span>
                      </div>
                      <div className="flex justify-between items-baseline border-b border-slate-100 pb-2">
                        <span className="text-xs text-slate-600">목표 수준</span>
                        <span className="text-sm font-semibold text-blue-700">150%</span>
                      </div>
                      <div className="flex justify-between items-baseline pt-2 bg-slate-900 text-white -mx-6 px-6 py-3 mt-4">
                        <span className="text-xs font-bold uppercase tracking-wider">개선 필요</span>
                        <span className="text-base font-bold">-220%p</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* 월별 추이 테이블 */}
              <div className="mb-8">
                <div className="border-l-4 border-slate-900 pl-4 mb-4">
                  <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">월별 추이</h4>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-100 h-10">
                        <th className="border border-slate-300 px-2 text-left font-semibold text-slate-800">구분</th>
                        <th className="border border-slate-300 px-2 text-center font-semibold text-slate-800">1월</th>
                        <th className="border border-slate-300 px-2 text-center font-semibold text-slate-800">2월</th>
                        <th className="border border-slate-300 px-2 text-center font-semibold text-slate-800">3월</th>
                        <th className="border border-slate-300 px-2 text-center font-semibold text-slate-800">4월</th>
                        <th className="border border-slate-300 px-2 text-center font-semibold text-slate-800">5월</th>
                        <th className="border border-slate-300 px-2 text-center font-semibold text-slate-800">6월</th>
                        <th className="border border-slate-300 px-2 text-center font-semibold text-slate-800">7월</th>
                        <th className="border border-slate-300 px-2 text-center font-semibold text-slate-800">8월</th>
                        <th className="border border-slate-300 px-2 text-center font-semibold text-slate-800">9월</th>
                        <th className="border border-slate-300 px-2 text-center font-semibold text-slate-800 bg-blue-50">10월</th>
                        <th className="border border-slate-300 px-2 text-center font-semibold text-slate-800 bg-purple-50">11월</th>
                        <th className="border border-slate-300 px-2 text-center font-semibold text-slate-800 bg-purple-50">12월</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="bg-white h-10">
                        <td className="border border-slate-300 px-2 font-semibold text-slate-700">매출채권</td>
                        <td className="border border-slate-300 px-2 text-right text-gray-600">1,332</td>
                        <td className="border border-slate-300 px-2 text-right text-gray-600">1,420</td>
                        <td className="border border-slate-300 px-2 text-right text-gray-600">855</td>
                        <td className="border border-slate-300 px-2 text-right text-gray-600">990</td>
                        <td className="border border-slate-300 px-2 text-right text-gray-600">1,003</td>
                        <td className="border border-slate-300 px-2 text-right text-gray-600">815</td>
                        <td className="border border-slate-300 px-2 text-right text-gray-600">798</td>
                        <td className="border border-slate-300 px-2 text-right text-gray-600">1,019</td>
                        <td className="border border-slate-300 px-2 text-right text-gray-600">828</td>
                        <td className="border border-slate-300 px-2 text-right text-blue-700 bg-blue-50">754</td>
                        <td className="border border-slate-300 px-2 text-right text-purple-700 bg-purple-50">754</td>
                        <td className="border border-slate-300 px-2 text-right text-purple-700 bg-purple-50">754</td>
                      </tr>
                      <tr className="bg-gray-50 h-10">
                        <td className="border border-slate-300 px-2 font-semibold text-slate-700">재고자산</td>
                        <td className="border border-slate-300 px-2 text-right text-gray-600">4,467</td>
                        <td className="border border-slate-300 px-2 text-right text-gray-600">6,632</td>
                        <td className="border border-slate-300 px-2 text-right text-gray-600">6,708</td>
                        <td className="border border-slate-300 px-2 text-right text-gray-600">6,850</td>
                        <td className="border border-slate-300 px-2 text-right text-gray-600">6,368</td>
                        <td className="border border-slate-300 px-2 text-right text-gray-600">6,016</td>
                        <td className="border border-slate-300 px-2 text-right text-gray-600">6,992</td>
                        <td className="border border-slate-300 px-2 text-right text-gray-600">8,718</td>
                        <td className="border border-slate-300 px-2 text-right text-gray-600">9,216</td>
                        <td className="border border-slate-300 px-2 text-right text-blue-700 bg-blue-50">8,274</td>
                        <td className="border border-slate-300 px-2 text-right text-purple-700 bg-purple-50">7,349</td>
                        <td className="border border-slate-300 px-2 text-right text-purple-700 bg-purple-50">6,383</td>
                      </tr>
                      <tr className="bg-white h-10">
                        <td className="border border-slate-300 px-2 font-semibold text-slate-700">매입채무</td>
                        <td className="border border-slate-300 px-2 text-right text-gray-600">3,624</td>
                        <td className="border border-slate-300 px-2 text-right text-gray-600">3,822</td>
                        <td className="border border-slate-300 px-2 text-right text-gray-600">2,157</td>
                        <td className="border border-slate-300 px-2 text-right text-gray-600">2,086</td>
                        <td className="border border-slate-300 px-2 text-right text-gray-600">2,617</td>
                        <td className="border border-slate-300 px-2 text-right text-gray-600">2,694</td>
                        <td className="border border-slate-300 px-2 text-right text-gray-600">3,639</td>
                        <td className="border border-slate-300 px-2 text-right text-gray-600">2,627</td>
                        <td className="border border-slate-300 px-2 text-right text-gray-600">2,670</td>
                        <td className="border border-slate-300 px-2 text-right text-blue-700 bg-blue-50">1,859</td>
                        <td className="border border-slate-300 px-2 text-right text-purple-700 bg-purple-50">1,207</td>
                        <td className="border border-slate-300 px-2 text-right text-purple-700 bg-purple-50">1,479</td>
                      </tr>
                      <tr className="bg-slate-100 font-bold h-10">
                        <td className="border border-slate-300 px-2 text-slate-800">운전자본</td>
                        <td className="border border-slate-300 px-2 text-right text-slate-800">2,175</td>
                        <td className="border border-slate-300 px-2 text-right text-slate-800">4,230</td>
                        <td className="border border-slate-300 px-2 text-right text-slate-800">5,406</td>
                        <td className="border border-slate-300 px-2 text-right text-slate-800">5,754</td>
                        <td className="border border-slate-300 px-2 text-right text-slate-800">4,754</td>
                        <td className="border border-slate-300 px-2 text-right text-slate-800">4,137</td>
                        <td className="border border-slate-300 px-2 text-right text-slate-800">4,151</td>
                        <td className="border border-slate-300 px-2 text-right text-slate-800">7,110</td>
                        <td className="border border-slate-300 px-2 text-right text-slate-800">7,374</td>
                        <td className="border border-slate-300 px-2 text-right text-blue-800 bg-blue-50">7,169</td>
                        <td className="border border-slate-300 px-2 text-right text-purple-800 bg-purple-50">6,896</td>
                        <td className="border border-slate-300 px-2 text-right text-purple-800 bg-purple-50">5,658</td>
                      </tr>
                      <tr className="bg-gray-50 h-10">
                        <td className="border border-slate-300 px-2 font-semibold text-slate-700">전월대비 증감</td>
                        <td className="border border-slate-300 px-2 text-right text-gray-500">-</td>
                        <td className="border border-slate-300 px-2 text-right text-rose-600">+2,055</td>
                        <td className="border border-slate-300 px-2 text-right text-rose-600">+1,176</td>
                        <td className="border border-slate-300 px-2 text-right text-rose-600">+348</td>
                        <td className="border border-slate-300 px-2 text-right text-emerald-600">-1,000</td>
                        <td className="border border-slate-300 px-2 text-right text-emerald-600">-617</td>
                        <td className="border border-slate-300 px-2 text-right text-rose-600">+14</td>
                        <td className="border border-slate-300 px-2 text-right text-rose-600">+2,959</td>
                        <td className="border border-slate-300 px-2 text-right text-rose-600">+264</td>
                        <td className="border border-slate-300 px-2 text-right text-emerald-600 bg-blue-50">-205</td>
                        <td className="border border-slate-300 px-2 text-right text-emerald-600 bg-purple-50">-273</td>
                        <td className="border border-slate-300 px-2 text-right text-emerald-600 bg-purple-50">-1,238</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 경영진 관점 */}
              <div className="bg-slate-900 text-white p-6">
                <div className="flex items-start mb-3">
                  <div className="w-1 h-full bg-white mr-4"></div>
                  <div>
                    <h5 className="text-xs font-bold uppercase tracking-wider mb-2">경영진 관점</h5>
                    <p className="text-xs leading-relaxed text-slate-200">
                      10월 운전자본 <span className="font-bold text-white">$7,169K</span>는 매출 대비 <span className="font-bold text-white">370%</span>로 
                      전년 187% 대비 크게 악화되었습니다. 주요 원인은 <span className="font-bold text-white">재고자산 $8,274K</span>로, 
                      전년 대비 116% 급증한 수준입니다. 8월 피크 <span className="font-bold text-white">$7,110K</span> 대비 소폭 개선되었으나 
                      여전히 높은 수준으로, <span className="font-bold text-white">목표 수준 150% 달성을 위해 운전자본을 $3,000K 이하로 
                      축소해야 합니다.</span> 12월까지 25SS 재고 집중 소진과 매출채권 회수 강화로 
                      <span className="font-bold text-white">운전자본 $5,658K 달성이 필수적입니다.</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 현금흐름표 탭 */}
      {activeTab === 'cash-flow' && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">현금흐름표 (K USD)</h2>
            <button
              onClick={() => {
                const allExpanded = Object.values(cashFlowToggles).every(v => v);
                setCashFlowToggles({
                  operating: !allExpanded,
                  financing: !allExpanded
                });
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors text-sm font-semibold"
            >
              <span>{Object.values(cashFlowToggles).every(v => v) ? '전체 접기' : '전체 펼치기'}</span>
              {Object.values(cashFlowToggles).every(v => v) ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="bg-gradient-to-r from-slate-700 to-slate-600 text-white h-10">
                  <th className="border border-slate-400 px-3 text-left font-semibold sticky left-0 bg-slate-700 z-10">구분</th>
                  <th className="border border-slate-400 px-3 text-center font-semibold">Jan-25A</th>
                  <th className="border border-slate-400 px-3 text-center font-semibold">Feb-25A</th>
                  <th className="border border-slate-400 px-3 text-center font-semibold">Mar-25A</th>
                  <th className="border border-slate-400 px-3 text-center font-semibold">Apr-25A</th>
                  <th className="border border-slate-400 px-3 text-center font-semibold">May-25A</th>
                  <th className="border border-slate-400 px-3 text-center font-semibold">Jun-25A</th>
                  <th className="border border-slate-400 px-3 text-center font-semibold">Jul-25A</th>
                  <th className="border border-slate-400 px-3 text-center font-semibold">Aug-25A</th>
                  <th className="border border-slate-400 px-3 text-center font-semibold">Sep-25A</th>
                  <th className="border border-slate-400 px-3 text-center font-semibold bg-blue-800">Oct-25A</th>
                  <th className="border border-slate-400 px-3 text-center font-semibold bg-purple-800">Nov-25F</th>
                  <th className="border border-slate-400 px-3 text-center font-semibold bg-purple-800">Dec-25F</th>
                  <th className="border border-slate-400 px-3 text-center font-semibold bg-emerald-800">Total</th>
                </tr>
              </thead>
              <tbody>
                {cashFlowData.map((row, idx) => {
                  if (row.parentToggle && !cashFlowToggles[row.parentToggle]) {
                    return null;
                  }

                  const bgColor = row.isHeader 
                    ? row.highlight === 'blue' 
                      ? 'bg-blue-50'
                      : row.highlight === 'green'
                      ? 'bg-green-50'
                      : 'bg-gray-100'
                    : idx % 2 === 0 ? 'bg-white' : 'bg-gray-50';
                  
                  const fontWeight = row.isHeader ? 'font-bold' : 'font-normal';
                  const paddingLeft = row.indent ? `pl-${row.indent * 4 + 3}` : 'pl-3';
                  
                  return (
                    <tr key={idx} className={`${bgColor} hover:bg-blue-50 transition-colors h-10`}>
                      <td className={`border border-gray-300 ${paddingLeft} text-gray-800 ${fontWeight} sticky left-0 ${bgColor} z-10`}>
                        <div className="flex items-center justify-between">
                          <span>{row.category}</span>
                          {row.toggleKey && (
                            <button
                              onClick={() => toggleCashFlow(row.toggleKey)}
                              className="ml-2 p-1 hover:bg-gray-200 rounded transition-colors"
                            >
                              {cashFlowToggles[row.toggleKey] ? (
                                <ChevronDown className="w-4 h-4 text-gray-600" />
                              ) : (
                                <ChevronRight className="w-4 h-4 text-gray-600" />
                              )}
                            </button>
                          )}
                        </div>
                      </td>
                      <td className={`border border-gray-300 px-3 text-right ${row.jan < 0 ? 'text-red-600' : 'text-gray-700'} ${fontWeight}`}>
                        ${row.jan?.toLocaleString() || '-'}
                      </td>
                      <td className={`border border-gray-300 px-3 text-right ${row.feb < 0 ? 'text-red-600' : 'text-gray-700'} ${fontWeight}`}>
                        ${row.feb?.toLocaleString() || '-'}
                      </td>
                      <td className={`border border-gray-300 px-3 text-right ${row.mar < 0 ? 'text-red-600' : 'text-gray-700'} ${fontWeight}`}>
                        ${row.mar?.toLocaleString() || '-'}
                      </td>
                      <td className={`border border-gray-300 px-3 text-right ${row.apr < 0 ? 'text-red-600' : 'text-gray-700'} ${fontWeight}`}>
                        ${row.apr?.toLocaleString() || '-'}
                      </td>
                      <td className={`border border-gray-300 px-3 text-right ${row.may < 0 ? 'text-red-600' : 'text-gray-700'} ${fontWeight}`}>
                        ${row.may?.toLocaleString() || '-'}
                      </td>
                      <td className={`border border-gray-300 px-3 text-right ${row.jun < 0 ? 'text-red-600' : 'text-gray-700'} ${fontWeight}`}>
                        ${row.jun?.toLocaleString() || '-'}
                      </td>
                      <td className={`border border-gray-300 px-3 text-right ${row.jul < 0 ? 'text-red-600' : 'text-gray-700'} ${fontWeight}`}>
                        ${row.jul?.toLocaleString() || '-'}
                      </td>
                      <td className={`border border-gray-300 px-3 text-right ${row.aug < 0 ? 'text-red-600' : 'text-gray-700'} ${fontWeight}`}>
                        ${row.aug?.toLocaleString() || '-'}
                      </td>
                      <td className={`border border-gray-300 px-3 text-right ${row.sep < 0 ? 'text-red-600' : 'text-gray-700'} ${fontWeight}`}>
                        ${row.sep?.toLocaleString() || '-'}
                      </td>
                      <td className={`border border-gray-300 px-3 text-right ${row.oct < 0 ? 'text-red-600' : 'text-blue-700'} ${fontWeight} bg-blue-50`}>
                        ${row.oct?.toLocaleString() || '-'}
                      </td>
                      <td className={`border border-gray-300 px-3 text-right ${row.nov < 0 ? 'text-red-600' : 'text-purple-700'} ${fontWeight} bg-purple-50`}>
                        ${row.nov?.toLocaleString() || '-'}
                      </td>
                      <td className={`border border-gray-300 px-3 text-right ${row.dec < 0 ? 'text-red-600' : 'text-purple-700'} ${fontWeight} bg-purple-50`}>
                        ${row.dec?.toLocaleString() || '-'}
                      </td>
                      <td className={`border border-gray-300 px-3 text-right ${row.total < 0 ? 'text-red-600' : 'text-emerald-700'} ${fontWeight} bg-emerald-50`}>
                        ${row.total?.toLocaleString() || '-'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* 1-10월 현금흐름표 분석 - 컨설팅 스타일 */}
          <div className="mt-8 bg-white rounded-sm shadow-2xl border-t-4 border-slate-900">
            {/* 헤더 */}
            <div className="bg-slate-900 px-8 py-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">경영진 요약 보고서</div>
                  <h3 className="text-2xl font-light text-white tracking-tight">
                    2025년 1-10월 현금흐름 분석
                  </h3>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-400 mb-1">보고 기간</div>
                  <div className="text-sm font-semibold text-white">2025.01 - 2025.10</div>
                </div>
              </div>
            </div>

            {/* 메인 컨텐츠 */}
            <div className="p-8">
              {/* 핵심 이슈 & 전략적 제언 */}
              <div className="grid grid-cols-2 gap-8">
                {/* 핵심 이슈 */}
                <div>
                  <div className="border-l-4 border-red-700 pl-4 mb-6">
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">핵심 이슈</h4>
                    <p className="text-xs text-slate-500 mt-1">현금흐름 악화 주요 원인</p>
                  </div>

                  <div className="space-y-4">
                    {/* Issue 1 */}
                    <div className="border-l-2 border-red-600 pl-4 py-2">
                      <div className="flex items-start mb-2">
                        <span className="text-xs font-bold text-red-700 bg-red-50 px-2 py-1 rounded mr-3">01</span>
                        <div className="flex-1">
                          <h5 className="text-sm font-bold text-slate-900 mb-2">영업활동 현금흐름 적자</h5>
                          <div className="text-xs text-slate-700 space-y-1 leading-relaxed">
                            <p>• YTD 영업활동 현금흐름: <span className="font-bold text-slate-900">-$10,404K</span></p>
                            <p>• 10월 단월: <span className="font-bold text-slate-900">-$504K</span> 적자 지속</p>
                            <p>• 지속적 영업손실로 현금 유출 구조</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Issue 2 */}
                    <div className="border-l-2 border-orange-600 pl-4 py-2">
                      <div className="flex items-start mb-2">
                        <span className="text-xs font-bold text-orange-700 bg-orange-50 px-2 py-1 rounded mr-3">02</span>
                        <div className="flex-1">
                          <h5 className="text-sm font-bold text-slate-900 mb-2">재고자산 급증</h5>
                          <div className="text-xs text-slate-700 space-y-1 leading-relaxed">
                            <p>• 재고자산 증가: <span className="font-bold text-slate-900">-$3,060K</span> 현금 소진</p>
                            <p>• 전년 대비 116% 증가한 재고 수준</p>
                            <p>• 운전자본 부담으로 현금흐름 압박</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Issue 3 */}
                    <div className="border-l-2 border-amber-600 pl-4 py-2">
                      <div className="flex items-start mb-2">
                        <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2 py-1 rounded mr-3">03</span>
                        <div className="flex-1">
                          <h5 className="text-sm font-bold text-slate-900 mb-2">JVA 법률비용 부담</h5>
                          <div className="text-xs text-slate-700 space-y-1 leading-relaxed">
                            <p>• 누적 법률비용: <span className="font-bold text-slate-900">-$4,532K</span></p>
                            <p>• 9월 일부 환급 +$359K</p>
                            <p>• 비영업 현금 유출의 주요 원인</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Issue 4 */}
                    <div className="border-l-2 border-yellow-600 pl-4 py-2">
                      <div className="flex items-start mb-2">
                        <span className="text-xs font-bold text-yellow-700 bg-yellow-50 px-2 py-1 rounded mr-3">04</span>
                        <div className="flex-1">
                          <h5 className="text-sm font-bold text-slate-900 mb-2">본사 차입금 의존</h5>
                          <div className="text-xs text-slate-700 space-y-1 leading-relaxed">
                            <p>• YTD 차입: <span className="font-bold text-slate-900">$9,500K</span></p>
                            <p>• 10월 단월 $3,000K 추가 차입</p>
                            <p>• 영업활동 적자 보전을 위한 외부자금 의존</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 전략적 제언 */}
                <div>
                  <div className="border-l-4 border-slate-900 pl-4 mb-6">
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">전략적 제언</h4>
                    <p className="text-xs text-slate-500 mt-1">현금흐름 개선을 위한 실행 계획</p>
                  </div>

                  {/* 제언 내용 */}
                  <div className="space-y-4 mb-6">
                    <div className="border border-slate-200 p-4">
                      <div className="flex items-start mb-2">
                        <div className="w-8 h-8 bg-slate-900 text-white flex items-center justify-center text-xs font-bold mr-3 flex-shrink-0">1</div>
                        <div>
                          <h5 className="text-sm font-bold text-slate-900 mb-2">영업 흑자 전환</h5>
                          <p className="text-xs text-slate-700 leading-relaxed">매출 증대 및 비용 절감으로 영업이익 흑자 달성, 영업활동 현금창출력 확보</p>
                        </div>
                      </div>
                    </div>

                    <div className="border border-slate-200 p-4">
                      <div className="flex items-start mb-2">
                        <div className="w-8 h-8 bg-slate-900 text-white flex items-center justify-center text-xs font-bold mr-3 flex-shrink-0">2</div>
                        <div>
                          <h5 className="text-sm font-bold text-slate-900 mb-2">재고 청산 가속화</h5>
                          <p className="text-xs text-slate-700 leading-relaxed">25SS/과시즌 재고 공격적 소진으로 현금 회수 및 운전자본 축소</p>
                        </div>
                      </div>
                    </div>

                    <div className="border border-slate-200 p-4">
                      <div className="flex items-start mb-2">
                        <div className="w-8 h-8 bg-slate-900 text-white flex items-center justify-center text-xs font-bold mr-3 flex-shrink-0">3</div>
                        <div>
                          <h5 className="text-sm font-bold text-slate-900 mb-2">차입금 상환 계획</h5>
                          <p className="text-xs text-slate-700 leading-relaxed">영업현금흐름 개선 시 단계적 본사 차입금 상환으로 이자부담 경감</p>
                        </div>
                      </div>
                    </div>

                    <div className="border border-slate-200 p-4">
                      <div className="flex items-start mb-2">
                        <div className="w-8 h-8 bg-slate-900 text-white flex items-center justify-center text-xs font-bold mr-3 flex-shrink-0">4</div>
                        <div>
                          <h5 className="text-sm font-bold text-slate-900 mb-2">운전자본 효율화</h5>
                          <p className="text-xs text-slate-700 leading-relaxed">매출채권 회수 강화 및 매입채무 조건 개선으로 현금순환주기 단축</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 경영진 관점 */}
                  <div className="bg-slate-900 text-white p-6 mt-6">
                    <div className="flex items-start mb-3">
                      <div className="w-1 h-full bg-white mr-4"></div>
                      <div>
                        <h5 className="text-xs font-bold uppercase tracking-wider mb-2">경영진 관점</h5>
                        <p className="text-xs leading-relaxed text-slate-200">
                          YTD 영업활동 현금흐름은 <span className="font-bold text-white">-$10,404K</span>의 큰 폭 적자를 기록하고 있으며, 
                          이는 영업손실 <span className="font-bold text-white">-$2,008K</span>, 재고증가 <span className="font-bold text-white">-$3,060K</span>, 
                          JVA법률비용 <span className="font-bold text-white">-$4,532K</span>가 주요 원인입니다. 
                          영업활동 적자를 보전하기 위해 <span className="font-bold text-white">본사 차입금 $9,500K</span>에 의존하고 있어 
                          재무 건전성이 악화되고 있습니다. <span className="font-bold text-white">영업흑자 전환과 재고 청산을 통한 
                          현금창출력 확보가 최우선 과제입니다.</span> 10월 말 현금 <span className="font-bold text-white">$2,842K</span>는 
                          10월 차입 $3,000K로 확보된 수준이며, 지속적 차입 없이는 운영이 어려운 상황입니다.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 영업비 분석 탭 */}
      {activeTab === 'operating-expense' && (
        <div className="bg-white rounded-sm shadow-lg p-8 border-t-4 border-slate-900">
          {/* 헤더 섹션 */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="flex items-center mb-2">
                  <div className="w-1 h-8 bg-slate-900 mr-3"></div>
                  <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                    STO 영업비 분석
                  </h2>
                </div>
                <p className="text-xs text-slate-600 ml-4 pl-3">
                  {expensePeriodType === 'YTD' ? '24년 1-10월 vs 25년 1-10월 비교 분석' : '24년 10월 vs 25년 10월 비교 분석'} 
                  <span className="ml-2 px-2 py-0.5 bg-slate-100 text-slate-700 rounded text-xs font-semibold border border-slate-300">단위: K USD</span>
                </p>
              </div>
              
              {/* YTD/당월 토글 버튼 */}
              <div className="flex gap-1 bg-slate-100 p-1 rounded border border-slate-300">
                <button
                  onClick={() => setExpensePeriodType('YTD')}
                  className={`px-6 py-2 rounded font-semibold transition-all text-xs uppercase tracking-wider ${
                    expensePeriodType === 'YTD'
                      ? 'bg-slate-900 text-white'
                      : 'bg-transparent text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  YTD (1-10월)
                </button>
                <button
                  onClick={() => setExpensePeriodType('당월')}
                  className={`px-6 py-2 rounded font-semibold transition-all text-xs uppercase tracking-wider ${
                    expensePeriodType === '당월'
                      ? 'bg-slate-900 text-white'
                      : 'bg-transparent text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  당월 (10월)
                </button>
              </div>
            </div>
            
            {/* 요약 통계 카드 */}
            <div className="grid grid-cols-4 gap-4 mt-6">
              <div className="border border-slate-200 p-4 bg-white">
                <div className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-3">총 영업비</div>
                <div className="space-y-2">
                  <div className="flex justify-between items-baseline pb-2 border-b border-slate-100">
                    <span className="text-xs text-slate-600">금액</span>
                    <span className="text-2xl font-bold text-slate-900">
                      {expensePeriodType === 'YTD' ? '$5,993K' : '$643K'}
                    </span>
                  </div>
                  <div className="flex justify-between items-baseline pt-1">
                    <span className="text-xs text-slate-600">YOY</span>
                    <span className={`text-sm font-bold ${expensePeriodType === 'YTD' ? 'text-red-600' : 'text-green-600'}`}>
                      {expensePeriodType === 'YTD' ? '112%' : '97%'}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="border border-slate-200 p-4 bg-white">
                <div className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-3">인건비 비중</div>
                <div className="space-y-2">
                  <div className="flex justify-between items-baseline pb-2 border-b border-slate-100">
                    <span className="text-xs text-slate-600">비율</span>
                    <span className="text-2xl font-bold text-slate-900">
                      {expensePeriodType === 'YTD' ? '57.9%' : '56.1%'}
                    </span>
                  </div>
                  <div className="flex justify-between items-baseline pt-1">
                    <span className="text-xs text-slate-600">기준</span>
                    <span className="text-xs font-semibold text-slate-700">전체 비용 중</span>
                  </div>
                </div>
              </div>
              
              <div className="border border-slate-200 p-4 bg-white">
                <div className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-3">인당 영업비</div>
                <div className="space-y-2">
                  <div className="flex justify-between items-baseline pb-2 border-b border-slate-100">
                    <span className="text-xs text-slate-600">금액</span>
                    <span className="text-2xl font-bold text-slate-900">
                      {expensePeriodType === 'YTD' ? '$231K' : '$24.7K'}
                    </span>
                  </div>
                  <div className="flex justify-between items-baseline pt-1">
                    <span className="text-xs text-slate-600">기준</span>
                    <span className="text-xs font-semibold text-slate-700">
                      {expensePeriodType === 'YTD' ? '26명 연간' : '26명 월간'}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="border border-slate-200 p-4 bg-white">
                <div className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-3">효율성 지표</div>
                <div className="space-y-2">
                  <div className="flex justify-between items-baseline pb-2 border-b border-slate-100">
                    <span className="text-xs text-slate-600">비율</span>
                    <span className="text-2xl font-bold text-slate-900">
                      {expensePeriodType === 'YTD' ? '36.8%' : '33.2%'}
                    </span>
                  </div>
                  <div className="flex justify-between items-baseline pt-1">
                    <span className="text-xs text-slate-600">기준</span>
                    <span className="text-xs font-semibold text-slate-700">매출 대비</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 상단 2개 차트 영역 */}
          <div className="grid grid-cols-2 gap-6 mb-8">
            {/* 계정별 비용 차트 */}
            <div className="border border-slate-200 p-6 bg-white">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-200">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                  계정별 비용 비교
                </h3>
                <div className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider border border-slate-300">
                  {expensePeriodType === 'YTD' ? 'YTD 분석' : '10월 분석'}
                </div>
              </div>
              <ResponsiveContainer width="100%" height={420}>
                <BarChart 
                  data={expensePeriodType === 'YTD' ? [
                    { name: '인건비', '24년': 3414, '25년': 3472 },
                    { name: '광고선전비', '24년': 492, '25년': 817 },
                    { name: '지급수수료', '24년': 845, '25년': 1031 },
                    { name: '식대/출장비', '24년': 99, '25년': 56 },
                    { name: '사무실임차료', '24년': 246, '25년': 247 },
                    { name: '샘플/개발비', '24년': 145, '25년': 147 },
                    { name: '감가상각비', '24년': 39, '25년': 38 },
                    { name: '기타비용', '24년': 69, '25년': 185 }
                  ] : [
                    { name: '인건비', '24년': 422, '25년': 361 },
                    { name: '광고선전비', '24년': 71, '25년': 62 },
                    { name: '지급수수료', '24년': 108, '25년': 121 },
                    { name: '식대/출장비', '24년': 4, '25년': 2 },
                    { name: '사무실임차료', '24년': 25, '25년': 25 },
                    { name: '샘플/개발비', '24년': 17, '25년': 57 },
                    { name: '감가상각비', '24년': 4, '25년': 4 },
                    { name: '기타비용', '24년': 14, '25년': 12 }
                  ]} 
                  margin={{ top: 20, right: 30, left: 60, bottom: 50 }}
                  barGap={4}
                  barSize={45}
                  onClick={(data) => {
                    if (data && data.activeLabel) {
                      setSelectedCategory(selectedCategory === data.activeLabel ? null : data.activeLabel);
                    }
                  }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis 
                    dataKey="name" 
                    angle={-45} 
                    textAnchor="end" 
                    height={75} 
                    tick={{ fontSize: 12, fill: '#374151', fontWeight: 500 }}
                    stroke="#9ca3af"
                  />
                  <YAxis 
                    tick={{ fontSize: 12, fill: '#374151' }}
                    stroke="#9ca3af"
                    label={{ value: 'K USD', angle: -90, position: 'insideLeft', style: { fontSize: 12, fill: '#6b7280' } }}
                  />
                  <Tooltip 
                    formatter={(value) => `${value.toLocaleString()}K`}
                    contentStyle={{ 
                      backgroundColor: "white", 
                      border: "2px solid #3B82F6", 
                      borderRadius: "8px", 
                      fontSize: "13px",
                      fontWeight: "600",
                      boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
                    }}
                    cursor={{ fill: 'rgba(59, 130, 246, 0.1)' }}
                  />
                  <Legend 
                    wrapperStyle={{ 
                      paddingTop: '20px',
                      fontSize: '13px',
                      fontWeight: '600'
                    }}
                    iconType="square"
                    iconSize={14}
                  />
                  <Bar 
                    dataKey="24년" 
                    fill="#94A3B8" 
                    name={expensePeriodType === 'YTD' ? '24년 1-10월 YTD' : '24년 10월'}
                    radius={[6, 6, 0, 0]}
                  />
                  <Bar 
                    dataKey="25년" 
                    fill="#0F172A" 
                    name={expensePeriodType === 'YTD' ? '25년 1-10월 YTD' : '25년 10월'}
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* 선택된 대분류 세부내역 파이차트 */}
            <div className="border border-slate-200 p-6 bg-white">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-200">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                  {selectedCategory ? `${selectedCategory} 세부내역` : '대분류 선택'}
                </h3>
                {selectedCategory && (
                  <button
                    onClick={() => setSelectedCategory(null)}
                    className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold uppercase tracking-wider transition-colors border border-slate-300"
                  >
                    닫기
                  </button>
                )}
              </div>
              {selectedCategory ? (
                <>
                  <ResponsiveContainer width="100%" height={420}>
                    <PieChart>
                      <Pie
                        data={(() => {
                          const categoryDataYTD = {
                            '인건비': [
                              { name: '정규직인건비', value: 2451 },
                              { name: '계약직인건비', value: 483 },
                              { name: '직원복후비', value: 363 },
                              { name: '직원보험', value: 293 },
                              { name: '기타', value: -117 }
                            ],
                            '광고선전비': [
                              { name: 'Photography', value: 506 },
                              { name: 'SEM 브랜드 마케팅', value: 144 },
                              { name: 'Seeding', value: 67 },
                              { name: 'Model', value: 42 },
                              { name: 'Events', value: 34 },
                              { name: 'Advertising', value: 24 }
                            ],
                            '지급수수료': [
                              { name: '회계법률서비스', value: 240 },
                              { name: '전문용역비', value: 239 },
                              { name: '리크루팅서비스', value: 232 },
                              { name: '소프트웨어 사용비', value: 179 },
                              { name: '페이롤서비스', value: 62 },
                              { name: '보험료', value: 59 },
                              { name: '기타', value: 22 }
                            ],
                            '식대/출장비': [
                              { name: '식대/출장비', value: 56 }
                            ],
                            '사무실임차료': [
                              { name: '사무실임차료', value: 247 }
                            ],
                            '샘플/개발비': [
                              { name: '상품 개발비', value: 88 },
                              { name: '샘플비', value: 38 },
                              { name: '개발 모델 피팅', value: 18 },
                              { name: '원단 & 소재샘플', value: 3 }
                            ],
                            '감가상각비': [
                              { name: '감가상각비', value: 38 }
                            ],
                            '기타비용': [
                              { name: '매출채널 외 운반비', value: 74 },
                              { name: '재고평가감', value: 57 },
                              { name: '기타 버퍼 비용', value: 34 },
                              { name: '세금과공과', value: 8 },
                              { name: '수도광열비', value: 8 },
                              { name: '대손상각비', value: 4 }
                            ]
                          };
                          
                          const categoryDataMonthly = {
                            '인건비': [
                              { name: '정규직인건비', value: 240 },
                              { name: '계약직인건비', value: 58 },
                              { name: '직원복후비', value: 40 },
                              { name: '직원보험', value: 23 },
                              { name: '기타', value: 1 }
                            ],
                            '광고선전비': [
                              { name: 'Photography', value: 45 },
                              { name: 'Seeding', value: 8 },
                              { name: 'Model', value: 5 },
                              { name: 'Advertising', value: 3 },
                              { name: '기타', value: 0 }
                            ],
                            '지급수수료': [
                              { name: '회계법률서비스', value: 50 },
                              { name: '소프트웨어 사용비', value: 23 },
                              { name: '보험료', value: 22 },
                              { name: '전문용역비', value: 17 },
                              { name: '페이롤서비스', value: 8 },
                              { name: '기타', value: 1 }
                            ],
                            '식대/출장비': [
                              { name: '식대/출장비', value: 2 }
                            ],
                            '사무실임차료': [
                              { name: '사무실임차료', value: 25 }
                            ],
                            '샘플/개발비': [
                              { name: '상품 개발비', value: 42 },
                              { name: '샘플비', value: 13 },
                              { name: '개발 모델 피팅', value: 2 },
                              { name: '원단 & 소재샘플', value: 0 }
                            ],
                            '감가상각비': [
                              { name: '감가상각비', value: 4 }
                            ],
                            '기타비용': [
                              { name: '매출채널 외 운반비', value: 10 },
                              { name: '수도광열비', value: 1 },
                              { name: '기타 버퍼 비용', value: 1 },
                              { name: '기타', value: 0 }
                            ]
                          };
                          
                          return expensePeriodType === 'YTD' 
                            ? categoryDataYTD[selectedCategory] || []
                            : categoryDataMonthly[selectedCategory] || [];
                        })()}
                        cx="50%"
                        cy="50%"
                        labelLine={{
                          stroke: '#64748b',
                          strokeWidth: 1.5
                        }}
                        label={({ cx, cy, midAngle, innerRadius, outerRadius, percent, index, name, value }) => {
                          if (value <= 0) return null;
                          
                          const RADIAN = Math.PI / 180;
                          const radius = outerRadius + 35;
                          const x = cx + radius * Math.cos(-midAngle * RADIAN);
                          const y = cy + radius * Math.sin(-midAngle * RADIAN);
                          
                          return (
                            <text 
                              x={x} 
                              y={y} 
                              fill="#1e293b"
                              textAnchor={x > cx ? 'start' : 'end'} 
                              dominantBaseline="central"
                              style={{ fontSize: '12px', fontWeight: '600' }}
                            >
                              <tspan x={x} dy="0">{name}</tspan>
                              <tspan x={x} dy="1.2em" style={{ fontSize: '11px', fontWeight: '500', fill: '#475569' }}>
                                {`${value.toLocaleString()}K (${(percent * 100).toFixed(0)}%)`}
                              </tspan>
                            </text>
                          );
                        }}
                        outerRadius={120}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {(() => {
                          const colors = ['#0F172A', '#047857', '#D97706', '#6B21A8', '#BE185D', '#0E7490', '#65A30D', '#C2410C'];
                          const categoryData = {
                            '인건비': [
                              { name: '정규직인건비', value: 2451 },
                              { name: '계약직인건비', value: 483 },
                              { name: '직원복후비', value: 363 },
                              { name: '직원보험', value: 293 },
                              { name: '기타', value: -117 }
                            ],
                            '광고선전비': [
                              { name: 'Photography', value: 506 },
                              { name: 'SEM 브랜드 마케팅', value: 144 },
                              { name: 'Seeding', value: 67 },
                              { name: 'Model', value: 42 },
                              { name: 'Events', value: 34 },
                              { name: 'Advertising', value: 24 }
                            ],
                            '지급수수료': [
                              { name: '회계법률서비스', value: 240 },
                              { name: '전문용역비', value: 239 },
                              { name: '리크루팅서비스', value: 232 },
                              { name: '소프트웨어 사용비', value: 179 },
                              { name: '페이롤서비스', value: 62 },
                              { name: '보험료', value: 59 },
                              { name: '기타', value: 22 }
                            ],
                            '식대/출장비': [
                              { name: '식대/출장비', value: 56 }
                            ],
                            '사무실임차료': [
                              { name: '사무실임차료', value: 247 }
                            ],
                            '샘플/개발비': [
                              { name: '상품 개발비', value: 88 },
                              { name: '샘플비', value: 38 },
                              { name: '개발 모델 피팅', value: 18 },
                              { name: '원단 & 소재샘플', value: 3 }
                            ],
                            '감가상각비': [
                              { name: '감가상각비', value: 38 }
                            ],
                            '기타비용': [
                              { name: '매출채널 외 운반비', value: 74 },
                              { name: '재고평가감', value: 57 },
                              { name: '기타 버퍼 비용', value: 34 },
                              { name: '세금과공과', value: 8 },
                              { name: '수도광열비', value: 8 },
                              { name: '대손상각비', value: 4 }
                            ]
                          };
                          const data = categoryData[selectedCategory] || [];
                          return data.map((entry, index) => <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />);
                        })()}
                      </Pie>
                      <Tooltip 
                        formatter={(value) => `${value.toLocaleString()}K`}
                        contentStyle={{ 
                          backgroundColor: "white", 
                          border: "2px solid #475569", 
                          borderRadius: "8px", 
                          fontSize: "11px",
                          fontWeight: "600",
                          boxShadow: "0 4px 6px rgba(0,0,0,0.15)"
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </>
              ) : (
                <div className="flex items-center justify-center h-96">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-slate-100 border-2 border-slate-300 flex items-center justify-center mx-auto mb-4">
                      <span className="text-3xl text-slate-400">📊</span>
                    </div>
                    <div className="text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">세부 분석 대기</div>
                    <div className="text-xs text-slate-500">좌측 테이블에서 대분류를 선택하세요</div>
                  </div>
                </div>
              )}
            </div>
          </div>
          {/* 대분류 테이블 */}
          <div className="mb-8">
            <div className="border border-slate-200 bg-white">
              {/* 테이블 헤더 */}
              <div className="bg-slate-50 px-6 py-4 border-b border-slate-200">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                  대분류별 영업비 상세
                  <span className="ml-3 text-xs font-normal text-slate-500 normal-case tracking-normal">클릭하여 세부 항목 보기</span>
                </h3>
              </div>
              
              {/* 테이블 본문 */}
              <div className="overflow-x-auto">
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-300 h-10">
                      <th className="px-4 text-left font-bold text-slate-700 uppercase tracking-wider">대분류</th>
                      <th className="px-4 text-right font-bold text-slate-700 uppercase tracking-wider">
                        {expensePeriodType === 'YTD' ? '24년 YTD' : '24년 10월'}
                      </th>
                      <th className="px-4 text-right font-bold text-slate-700 uppercase tracking-wider bg-slate-200">
                        {expensePeriodType === 'YTD' ? '25년 YTD' : '25년 10월'}
                      </th>
                      <th className="px-4 text-right font-bold text-slate-700 uppercase tracking-wider">증감액</th>
                      <th className="px-4 text-center font-bold text-slate-700 uppercase tracking-wider">증감률</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(expensePeriodType === 'YTD' ? [
                      { name: '인건비', val24: 3414, val25: 3472, diff: 57, rate: 1.7 },
                      { name: '광고선전비', val24: 492, val25: 817, diff: 325, rate: 66.1 },
                      { name: '지급수수료', val24: 845, val25: 1031, diff: 187, rate: 22.1 },
                      { name: '식대/출장비', val24: 99, val25: 56, diff: -42, rate: -43.0 },
                      { name: '사무실임차료', val24: 246, val25: 247, diff: 0, rate: 0.2 },
                      { name: '샘플/개발비', val24: 145, val25: 147, diff: 2, rate: 1.7 },
                      { name: '감가상각비', val24: 39, val25: 38, diff: -1, rate: -3.4 },
                      { name: '기타비용', val24: 69, val25: 185, diff: 117, rate: 169.7 }
                    ] : [
                      { name: '인건비', val24: 422, val25: 361, diff: -61, rate: -14.4 },
                      { name: '광고선전비', val24: 71, val25: 62, diff: -9, rate: -12.7 },
                      { name: '지급수수료', val24: 108, val25: 121, diff: 13, rate: 12.0 },
                      { name: '식대/출장비', val24: 4, val25: 2, diff: -1, rate: -41.9 },
                      { name: '사무실임차료', val24: 25, val25: 25, diff: 0, rate: 0.2 },
                      { name: '샘플/개발비', val24: 17, val25: 57, diff: 40, rate: 231.2 },
                      { name: '감가상각비', val24: 4, val25: 4, diff: 0, rate: -3.6 },
                      { name: '기타비용', val24: 14, val25: 12, diff: -2, rate: -14.3 }
                    ]).map((row, idx) => (
                      <React.Fragment key={idx}>
                        <tr 
                          className={`cursor-pointer transition-colors border-b border-slate-100 h-10 ${
                            selectedCategory === row.name 
                              ? 'bg-slate-100' 
                              : 'hover:bg-slate-50'
                          }`}
                          onClick={() => setSelectedCategory(selectedCategory === row.name ? null : row.name)}
                        >
                          <td className="px-4 font-bold text-slate-800">
                            <div className="flex items-center">
                              {selectedCategory === row.name ? (
                                <ChevronDown className="w-3.5 h-3.5 mr-2 text-slate-600" />
                              ) : (
                                <ChevronRight className="w-3.5 h-3.5 mr-2 text-slate-400" />
                              )}
                              {row.name}
                            </div>
                          </td>
                          <td className="px-4 text-right text-slate-700 font-semibold">
                            ${row.val24.toLocaleString()}K
                          </td>
                          <td className="px-4 text-right text-slate-900 font-bold bg-slate-200">
                            ${row.val25.toLocaleString()}K
                          </td>
                          <td className={`px-4 text-right font-bold ${row.diff >= 0 ? 'text-red-600' : 'text-green-600'}`}>
                            {row.diff >= 0 ? '+' : ''}{row.diff.toLocaleString()}K
                          </td>
                          <td className="px-4 text-center">
                            <span className={`inline-flex items-center px-2 py-0.5 text-xs font-bold border ${
                              row.rate === null ? 'bg-slate-50 text-slate-600 border-slate-300' : 
                              row.rate >= 0 ? 'bg-red-50 text-red-700 border-red-200' : 'bg-green-50 text-green-700 border-green-200'
                            }`}>
                              {row.rate === null ? 'N/A' : `${row.rate >= 0 ? '+' : ''}${row.rate.toFixed(1)}%`}
                            </span>
                          </td>
                        </tr>
                        
                        {/* 토글 상세 영역 */}
                        {selectedCategory === row.name && (
                          <tr>
                            <td colSpan={5} className="p-0 bg-slate-50">
                              <div className="px-6 py-4 border-t border-slate-200">
                                <div className="text-xs font-bold text-slate-700 mb-3 uppercase tracking-wider">
                                  {selectedCategory} 세부 항목
                                </div>
                                <table className="w-full text-xs">
                                  <thead>
                                    <tr className="bg-white border-b border-slate-300">
                                      <th className="px-3 py-2 text-left font-bold text-slate-600 uppercase tracking-wider">세부 항목</th>
                                      <th className="px-3 py-2 text-right font-bold text-slate-600 uppercase tracking-wider">
                                        {expensePeriodType === 'YTD' ? '24년 YTD' : '24년 10월'}
                                      </th>
                                      <th className="px-3 py-2 text-right font-bold text-slate-600 uppercase tracking-wider bg-slate-100">
                                        {expensePeriodType === 'YTD' ? '25년 YTD' : '25년 10월'}
                                      </th>
                                      <th className="px-3 py-2 text-right font-bold text-slate-600 uppercase tracking-wider">증감액</th>
                                      <th className="px-3 py-2 text-center font-bold text-slate-600 uppercase tracking-wider">증감률</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {(() => {
                                      const dataYTD = {
                                        '인건비': operatingExpenseData.filter(d => d.category === '인건비'),
                                        '광고선전비': operatingExpenseData.filter(d => d.category === '광고선전비'),
                                        '지급수수료': operatingExpenseData.filter(d => d.category === '지급수수료'),
                                        '식대/출장비': operatingExpenseData.filter(d => d.category === '식대/출장비'),
                                        '사무실임차료': operatingExpenseData.filter(d => d.category === '사무실임차료'),
                                        '샘플/개발비': operatingExpenseData.filter(d => d.category === '샘플/개발비'),
                                        '감가상각비': operatingExpenseData.filter(d => d.category === '감가상각비'),
                                        '기타비용': operatingExpenseData.filter(d => d.category === '기타비용')
                                      };
                                      
                                      return (dataYTD[selectedCategory] || []).map((item, subIdx) => {
                                        const val24 = expensePeriodType === 'YTD' ? item.ytd24 : item.monthly24;
                                        const val25 = expensePeriodType === 'YTD' ? item.ytd25 : item.monthly25;
                                        const diffVal = expensePeriodType === 'YTD' ? item.diff : item.monthlyDiff;
                                        const rateVal = expensePeriodType === 'YTD' ? item.rate : item.monthlyRate;
                                        
                                        return (
                                          <tr key={subIdx} className={`border-b border-slate-100 ${subIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}>
                                            <td className="px-3 py-2 text-slate-700 font-semibold">{item.subCategory}</td>
                                            <td className="px-3 py-2 text-right text-slate-700 font-semibold">${val24.toLocaleString()}K</td>
                                            <td className="px-3 py-2 text-right text-slate-900 font-bold bg-slate-100">${val25.toLocaleString()}K</td>
                                            <td className={`px-3 py-2 text-right font-bold ${diffVal >= 0 ? 'text-red-600' : 'text-green-600'}`}>
                                              {diffVal >= 0 ? '+' : ''}${diffVal.toLocaleString()}K
                                            </td>
                                            <td className="px-3 py-2 text-center">
                                              <span className={`inline-flex items-center px-2 py-0.5 text-xs font-bold border ${
                                                rateVal === null ? 'bg-slate-50 text-slate-600 border-slate-300' : 
                                                rateVal >= 0 ? 'bg-red-50 text-red-700 border-red-200' : 'bg-green-50 text-green-700 border-green-200'
                                              }`}>
                                                {rateVal === null ? 'N/A' : `${rateVal >= 0 ? '+' : ''}${rateVal.toFixed(1)}%`}
                                              </span>
                                            </td>
                                          </tr>
                                        );
                                      });
                                    })()}
                                  </tbody>
                                </table>
                              </div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    ))}
                    <tr className="bg-slate-200 font-bold border-t-2 border-slate-400 h-12">
                      <td className="px-4 text-slate-900 uppercase tracking-wider">합계</td>
                      <td className="px-4 text-right text-slate-900">
                        {expensePeriodType === 'YTD' ? '$5,348K' : '$664K'}
                      </td>
                      <td className="px-4 text-right text-slate-900 bg-slate-300">
                        {expensePeriodType === 'YTD' ? '$5,993K' : '$643K'}
                      </td>
                      <td className={`px-4 text-right ${expensePeriodType === 'YTD' ? 'text-red-700' : 'text-green-700'}`}>
                        {expensePeriodType === 'YTD' ? '+$644K' : '-$21K'}
                      </td>
                      <td className="px-4 text-center">
                        <span className={`inline-flex items-center px-3 py-1 text-xs font-bold border ${
                          expensePeriodType === 'YTD' ? 'bg-red-100 text-red-800 border-red-300' : 'bg-green-100 text-green-800 border-green-300'
                        }`}>
                          {expensePeriodType === 'YTD' ? '+12.1%' : '-3.2%'}
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 대시보드 탭 - 기존 콘텐츠 */}
      {activeTab === 'dashboard' && (
        <>
      {/* 실적 요약 및 CEO 인사이트 */}
      <div className="mb-4">
        <div className="bg-white rounded-lg shadow-md p-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">실적 요약 및 CEO 인사이트</h3>
          
          <div className="grid grid-cols-3 gap-4">
            {/* 핵심 성과 */}
            <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg p-4">
              <h4 className="text-md font-bold text-gray-900 mb-3 flex items-center">
                <span className="text-xl mr-2">💡</span>
                핵심 성과
              </h4>
              <div className="space-y-2 text-sm text-gray-700">
                <div className="flex items-start">
                  <span className="text-purple-600 font-bold mr-2">✓</span>
                  <span><span className="font-semibold">실판매출 115% 달성:</span> $1,936K로 전년 대비 15% 성장</span>
                </div>
                <div className="flex items-start">
                  <span className="text-purple-600 font-bold mr-2">✓</span>
                  <span><span className="font-semibold">US EC 안정적 성장:</span> $1,615K 매출, YOY 129% 달성</span>
                </div>
                <div className="flex items-start">
                  <span className="text-purple-600 font-bold mr-2">✓</span>
                  <span><span className="font-semibold">25FW 매출 성장:</span> $617K로 본격 시즌 진입</span>
                </div>
              </div>
            </div>

            {/* 주요 리스크 */}
            <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-4">
              <h4 className="text-md font-bold text-gray-900 mb-3 flex items-center">
                <span className="text-xl mr-2">⚠️</span>
                주요 리스크
              </h4>
              <div className="space-y-2 text-sm text-gray-700">
                <div className="flex items-start">
                  <span className="text-blue-600 font-bold mr-2">•</span>
                  <span><span className="font-semibold">영업이익 적자:</span> -$389K 기록, 이익률 -20.1%로 수익성 악화</span>
                </div>
                <div className="flex items-start">
                  <span className="text-blue-600 font-bold mr-2">•</span>
                  <span><span className="font-semibold">높은 할인율:</span> US EC 할인율 50.5%로 전년 대비 +11.8%p 상승</span>
                </div>
                <div className="flex items-start">
                  <span className="text-blue-600 font-bold mr-2">•</span>
                  <span><span className="font-semibold">재고 급증:</span> $38,777K로 YOY 216%, 25SS 재고 연말까지 60% 소진중</span>
                </div>
              </div>
            </div>

            {/* CEO 전략 방향 */}
            <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-lg p-4">
              <h4 className="text-md font-bold text-gray-900 mb-3 flex items-center">
                <span className="text-xl mr-2">🎯</span>
                CEO 전략 방향
              </h4>
              <div className="space-y-2 text-sm text-gray-700">
                <div className="flex items-start">
                  <span className="text-green-600 font-bold mr-2">1.</span>
                  <span><span className="font-semibold">수익성 개선:</span> 할인율 관리 및 마진 개선을 통한 흑자 전환 집중</span>
                </div>
                <div className="flex items-start">
                  <span className="text-green-600 font-bold mr-2">2.</span>
                  <span><span className="font-semibold">재고 최적화:</span> 25SS/과시즌 재고 소진 계획 수립 및 신속 실행</span>
                </div>
                <div className="flex items-start">
                  <span className="text-green-600 font-bold mr-2">3.</span>
                  <span><span className="font-semibold">아이템 다각화:</span> 트랙자켓·팬츠 의존도 완화, 제품 포트폴리오 확대</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MLB 브랜드 경영실적 (5개 카드 x 2줄) */}
      <div className="mb-4">
        <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center">
              STO 경영실적
            </h2>
            <button
              onClick={toggleAllDetails}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors text-sm font-semibold"
            >
              <span>{showSalesDetail ? '전체 접기' : '전체 펼치기'}</span>
              {showSalesDetail ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>
          </div>
          
          {/* 첫 번째 줄 */}
          <div className="grid grid-cols-4 gap-4 mb-4">
            {/* 실판매출 */}
            <div className="bg-white rounded-lg shadow-lg p-5 hover:shadow-xl transition-shadow min-h-[400px]">
              <div className="flex items-center mb-3">
                <span className="text-2xl mr-2">📊</span>
                <h3 className="text-sm font-semibold text-gray-600">실판매출</h3>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">
                $1,936K
              </div>
              <div className="text-sm text-green-600 font-semibold mb-3">
                YOY 115%
              </div>
              
              {/* 채널별 상세보기 */}
              <div className="border-t pt-3">
                <button 
                  onClick={() => setShowSalesDetail(!showSalesDetail)}
                  className="text-xs text-blue-600 hover:text-blue-800 font-semibold flex items-center w-full justify-between"
                >
                  <span>채널별 상세보기</span>
                  {showSalesDetail ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </button>
              </div>
              {showSalesDetail && (
                <div className="mt-3 pt-3 border-t space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">홀세일(미국)</span>
                    <span className="font-semibold">$202K <span className="inline-block ml-1 px-2 py-0.5 bg-green-100 text-green-700 font-bold rounded">115%</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">온라인(미국)</span>
                    <span className="font-semibold">$1,615K <span className="inline-block ml-1 px-2 py-0.5 bg-green-100 text-green-700 font-bold rounded">129%</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">온라인(유럽)</span>
                    <span className="font-semibold">$48K <span className="inline-block ml-1 px-2 py-0.5 bg-green-100 text-green-700 font-bold rounded">32%</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">라이선스</span>
                    <span className="font-semibold">$62K <span className="inline-block ml-1 px-2 py-0.5 bg-green-100 text-green-700 font-bold rounded">62%</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">기타</span>
                    <span className="font-semibold">$8K</span>
                  </div>
                </div>
              )}
              
              {/* 아이템별 상세보기 */}
              <div className="border-t pt-3 mt-3">
                <button 
                  onClick={() => setShowItemDetail(!showItemDetail)}
                  className="text-xs text-blue-600 hover:text-blue-800 font-semibold flex items-center w-full justify-between"
                >
                  <span>아이템별 상세보기</span>
                  {showItemDetail ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </button>
              </div>
              {showItemDetail && (
                <div className="mt-3 pt-3 border-t space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">25FW</span>
                    <span className="font-semibold">$617K <span className="inline-block ml-1 px-2 py-0.5 bg-red-100 text-red-700 font-bold rounded">67%</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">25SS</span>
                    <span className="font-semibold">$842K <span className="inline-block ml-1 px-2 py-0.5 bg-green-100 text-green-700 font-bold rounded">206%</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">24FW</span>
                    <span className="font-semibold">$180K <span className="inline-block ml-1 px-2 py-0.5 bg-green-100 text-green-700 font-bold rounded">383%</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">24SS</span>
                    <span className="font-semibold">$41K <span className="inline-block ml-1 px-2 py-0.5 bg-green-100 text-green-700 font-bold rounded">336%</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">23FW</span>
                    <span className="font-semibold">$2K <span className="inline-block ml-1 px-2 py-0.5 bg-red-100 text-red-700 font-bold rounded">83%</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">과시즌</span>
                    <span className="font-semibold">$132K <span className="inline-block ml-1 px-2 py-0.5 bg-green-100 text-green-700 font-bold rounded">211%</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">CORE</span>
                    <span className="font-semibold">$51K <span className="inline-block ml-1 px-2 py-0.5 bg-red-100 text-red-700 font-bold rounded">38%</span></span>
                  </div>
                </div>
              )}
            </div>

            {/* 영업이익 */}
            <div className="bg-white rounded-lg shadow-lg p-5 hover:shadow-xl transition-shadow min-h-[400px]">
              <div className="flex items-center mb-3">
                <span className="text-2xl mr-2">💰</span>
                <h3 className="text-sm font-semibold text-gray-600">영업이익</h3>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">
                -$389K
              </div>
              <div className="text-sm font-semibold mb-3">
                <span className="text-red-600">YOY 적자</span> | <span className="text-red-600">이익률 -20.1%</span>
              </div>
              
              {/* 채널별 직접이익[이익률] */}
              <div className="border-t pt-3">
                <button 
                  onClick={() => setShowProfitDetail(!showProfitDetail)}
                  className="text-xs text-blue-600 hover:text-blue-800 font-semibold flex items-center w-full justify-between"
                >
                  <span>채널별 직접이익[이익률]</span>
                  {showProfitDetail ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </button>
              </div>
              {showProfitDetail && (
                <div className="mt-3 pt-3 border-t space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">홀세일(미국)</span>
                    <span className="font-semibold">$60K <span className="text-blue-600">[29.6%]</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">온라인(미국)</span>
                    <span className="font-semibold">$113K <span className="text-blue-600">[7.0%]</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">온라인(유럽)</span>
                    <span className="font-semibold">$12K <span className="text-blue-600">[25.2%]</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">라이선스</span>
                    <span className="font-semibold">$62K <span className="text-green-600">[100.0%]</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">기타</span>
                    <span className="font-semibold">$8K <span className="text-green-600">[100.0%]</span></span>
                  </div>
                </div>
              )}
              
              {/* 영업이익 적자 사유 */}
              <div className="border-t pt-3 mt-3">
                <div className="text-xs font-semibold text-gray-700 mb-2">영업이익 적자 사유</div>
                <div className="space-y-1 text-xs text-gray-600">
                  <div className="flex items-start">
                    <span className="text-orange-600 mr-1">•</span>
                    <span>대비 US EC의 직접이익 YOY 29%(전년대비 △269K)</span>
                  </div>
                  <div className="flex items-start">
                    <span className="text-orange-600 mr-1">•</span>
                    <span>SEM 광고비 YOY 252%(+389K)</span>
                  </div>
                  <div className="flex items-start">
                    <span className="text-orange-600 mr-1">•</span>
                    <span>할인율 50.5% YOY +11.8%p</span>
                  </div>
                </div>
              </div>
              
              {/* 직접이익 YTD */}
              <div className="border-t pt-3 mt-3">
                <div className="p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                  <div className="text-xs font-bold text-blue-900 mb-2">직접이익 YTD</div>
                  <div className="text-lg font-bold text-blue-900 mb-1">$4,502K (△$1,081K)</div>
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-blue-700">홀세일(미국)</span>
                      <span className="font-semibold text-blue-900">$533K <span className="text-green-600">[36.4%]</span> <span className="text-red-600">△$517K</span></span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-blue-700">온라인(미국)</span>
                      <span className="font-semibold text-blue-900">$3,220K <span className="text-blue-600">[24.1%]</span> <span className="text-red-600">△$251K</span></span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-blue-700">온라인(유럽)</span>
                      <span className="font-semibold text-blue-900">$81K <span className="text-blue-600">[11.6%]</span> <span className="text-red-600">△$258K</span></span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-blue-700">라이선스</span>
                      <span className="font-semibold text-blue-900">$668K <span className="text-green-600">[100%]</span> <span className="text-red-600">△$134K</span></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 영업비 */}
            <div className="bg-white rounded-lg shadow-lg p-5 hover:shadow-xl transition-shadow min-h-[400px]">
              <div className="flex items-center mb-3">
                <span className="text-2xl mr-2">📈</span>
                <h3 className="text-sm font-semibold text-gray-600">영업비</h3>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">
                $643K
              </div>
              <div className="text-sm font-semibold mb-1">
                <span className="text-gray-600">누적: $6,003K</span>
              </div>
              <div className="text-sm font-semibold mb-1">
                <span className="text-green-600">YOY 97%</span> <span className="text-gray-500">|</span> <span className="text-red-600">누적 YOY 112%</span>
              </div>
              <div className="text-sm font-semibold mb-3">
                <span className="text-blue-600">영업비율 33.2%</span> <span className="text-gray-500">|</span> <span className="text-orange-600">누적 36.9%</span>
              </div>
              
              {/* 영업비 상세보기 */}
              <div className="border-t pt-3">
                <button 
                  onClick={() => setShowExpenseDetail(!showExpenseDetail)}
                  className="text-xs text-blue-600 hover:text-blue-800 font-semibold flex items-center w-full justify-between"
                >
                  <span>영업비 상세보기</span>
                  {showExpenseDetail ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </button>
              </div>
              {showExpenseDetail && (
                <div className="mt-3 pt-3 border-t space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">인건비</span>
                    <span className="font-semibold">$361K <span className="inline-block ml-1 px-2 py-0.5 bg-green-100 text-green-700 font-bold rounded">86%</span></span>
                  </div>
                  <div className="flex justify-between text-xs pl-3">
                    <span className="text-gray-500">∟ 급여(정규/계약)</span>
                    <span className="font-semibold text-gray-600">$298K <span className="inline-block ml-1 px-2 py-0.5 bg-green-100 text-green-700 font-bold rounded">92%</span></span>
                  </div>
                  <div className="flex justify-between text-xs pl-3">
                    <span className="text-gray-500">∟ 보험,복지비등</span>
                    <span className="font-semibold text-gray-600">$63K <span className="inline-block ml-1 px-2 py-0.5 bg-red-100 text-red-700 font-bold rounded">118%</span></span>
                  </div>
                  <div className="flex justify-between text-xs pl-3">
                    <span className="text-gray-500">∟ 급여충당금</span>
                    <span className="font-semibold text-gray-600">$0K <span className="inline-block ml-1 px-2 py-0.5 bg-green-100 text-green-700 font-bold rounded">0%</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">광고선전비</span>
                    <span className="font-semibold">$62K <span className="inline-block ml-1 px-2 py-0.5 bg-green-100 text-green-700 font-bold rounded">87%</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">지급수수료</span>
                    <span className="font-semibold">$121K <span className="inline-block ml-1 px-2 py-0.5 bg-red-100 text-red-700 font-bold rounded">112%</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">식대/출장비</span>
                    <span className="font-semibold">$2K <span className="inline-block ml-1 px-2 py-0.5 bg-green-100 text-green-700 font-bold rounded">58%</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">임차료</span>
                    <span className="font-semibold">$25K <span className="inline-block ml-1 px-2 py-0.5 bg-gray-100 text-gray-700 font-bold rounded">100%</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">샘플비/개발비</span>
                    <span className="font-semibold">$57K <span className="inline-block ml-1 px-2 py-0.5 bg-red-100 text-red-700 font-bold rounded">328%</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">감가상각비</span>
                    <span className="font-semibold">$4K <span className="inline-block ml-1 px-2 py-0.5 bg-green-100 text-green-700 font-bold rounded">96%</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">기타비용</span>
                    <span className="font-semibold">$12K <span className="inline-block ml-1 px-2 py-0.5 bg-green-100 text-green-700 font-bold rounded">86%</span></span>
                  </div>
                </div>
              )}
            </div>

            {/* 할인율 */}
            <div className="bg-white rounded-lg shadow-lg p-5 hover:shadow-xl transition-shadow min-h-[400px]">
              <div className="flex items-center mb-3">
                <span className="text-2xl mr-2">🏷️</span>
                <h3 className="text-sm font-semibold text-gray-600">할인율 (전년대비)</h3>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">
                52.3%
              </div>
              <div className="text-sm text-red-600 font-semibold mb-3">
                YOY +10.3%p
              </div>
              
              {/* 채널별 할인율 상세보기 */}
              <div className="border-t pt-3">
                <button 
                  onClick={() => setShowDiscountDetail(!showDiscountDetail)}
                  className="text-xs text-blue-600 hover:text-blue-800 font-semibold flex items-center w-full justify-between"
                >
                  <span>채널별 할인율 (당년 / 전년대비)</span>
                  {showDiscountDetail ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </button>
              </div>
              {showDiscountDetail && (
                <div className="mt-3 pt-3 border-t space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">홀세일(미국)</span>
                    <span className="font-semibold text-red-600">64.2% <span className="inline-block ml-1 px-2 py-0.5 bg-blue-100 text-blue-700 font-bold rounded">1.6%p</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">온라인(미국)</span>
                    <span className="font-semibold text-orange-600">50.5% <span className="inline-block ml-1 px-2 py-0.5 bg-red-100 text-red-700 font-bold rounded">+11.8%p</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">온라인(유럽)</span>
                    <span className="font-semibold text-orange-600">41.7% <span className="inline-block ml-1 px-2 py-0.5 bg-red-100 text-red-700 font-bold rounded">+14.8%p</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">라이선스</span>
                    <span className="font-semibold text-green-600">0.0% <span className="inline-block ml-1 px-2 py-0.5 bg-gray-100 text-gray-600 font-bold rounded">0.0%p</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">기타</span>
                    <span className="font-semibold text-green-600">0.0% <span className="inline-block ml-1 px-2 py-0.5 bg-gray-100 text-gray-600 font-bold rounded">0.0%p</span></span>
                  </div>
                </div>
              )}
              
              {/* US EC 아이템별 할인율 */}
              <div className="border-t pt-3 mt-3">
                <button 
                  onClick={() => setShowItemDiscountDetail(!showItemDiscountDetail)}
                  className="text-xs text-blue-600 hover:text-blue-800 font-semibold flex items-center w-full justify-between"
                >
                  <span>US EC 아이템별 할인율 (전년대비)</span>
                  {showItemDiscountDetail ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </button>
              </div>
              {showItemDiscountDetail && (
                <div className="mt-3 pt-3 border-t space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">25FW</span>
                    <span className="font-bold text-green-600">11.0% <span className="inline-block ml-1 px-2 py-0.5 bg-green-100 text-green-700 font-bold rounded">-9.4%p</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">25SS</span>
                    <span className="font-bold text-orange-600">59.5% <span className="inline-block ml-1 px-2 py-0.5 bg-green-100 text-green-700 font-bold rounded">-0.4%p</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">24FW</span>
                    <span className="font-bold text-red-600">70.3% <span className="inline-block ml-1 px-2 py-0.5 bg-red-100 text-red-700 font-bold rounded">+5.1%p</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">24SS</span>
                    <span className="font-bold text-red-600">65.9% <span className="inline-block ml-1 px-2 py-0.5 bg-red-100 text-red-700 font-bold rounded">+2.4%p</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">23FW</span>
                    <span className="font-bold text-orange-600">53.5% <span className="inline-block ml-1 px-2 py-0.5 bg-green-100 text-green-700 font-bold rounded">-18.6%p</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">과시즌</span>
                    <span className="font-bold text-red-600">73.0% <span className="inline-block ml-1 px-2 py-0.5 bg-red-100 text-red-700 font-bold rounded">+1.0%p</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">CORE</span>
                    <span className="font-bold text-orange-600">51.0% <span className="inline-block ml-1 px-2 py-0.5 bg-red-100 text-red-700 font-bold rounded">+2.1%p</span></span>
                  </div>
                </div>
              )}
            </div>



          </div>

          {/* 두 번째 줄: 4개 카드 */}
          <div className="grid grid-cols-4 gap-4 mt-4">
            {/* US EC 당시즌 판매율 */}
            <div className="bg-white rounded-lg shadow-lg p-5 hover:shadow-xl transition-shadow min-h-[150px]">
              <div className="flex items-center mb-3">
                <span className="text-2xl mr-2">📈</span>
                <h3 className="text-sm font-semibold text-gray-600">US EC 당시즌 판매율</h3>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">
                4.5%
              </div>
              <div className="text-sm font-semibold mb-3">
                <span className="text-gray-600">전년 7.1%</span> | <span className="text-red-600">전년대비 △2.6%p</span>
              </div>
              
              {/* 아이템별 상세보기 */}
              <div className="border-t pt-3">
                <button 
                  onClick={() => setShowSeasonSalesDetail(!showSeasonSalesDetail)}
                  className="text-xs text-blue-600 hover:text-blue-800 font-semibold flex items-center w-full justify-between"
                >
                  <span>아이템별 상세보기</span>
                  {showSeasonSalesDetail ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </button>
              </div>
              {showSeasonSalesDetail && (
                <div className="mt-3 pt-3 border-t space-y-1">
                  <div className="flex justify-between text-xs bg-gray-50 px-2 py-1 rounded">
                    <span className="text-gray-600 font-semibold">아이템별</span>
                    <span className="text-gray-600 font-semibold">발주(TAG) | 당년 판매율</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">트랙자켓</span>
                    <span className="font-semibold">$8,404K | <span className="text-blue-600">4.0%</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">트랙팬츠</span>
                    <span className="font-semibold">$6,407K | <span className="text-blue-600">4.4%</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">기타</span>
                    <span className="font-semibold">$4,628K | <span className="text-blue-600">5.5%</span></span>
                  </div>
                  <div className="flex justify-between text-xs border-t pt-1 mt-1">
                    <span className="text-gray-700 font-bold">합계</span>
                    <span className="font-bold">$19,440K | <span className="text-blue-600">4.5%</span></span>
                  </div>
                  
                  {/* 인사이트 박스 */}
                  <div className="mt-3 bg-amber-50 border-l-4 border-amber-500 p-2 rounded">
                    <div className="flex items-start">
                      <span className="text-lg mr-2">🤔</span>
                      <p className="text-xs text-amber-900 leading-relaxed">
                        전체 25FW 발주중, 트랙자켓·트랙팬츠 발주비중 67% 단일 아이템에 대한 의존 높음
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 25F M/U */}
            <div className="bg-white rounded-lg shadow-lg p-5 hover:shadow-xl transition-shadow min-h-[150px]">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center">
                  <span className="text-2xl mr-2">🎯</span>
                  <h3 className="text-sm font-semibold text-gray-600">US EC 25F M/U</h3>
                </div>
              </div>
              
              <div className="text-3xl font-bold text-gray-900 mb-2">
                4.9
              </div>
              <div className="text-sm font-semibold mb-3">
                <span className="text-gray-600">전년 5.0</span> | <span className="text-green-600">YOY +0.1</span>
              </div>
              
              {/* 아이템별 상세보기 */}
              <div className="border-t pt-3">
                <button 
                  onClick={() => setShowMuDetail(!showMuDetail)}
                  className="text-xs text-blue-600 hover:text-blue-800 font-semibold flex items-center w-full justify-between"
                >
                  <span>아이템별 M/U</span>
                  {showMuDetail ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </button>
              </div>
              {showMuDetail && (
                <div className="mt-3 pt-3 border-t space-y-1">
                  <div className="flex justify-between text-xs bg-gray-50 px-2 py-1 rounded">
                    <span className="text-gray-600 font-semibold">아이템별 상세</span>
                    <span className="text-gray-600 font-semibold">당년 M/U | 전년 M/U</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">트랙자켓</span>
                    <span className="font-semibold"><span className="text-indigo-600">4.8</span> | <span className="text-gray-600">4.9</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">트랙팬츠</span>
                    <span className="font-semibold"><span className="text-indigo-600">4.8</span> | <span className="text-gray-600">4.9</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">기타</span>
                    <span className="font-semibold"><span className="text-indigo-600">4.9</span> | <span className="text-gray-600">5.1</span></span>
                  </div>
                  <div className="flex justify-between text-xs border-t pt-1 mt-1">
                    <span className="text-gray-700 font-bold">합계</span>
                    <span className="font-bold"><span className="text-indigo-600">4.9</span> | <span className="text-gray-600">5.0</span></span>
                  </div>
                </div>
              )}
            </div>



            {/* 기말재고 */}
            <div className="bg-white rounded-lg shadow-lg p-5 hover:shadow-xl transition-shadow min-h-[150px]">
              <div className="flex items-center mb-3">
                <span className="text-2xl mr-2">🏭</span>
                <h3 className="text-sm font-semibold text-gray-600">기말재고</h3>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">
                $38,777K
              </div>
              <div className="text-sm font-semibold mb-3">
                <span className="text-gray-600">전년 $17,982K</span> | <span className="text-red-600">YOY 216%</span>
              </div>
              
              {/* 아이템별 상세보기 */}
              <div className="border-t pt-3">
                <button 
                  onClick={() => setShowEndInventoryDetail(!showEndInventoryDetail)}
                  className="text-xs text-blue-600 hover:text-blue-800 font-semibold flex items-center w-full justify-between"
                >
                  <span>시즌별 기말재고</span>
                  {showEndInventoryDetail ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </button>
              </div>
              {showEndInventoryDetail && (
                <div className="mt-3 pt-3 border-t space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">25FW</span>
                    <span className="font-semibold">$19,602K <span className="text-red-600">152%</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">25SS</span>
                    <span className="font-semibold">$13,172K <span className="text-red-600">479%</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">24FW</span>
                    <span className="font-semibold">$1,754K <span className="text-red-600">140%</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">F&F매입재고</span>
                    <span className="font-semibold">$712K</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">CORE</span>
                    <span className="font-semibold">$2,706K <span className="text-red-600">396%</span></span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">과시즌 소계</span>
                    <span className="font-semibold">$830K <span className="text-red-600">219%</span></span>
                  </div>
                </div>
              )}
            </div>

            {/* 인원수 */}
            <div className="bg-white rounded-lg shadow-lg p-5 hover:shadow-xl transition-shadow min-h-[150px]">
              <div className="flex items-center mb-3">
                <span className="text-2xl mr-2">👥</span>
                <h3 className="text-sm font-semibold text-gray-600">인원수</h3>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">
                26명
              </div>
              <div className="text-sm font-semibold mb-3">
                <span className="text-gray-600">전년 27명</span> | <span className="text-blue-600">YOY -1명</span>
              </div>
              
              {/* 인당 지표 */}
              <div className="border-t pt-2 mt-2 space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600">인당인건비</span>
                  <span className="font-semibold">$11.0K <span className="text-green-600">92%</span></span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600">인당 매출액</span>
                  <span className="font-semibold">$74.4K <span className="text-green-600">120%</span></span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600">인당 영업비</span>
                  <span className="font-semibold">$24.7K <span className="text-green-600">101%</span></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* US EC SEM광고비 분석 */}
      <div className="mb-4">
        <div className="bg-white rounded-lg shadow-md p-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <div className="w-2 h-2 bg-purple-500 rounded-full mr-2"></div>
            US EC SEM광고비 분석
          </h3>
          
          <div className="grid grid-cols-2 gap-4">
            {/* 매출 및 SEM광고비 추이 */}
            <div className="bg-white rounded-lg shadow-lg p-5 border border-gray-200">
              <h4 className="text-sm font-semibold text-gray-700 mb-3">
                25.10월 YOY 252%(+389K)<br/>
                1) 10월 매출 모멘텀 활용 위해 전년대비 50% 증가 사용.<br/>
                2) 11월/12월 25년 평균 광고비율 20% 근처 집행 예정
              </h4>
              <ResponsiveContainer width="100%" height={300}>
                <ComposedChart data={[
                  { month: '1월', 매출: 1069, SEM광고비: 194, 광고비율25: 18, 광고비율24: 18 },
                  { month: '2월', 매출: 957, SEM광고비: 186, 광고비율25: 14, 광고비율24: 14 },
                  { month: '3월', 매출: 1373, SEM광고비: 259, 광고비율25: 19, 광고비율24: 20 },
                  { month: '4월', 매출: 1267, SEM광고비: 253, 광고비율25: 20, 광고비율24: 19 },
                  { month: '5월', 매출: 1489, SEM광고비: 273, 광고비율25: 18, 광고비율24: 25 },
                  { month: '6월', 매출: 1559, SEM광고비: 260, 광고비율25: 17, 광고비율24: 24 },
                  { month: '7월', 매출: 1386, SEM광고비: 213, 광고비율25: 15, 광고비율24: 28 },
                  { month: '8월', 매출: 1226, SEM광고비: 224, 광고비율25: 18, 광고비율24: 24 },
                  { month: '9월', 매출: 1396, SEM광고비: 375, 광고비율25: 27, 광고비율24: 28 },
                  { month: '10월', 매출: 1615, SEM광고비: 459, 광고비율25: 28, 광고비율24: 19 }
                ]} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis yAxisId="left" tick={{ fontSize: 11 }} tickFormatter={(value) => value.toLocaleString()} />
                  <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11 }} tickFormatter={(value) => `${value}%`} />
                  <Tooltip 
                    formatter={(value, name) => {
                      if (name === '25년 광고비율 (%)' || name === '24년 광고비율 (%)') return [`${value}%`, name];
                      return [`${value}K`, name];
                    }}
                    contentStyle={{ backgroundColor: "white", border: "1px solid #ccc", borderRadius: "4px", fontSize: "11px" }}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px' }} />
                  <Bar yAxisId="left" dataKey="매출" fill="#93C5FD" name="US EC 매출" />
                  <Bar yAxisId="left" dataKey="SEM광고비" fill="#FCD34D" name="SEM광고비" />
                  <Line yAxisId="right" type="monotone" dataKey="광고비율25" stroke="#F87171" strokeWidth={3} dot={{ r: 4, fill: "#FCA5A5" }} name="25년 광고비율 (%)" />
                  <Line yAxisId="right" type="monotone" dataKey="광고비율24" stroke="#C4B5FD" strokeWidth={3} dot={{ r: 4, fill: "#DDD6FE" }} name="24년 광고비율 (%)" />
                </ComposedChart>
              </ResponsiveContainer>
              
              <div className="mt-3 grid grid-cols-3 gap-2">
                <div className="bg-blue-50 border border-blue-200 rounded p-2">
                  <div className="text-xs text-blue-700 font-semibold">US EC 누적 매출</div>
                  <div className="text-lg font-bold text-blue-900">$13,338K</div>
                  <div className="text-xs text-blue-600 mt-1">(YOY : 114%)</div>
                </div>
                <div className="bg-orange-50 border border-orange-200 rounded p-2">
                  <div className="text-xs text-orange-700 font-semibold">누적 SEM비용</div>
                  <div className="text-lg font-bold text-orange-900">$2,696K</div>
                  <div className="text-xs text-orange-600 mt-1">(YOY : 107%)</div>
                </div>
                <div className="bg-red-50 border border-red-200 rounded p-2">
                  <div className="text-xs text-red-700 font-semibold">평균 광고비율</div>
                  <div className="text-lg font-bold text-red-900">20%</div>
                  <div className="text-xs text-red-600 mt-1">(전년대비 : △1.5%p)</div>
                </div>
              </div>
            </div>

            {/* 시즌별 재고 현황 */}
            <div className="bg-white rounded-lg shadow-lg p-5 border border-gray-200">
              <h4 className="text-sm font-semibold text-gray-700 mb-3">시즌별 재고 25년 연말 시뮬레이션 (K USD)</h4>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={[
                  { month: '9월', '25FW': 20417, '25SS': 15439, '24FW': 2986, 'CORE': 2880, '과시즌': 980, total: 42702 },
                  { month: '10월', '25FW': 19602, '25SS': 13172, '24FW': 2466, 'CORE': 2706, '과시즌': 830, total: 38777 },
                  { month: '11월(예상)', '25FW': 18266, '25SS': 9385, '24FW': 1855, 'CORE': 2538, '과시즌': 640, total: 32684 },
                  { month: '12월(예상)', '25FW': 16780, '25SS': 5177, '24FW': 1177, 'CORE': 2351, '과시즌': 429, total: 25914 }
                ]} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} tickFormatter={(value) => value.toLocaleString()} />
                  <Tooltip 
                    formatter={(value, name) => [`${value.toLocaleString()}K`, name]}
                    contentStyle={{ backgroundColor: "white", border: "1px solid #ccc", borderRadius: "4px", fontSize: "11px" }}
                    labelFormatter={(label) => {
                      const data = [
                        { month: '9월', total: 42702 },
                        { month: '10월', total: 38777 },
                        { month: '11월(예상)', total: 32684 },
                        { month: '12월(예상)', total: 25914 }
                      ].find(d => d.month === label);
                      return `${label} (합계: ${data?.total.toLocaleString()}K)`;
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px' }} />
                  <Line type="monotone" dataKey="25FW" stroke="#F87171" strokeWidth={3} dot={{ r: 5, fill: "#FCA5A5" }} name="25FW" />
                  <Line type="monotone" dataKey="25SS" stroke="#6EE7B7" strokeWidth={3} dot={{ r: 5, fill: "#A7F3D0" }} name="25SS" />
                  <Line type="monotone" dataKey="24FW" stroke="#FCD34D" strokeWidth={3} dot={{ r: 5, fill: "#FDE68A" }} name="24FW" />
                  <Line type="monotone" dataKey="CORE" stroke="#93C5FD" strokeWidth={3} dot={{ r: 5, fill: "#BFDBFE" }} name="CORE" />
                  <Line type="monotone" dataKey="과시즌" stroke="#D1D5DB" strokeWidth={3} dot={{ r: 5, fill: "#E5E7EB" }} name="과시즌" />
                </LineChart>
              </ResponsiveContainer>
              
              {/* 합계 테이블 */}
              <div className="mt-4">
                <table className="w-full text-xs border-collapse table-fixed">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 px-3 py-2 text-center font-semibold w-1/5">재고 TAG(K USD)</th>
                      <th className="border border-gray-300 px-3 py-2 text-center font-semibold w-1/5">25.9실적</th>
                      <th className="border border-gray-300 px-3 py-2 text-center font-semibold w-1/5">25.10실적</th>
                      <th className="border border-gray-300 px-3 py-2 text-center font-semibold w-1/5">25.11예상 재고</th>
                      <th className="border border-gray-300 px-3 py-2 text-center font-semibold w-1/5">25.12예상 재고</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="bg-white">
                      <td className="border border-gray-300 px-3 py-2 text-center font-bold text-gray-800">합계</td>
                      <td className="border border-gray-300 px-3 py-2 text-right font-bold text-gray-800">42,702</td>
                      <td className="border border-gray-300 px-3 py-2 text-right font-bold text-gray-800">38,777</td>
                      <td className="border border-gray-300 px-3 py-2 text-right font-bold text-gray-800">32,684</td>
                      <td className="border border-gray-300 px-3 py-2 text-right font-bold text-gray-800">25,914</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              
              <div className="mt-3 bg-amber-50 border-l-4 border-amber-500 p-3 rounded">
                <div className="flex items-start">
                  <span className="text-lg mr-2">💡</span>
                  <div className="text-xs text-amber-900 leading-relaxed">
                    <p className="font-semibold mb-1">25SS 재고 소진 계획:</p>
                    <p>12월 예상 재고 $5,177K 총 73% 소진 목표<br/>
                    25SS 소진 대상 재고 $18,866K,<br/>
                    10월 실적 재고 $13,172K</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 손익요약 */}
      <div className="mb-4">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
            <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
            손익요약
          </h3>
          <p className="text-sm text-gray-600 mb-4 bg-gray-50 p-3 rounded border-l-4 border-red-500">
            영업이익 -$389K 적자 기록, 영업이익률 -20.1% (전년 -6.6% 대비 적자 확대)
          </p>
          <div>
            <div className="overflow-hidden rounded-lg border border-gray-200">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-gradient-to-r from-gray-50 to-gray-100">
                    <th className="text-left py-2 px-3 text-gray-700 font-semibold border-r border-gray-300">지표명</th>
                    <th className="text-center py-2 px-2 text-gray-700 font-semibold">전년</th>
                    <th className="text-center py-2 px-2 text-gray-700 font-semibold">(%)</th>
                    <th className="text-center py-2 px-2 text-gray-700 font-semibold bg-blue-50">당년</th>
                    <th className="text-center py-2 px-2 text-gray-700 font-semibold bg-blue-50">(%)</th>
                    <th className="text-center py-2 px-2 text-gray-700 font-semibold">전년비</th>
                    <th className="text-center py-2 px-2 text-gray-700 font-semibold border-r-4 border-gray-300">YOY</th>
                    <th className="text-center py-2 px-2 text-gray-700 font-semibold bg-purple-50">전년누적</th>
                    <th className="text-center py-2 px-2 text-gray-700 font-semibold bg-purple-50">(%)</th>
                    <th className="text-center py-2 px-2 text-gray-700 font-semibold bg-purple-50">당년누적</th>
                    <th className="text-center py-2 px-2 text-gray-700 font-semibold bg-purple-50">(%)</th>
                    <th className="text-center py-2 px-2 text-gray-700 font-semibold bg-purple-50">전년비</th>
                    <th className="text-center py-2 px-2 text-gray-700 font-semibold bg-purple-50">YOY</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-2 px-3 text-gray-800 font-medium border-r border-gray-300">택가</td>
                    <td className="text-center py-2 px-2 text-gray-600">$2,823K</td>
                    <td className="text-center py-2 px-2 text-gray-600"></td>
                    <td className="text-center py-2 px-2 font-bold text-blue-600 bg-blue-50">$3,982K</td>
                    <td className="text-center py-2 px-2 font-bold text-blue-600 bg-blue-50"></td>
                    <td className="text-center py-2 px-2 font-bold text-green-600">+$1,158K</td>
                    <td className="text-center py-2 px-2 border-r-4 border-gray-300">
                      <span className="inline-block px-2 py-1 bg-green-100 text-green-700 font-bold rounded">141.0%</span>
                    </td>
                    <td className="text-center py-2 px-2 text-gray-600 bg-purple-50">$27,603K</td>
                    <td className="text-center py-2 px-2 text-gray-600 bg-purple-50"></td>
                    <td className="text-center py-2 px-2 text-gray-600 bg-purple-50">$29,473K</td>
                    <td className="text-center py-2 px-2 text-gray-600 bg-purple-50"></td>
                    <td className="text-center py-2 px-2 text-green-600 bg-purple-50">+$1,870K</td>
                    <td className="text-center py-2 px-2 bg-purple-50">
                      <span className="inline-block px-2 py-1 bg-green-100 text-green-700 font-bold rounded">106.8%</span>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-2 px-3 text-gray-800 font-medium border-r border-gray-300">실판</td>
                    <td className="text-center py-2 px-2 text-gray-600">$1,680K</td>
                    <td className="text-center py-2 px-2 text-gray-600">40.5%</td>
                    <td className="text-center py-2 px-2 font-bold text-blue-600 bg-blue-50">$1,936K</td>
                    <td className="text-center py-2 px-2 font-bold text-blue-600 bg-blue-50">51.4%</td>
                    <td className="text-center py-2 px-2 font-bold text-green-600">+$255K</td>
                    <td className="text-center py-2 px-2 border-r-4 border-gray-300">
                      <span className="inline-block px-2 py-1 bg-green-100 text-green-700 font-bold rounded">115.2%</span>
                    </td>
                    <td className="text-center py-2 px-2 text-gray-600 bg-purple-50">$16,641K</td>
                    <td className="text-center py-2 px-2 text-gray-600 bg-purple-50">39.7%</td>
                    <td className="text-center py-2 px-2 text-gray-600 bg-purple-50">$16,282K</td>
                    <td className="text-center py-2 px-2 text-gray-600 bg-purple-50">44.8%</td>
                    <td className="text-center py-2 px-2 text-red-600 bg-purple-50">-$359K</td>
                    <td className="text-center py-2 px-2 bg-purple-50">
                      <span className="inline-block px-2 py-1 bg-red-100 text-red-700 font-bold rounded">97.8%</span>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-2 px-3 text-gray-800 font-medium border-r border-gray-300">25FW 생산원가</td>
                    <td className="text-center py-2 px-2 text-gray-600">21.4%</td>
                    <td className="text-center py-2 px-2 text-gray-600"></td>
                    <td className="text-center py-2 px-2 font-bold text-blue-600 bg-blue-50">21.8%</td>
                    <td className="text-center py-2 px-2 font-bold text-blue-600 bg-blue-50"></td>
                    <td className="text-center py-2 px-2 font-bold text-red-600">+0.4%p</td>
                    <td className="text-center py-2 px-2 border-r-4 border-gray-300"></td>
                    <td className="text-center py-2 px-2 text-gray-600 bg-purple-50">21.5%</td>
                    <td className="text-center py-2 px-2 text-gray-600 bg-purple-50"></td>
                    <td className="text-center py-2 px-2 text-gray-600 bg-purple-50">21.8%</td>
                    <td className="text-center py-2 px-2 text-gray-600 bg-purple-50"></td>
                    <td className="text-center py-2 px-2 text-red-600 bg-purple-50">+0.3%p</td>
                    <td className="text-center py-2 px-2 text-gray-600 bg-purple-50"></td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-2 px-3 text-gray-800 font-medium border-r border-gray-300">생산원가</td>
                    <td className="text-center py-2 px-2 text-gray-600">19.0%</td>
                    <td className="text-center py-2 px-2 text-gray-600"></td>
                    <td className="text-center py-2 px-2 font-bold text-blue-600 bg-blue-50">20.7%</td>
                    <td className="text-center py-2 px-2 font-bold text-blue-600 bg-blue-50"></td>
                    <td className="text-center py-2 px-2 font-bold text-red-600">+1.7%p</td>
                    <td className="text-center py-2 px-2 border-r-4 border-gray-300"></td>
                    <td className="text-center py-2 px-2 text-gray-600 bg-purple-50">19.3%</td>
                    <td className="text-center py-2 px-2 text-gray-600 bg-purple-50"></td>
                    <td className="text-center py-2 px-2 text-gray-600 bg-purple-50">19.7%</td>
                    <td className="text-center py-2 px-2 text-gray-600 bg-purple-50"></td>
                    <td className="text-center py-2 px-2 text-red-600 bg-purple-50">+0.4%p</td>
                    <td className="text-center py-2 px-2 text-gray-600 bg-purple-50"></td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-2 px-3 text-gray-800 font-medium border-r border-gray-300">매출이익</td>
                    <td className="text-center py-2 px-2 text-gray-600">$1,111K</td>
                    <td className="text-center py-2 px-2 text-gray-600">66.1%</td>
                    <td className="text-center py-2 px-2 font-bold text-blue-600 bg-blue-50">$1,124K</td>
                    <td className="text-center py-2 px-2 font-bold text-blue-600 bg-blue-50">58.1%</td>
                    <td className="text-center py-2 px-2 font-bold text-green-600">+$13K</td>
                    <td className="text-center py-2 px-2 border-r-4 border-gray-300">
                      <span className="inline-block px-2 py-1 bg-green-100 text-green-700 font-bold rounded">101.1%</span>
                    </td>
                    <td className="text-center py-2 px-2 text-gray-600 bg-purple-50">$11,316K</td>
                    <td className="text-center py-2 px-2 text-gray-600 bg-purple-50">68.0%</td>
                    <td className="text-center py-2 px-2 text-gray-600 bg-purple-50">$10,468K</td>
                    <td className="text-center py-2 px-2 text-gray-600 bg-purple-50">64.3%</td>
                    <td className="text-center py-2 px-2 text-red-600 bg-purple-50">-$848K</td>
                    <td className="text-center py-2 px-2 bg-purple-50">
                      <span className="inline-block px-2 py-1 bg-red-100 text-red-700 font-bold rounded">92.5%</span>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-2 px-3 text-gray-800 font-medium border-r border-gray-300">직접비</td>
                    <td className="text-center py-2 px-2 text-gray-600">$558K</td>
                    <td className="text-center py-2 px-2 text-gray-600">33.2%</td>
                    <td className="text-center py-2 px-2 font-bold text-blue-600 bg-blue-50">$869K</td>
                    <td className="text-center py-2 px-2 font-bold text-blue-600 bg-blue-50">44.9%</td>
                    <td className="text-center py-2 px-2 font-bold text-red-600">+$311K</td>
                    <td className="text-center py-2 px-2 border-r-4 border-gray-300">
                      <span className="inline-block px-2 py-1 bg-red-100 text-red-700 font-bold rounded">155.8%</span>
                    </td>
                    <td className="text-center py-2 px-2 text-gray-600 bg-purple-50">$5,734K</td>
                    <td className="text-center py-2 px-2 text-gray-600 bg-purple-50">34.5%</td>
                    <td className="text-center py-2 px-2 text-gray-600 bg-purple-50">$5,966K</td>
                    <td className="text-center py-2 px-2 text-gray-600 bg-purple-50">36.6%</td>
                    <td className="text-center py-2 px-2 text-green-600 bg-purple-50">+$233K</td>
                    <td className="text-center py-2 px-2 bg-purple-50">
                      <span className="inline-block px-2 py-1 bg-green-100 text-green-700 font-bold rounded">104.1%</span>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-2 px-3 text-gray-800 font-medium border-r border-gray-300">직접이익</td>
                    <td className="text-center py-2 px-2 text-gray-600">$553K</td>
                    <td className="text-center py-2 px-2 text-gray-600">32.9%</td>
                    <td className="text-center py-2 px-2 font-bold text-blue-600 bg-blue-50">$255K</td>
                    <td className="text-center py-2 px-2 font-bold text-blue-600 bg-blue-50">13.2%</td>
                    <td className="text-center py-2 px-2 font-bold text-red-600">-$298K</td>
                    <td className="text-center py-2 px-2 border-r-4 border-gray-300">
                      <span className="inline-block px-2 py-1 bg-red-100 text-red-700 font-bold rounded">46.0%</span>
                    </td>
                    <td className="text-center py-2 px-2 text-gray-600 bg-purple-50">$5,583K</td>
                    <td className="text-center py-2 px-2 text-gray-600 bg-purple-50">33.5%</td>
                    <td className="text-center py-2 px-2 text-gray-600 bg-purple-50">$4,502K</td>
                    <td className="text-center py-2 px-2 text-gray-600 bg-purple-50">27.6%</td>
                    <td className="text-center py-2 px-2 text-red-600 bg-purple-50">-$1,081K</td>
                    <td className="text-center py-2 px-2 bg-purple-50">
                      <span className="inline-block px-2 py-1 bg-red-100 text-red-700 font-bold rounded">80.6%</span>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-2 px-3 text-gray-800 font-medium border-r border-gray-300">영업비</td>
                    <td className="text-center py-2 px-2 text-gray-600">$664K</td>
                    <td className="text-center py-2 px-2 text-gray-600">39.5%</td>
                    <td className="text-center py-2 px-2 font-bold text-blue-600 bg-blue-50">$643K</td>
                    <td className="text-center py-2 px-2 font-bold text-blue-600 bg-blue-50">33.2%</td>
                    <td className="text-center py-2 px-2 font-bold text-green-600">-$21K</td>
                    <td className="text-center py-2 px-2 border-r-4 border-gray-300">
                      <span className="inline-block px-2 py-1 bg-green-100 text-green-700 font-bold rounded">96.8%</span>
                    </td>
                    <td className="text-center py-2 px-2 text-gray-600 bg-purple-50">$5,348K</td>
                    <td className="text-center py-2 px-2 text-gray-600 bg-purple-50">32.1%</td>
                    <td className="text-center py-2 px-2 text-gray-600 bg-purple-50">$5,993K</td>
                    <td className="text-center py-2 px-2 text-gray-600 bg-purple-50">36.8%</td>
                    <td className="text-center py-2 px-2 text-red-600 bg-purple-50">+$644K</td>
                    <td className="text-center py-2 px-2 bg-purple-50">
                      <span className="inline-block px-2 py-1 bg-red-100 text-red-700 font-bold rounded">112.1%</span>
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="py-2 px-3 text-gray-800 font-medium border-r border-gray-300">영업이익</td>
                    <td className="text-center py-2 px-2 text-gray-600">-$111K</td>
                    <td className="text-center py-2 px-2 text-gray-600">적자</td>
                    <td className="text-center py-2 px-2 font-bold text-red-600 bg-red-50">-$389K</td>
                    <td className="text-center py-2 px-2 font-bold text-red-600 bg-red-50">적자</td>
                    <td className="text-center py-2 px-2 font-bold text-red-600">-$278K</td>
                    <td className="text-center py-2 px-2 border-r-4 border-gray-300">
                      <span className="inline-block px-2 py-1 bg-red-100 text-red-700 font-bold rounded">적자</span>
                    </td>
                    <td className="text-center py-2 px-2 text-gray-600 bg-purple-50">$235K</td>
                    <td className="text-center py-2 px-2 text-gray-600 bg-purple-50">1.4%</td>
                    <td className="text-center py-2 px-2 text-red-600 bg-purple-50">-$1,491K</td>
                    <td className="text-center py-2 px-2 text-red-600 bg-purple-50">-9.2%</td>
                    <td className="text-center py-2 px-2 text-red-600 bg-purple-50">-$1,726K</td>
                    <td className="text-center py-2 px-2 bg-purple-50">
                      <span className="inline-block px-2 py-1 bg-red-100 text-red-700 font-bold rounded">적자</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* 월별 추세 그래프 3개 */}
      <div className="mt-4 grid grid-cols-3 gap-4">
        {/* 월별 채널별 매출 추세 */}
        <div className="bg-white rounded-lg shadow-md p-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
            2025년 월별 채널별 매출 추세 (K USD)
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={[
              { month: '1월', 'US WHS': 89, 'US EC': 1069, 'EU EC': 90, 'License': 89 },
              { month: '2월', 'US WHS': 178, 'US EC': 957, 'EU EC': 65, 'License': 46 },
              { month: '3월', 'US WHS': 274, 'US EC': 1373, 'EU EC': 87, 'License': 83 },
              { month: '4월', 'US WHS': 210, 'US EC': 1287, 'EU EC': 94, 'License': 62 },
              { month: '5월', 'US WHS': 73, 'US EC': 1489, 'EU EC': 83, 'License': 51 },
              { month: '6월', 'US WHS': 37, 'US EC': 1559, 'EU EC': 69, 'License': 34 },
              { month: '7월', 'US WHS': 63, 'US EC': 1386, 'EU EC': 87, 'License': 96 },
              { month: '8월', 'US WHS': 166, 'US EC': 1226, 'EU EC': 42, 'License': 52 },
              { month: '9월', 'US WHS': 172, 'US EC': 1396, 'EU EC': 30, 'License': 92 },
              { month: '10월', 'US WHS': 202, 'US EC': 1615, 'EU EC': 48, 'License': 70 }
            ]} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} tickFormatter={(value) => value.toLocaleString()} />
              <Tooltip 
                formatter={(value, name) => [`${value}K`, name]}
                contentStyle={{ backgroundColor: "white", border: "1px solid #ccc", borderRadius: "4px", padding: "8px", fontSize: "11px" }}
              />
              <Bar dataKey="US WHS" stackId="a" fill="#C4B5FD" />
              <Bar dataKey="US EC" stackId="a" fill="#86EFAC" />
              <Bar dataKey="EU EC" stackId="a" fill="#FCD34D" />
              <Bar dataKey="License" stackId="a" fill="#93C5FD" />
            </BarChart>
          </ResponsiveContainer>
          
          {/* 범례 클릭 가능하게 만들기 */}
          <div className="mt-4">
            <div className="flex flex-wrap gap-2 justify-center">
              {[
                { name: '전체', color: '#A78BFA' },
                { name: 'US WHS', color: '#C4B5FD' },
                { name: 'US EC', color: '#86EFAC' },
                { name: 'EU EC', color: '#FCD34D' },
                { name: 'License', color: '#93C5FD' }
              ].map(channel => (
                <button
                  key={channel.name}
                  onClick={() => {
                    console.log('Clicked channel:', channel.name);
                    setSelectedChannel(selectedChannel === channel.name ? null : channel.name);
                  }}
                  className={`px-3 py-1.5 text-xs font-semibold rounded transition-all ${
                    selectedChannel === channel.name
                      ? 'ring-2 ring-blue-600 scale-105'
                      : 'hover:scale-105'
                  }`}
                  style={{ 
                    backgroundColor: channel.color,
                    color: '#1F2937'
                  }}
                >
                  {channel.name}
                </button>
              ))}
            </div>
            
            {selectedChannel && (
              <div className="mt-4">
                <div className="mb-2 text-xs text-gray-600">
                  선택된 채널: {selectedChannel}
                </div>
                {selectedChannel === '전체' ? (
                  <ResponsiveContainer width="100%" height={200}>
                    <LineChart data={months.map((month, idx) => ({
                      month,
                      usWhs: channelYOY['US WHS'][idx],
                      usEc: channelYOY['US EC'][idx],
                      euEc: channelYOY['EU EC'][idx],
                      license: channelYOY['License'][idx]
                    }))} margin={{ top: 10, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} domain={[0, 'auto']} tickFormatter={(value) => `${value}%`} />
                      <Tooltip 
                        formatter={(value, name) => [`${value}%`, name]}
                        contentStyle={{ backgroundColor: "white", border: "1px solid #ccc", borderRadius: "4px", fontSize: "11px" }}
                      />
                      <Legend wrapperStyle={{ fontSize: '10px' }} />
                      <Line type="monotone" dataKey="usWhs" stroke="#8B5CF6" strokeWidth={3} dot={{ r: 4 }} name="US WHS" />
                      <Line type="monotone" dataKey="usEc" stroke="#10B981" strokeWidth={3} dot={{ r: 4 }} name="US EC" />
                      <Line type="monotone" dataKey="euEc" stroke="#F59E0B" strokeWidth={3} dot={{ r: 4 }} name="EU EC" />
                      <Line type="monotone" dataKey="license" stroke="#3B82F6" strokeWidth={3} dot={{ r: 4 }} name="License" />
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <ResponsiveContainer width="100%" height={200}>
                    <LineChart data={months.map((month, idx) => ({
                      month,
                      yoy: channelYOY[selectedChannel]?.[idx]
                    }))} margin={{ top: 10, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} domain={[0, 'auto']} tickFormatter={(value) => `${value}%`} />
                      <Tooltip 
                        formatter={(value, name) => [`${value}%`, name]}
                        contentStyle={{ backgroundColor: "white", border: "1px solid #ccc", borderRadius: "4px", fontSize: "11px" }}
                      />
                      <Legend wrapperStyle={{ fontSize: '10px' }} />
                      <Line type="monotone" dataKey="yoy" stroke="#3B82F6" strokeWidth={3} dot={{ r: 4 }} name="YOY" />
                    </LineChart>
                  </ResponsiveContainer>
                )}
                
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full text-xs border-collapse">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border border-gray-300 px-2 py-1 text-left font-semibold">{selectedChannel === '전체' ? '채널' : selectedChannel}</th>
                        {months.map(month => (
                          <th key={month} className="border border-gray-300 px-2 py-1 text-center font-semibold">{month}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {selectedChannel === '전체' ? (
                        <>
                          {['US WHS', 'US EC', 'EU EC', 'License'].map(channel => (
                            <tr key={channel}>
                              <td className="border border-gray-300 px-2 py-1 font-semibold bg-blue-50">{channel}</td>
                              {channelYOY[channel].map((yoy, idx) => (
                                <td key={idx} className={`border border-gray-300 px-2 py-1 text-center font-bold ${yoy >= 100 ? 'text-green-600' : 'text-red-600'}`}>
                                  {yoy}%
                                </td>
                              ))}
                            </tr>
                          ))}
                        </>
                      ) : (
                        <tr>
                          <td className="border border-gray-300 px-2 py-1 font-semibold bg-blue-50">YOY</td>
                          {channelYOY[selectedChannel].map((yoy, idx) => (
                            <td key={idx} className={`border border-gray-300 px-2 py-1 text-center font-bold ${yoy >= 100 ? 'text-green-600' : 'text-red-600'}`}>
                              {yoy}%
                            </td>
                          ))}
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
          
          <div className="mt-3 grid grid-cols-3 gap-1">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-1.5">
              <h4 className="text-xs font-bold text-blue-800 mb-1">📈 주요 인사이트</h4>
              <div className="space-y-0.5 text-xs text-blue-700">
                <div>• US EC 월평균 $1,336K</div>
                <div>• 6월 최대 $1,559K</div>
                <div>• 10월 $1,615K 성장</div>
              </div>
            </div>
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-1.5">
              <h4 className="text-xs font-bold text-purple-800 mb-1">🎯 채널 트렌드</h4>
              <div className="space-y-0.5 text-xs text-purple-700">
                <div>• US EC: 안정적 성장</div>
                <div>• US WHS: 변동성 관리</div>
                <div>• EU EC: 감소 추세</div>
              </div>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-1.5">
              <h4 className="text-xs font-bold text-green-800 mb-1">💡 전략 포인트</h4>
              <div className="space-y-0.5 text-xs text-green-700">
                <div>• US EC 집중 강화</div>
                <div>• EU EC 회복 필요</div>
              </div>
            </div>
          </div>
        </div>

        {/* 월별 아이템별 매출 추세 */}
        <div className="bg-white rounded-lg shadow-md p-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <div className="w-2 h-2 bg-orange-500 rounded-full mr-2"></div>
            2025년 월별 아이템별 매출 추세 (K USD)
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={[
              { month: '1월', '25FW': 0, '25SS': 201, '24FW': 791, '24SS': 71, '과시즌': 274 },
              { month: '2월', '25FW': 0, '25SS': 403, '24FW': 654, '24SS': 50, '과시즌': 138 },
              { month: '3월', '25FW': 0, '25SS': 921, '24FW': 656, '24SS': 62, '과시즌': 178 },
              { month: '4월', '25FW': 0, '25SS': 1002, '24FW': 406, '24SS': 66, '과시즌': 158 },
              { month: '5월', '25FW': 0, '25SS': 1219, '24FW': 266, '24SS': 72, '과시즌': 139 },
              { month: '6월', '25FW': 0, '25SS': 1306, '24FW': 199, '24SS': 64, '과시즌': 130 },
              { month: '7월', '25FW': 154, '25SS': 871, '24FW': 424, '24SS': 62, '과시즌': 120 },
              { month: '8월', '25FW': 287, '25SS': 797, '24FW': 212, '24SS': 45, '과시즌': 145 },
              { month: '9월', '25FW': 421, '25SS': 814, '24FW': 152, '24SS': 61, '과시즌': 241 },
              { month: '10월', '25FW': 617, '25SS': 842, '24FW': 180, '24SS': 41, '과시즌': 185 }
            ]} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} tickFormatter={(value) => value.toLocaleString()} />
              <Tooltip 
                formatter={(value, name) => {
                  if (name === 'total') return null;
                  return [`${value}K`, name];
                }}
                contentStyle={{ backgroundColor: "white", border: "1px solid #ccc", borderRadius: "4px", padding: "8px", fontSize: "11px" }}
              />
              <Bar dataKey="25FW" stackId="a" fill="#FCA5A5" />
              <Bar dataKey="25SS" stackId="a" fill="#86EFAC" />
              <Bar dataKey="24FW" stackId="a" fill="#FCD34D" />
              <Bar dataKey="24SS" stackId="a" fill="#93C5FD" />
              <Bar dataKey="과시즌" stackId="a" fill="#D1D5DB" />
            </BarChart>
          </ResponsiveContainer>
          
          {/* 범례 클릭 가능하게 만들기 */}
          <div className="mt-4">
            <div className="flex flex-wrap gap-2 justify-center">
              {[
                { name: '전체', color: '#FB923C' },
                { name: '25FW', color: '#FCA5A5' },
                { name: '25SS', color: '#86EFAC' },
                { name: '24FW', color: '#FCD34D' },
                { name: '24SS', color: '#93C5FD' },
                { name: '과시즌', color: '#D1D5DB' }
              ].map(item => (
                <button
                  key={item.name}
                  onClick={() => setSelectedSalesItem(selectedSalesItem === item.name ? null : item.name)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded transition-all ${
                    selectedSalesItem === item.name
                      ? 'ring-2 ring-orange-600 scale-105'
                      : 'hover:scale-105'
                  }`}
                  style={{ 
                    backgroundColor: item.color,
                    color: '#1F2937'
                  }}
                >
                  {item.name}
                </button>
              ))}
            </div>
            
            {selectedSalesItem && (
              <div className="mt-4">
                {selectedSalesItem === '전체' ? (
                  <ResponsiveContainer width="100%" height={200}>
                    <LineChart data={months.map((month, idx) => ({
                      month,
                      fw25: salesItemYOY['25FW'][idx],
                      ss25: salesItemYOY['25SS'][idx],
                      fw24: salesItemYOY['24FW'][idx],
                      ss24: salesItemYOY['24SS'][idx],
                      past: salesItemYOY['과시즌'][idx]
                    }))} margin={{ top: 10, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} domain={[0, 'auto']} tickFormatter={(value) => `${value}%`} />
                      <Tooltip 
                        formatter={(value, name) => value ? [`${value}%`, name] : ['N/A', name]}
                        contentStyle={{ backgroundColor: "white", border: "1px solid #ccc", borderRadius: "4px", fontSize: "11px" }}
                      />
                      <Legend wrapperStyle={{ fontSize: '10px' }} />
                      <Line type="monotone" dataKey="fw25" stroke="#EF4444" strokeWidth={3} dot={{ r: 4 }} connectNulls name="25FW" />
                      <Line type="monotone" dataKey="ss25" stroke="#10B981" strokeWidth={3} dot={{ r: 4 }} connectNulls name="25SS" />
                      <Line type="monotone" dataKey="fw24" stroke="#F59E0B" strokeWidth={3} dot={{ r: 4 }} connectNulls name="24FW" />
                      <Line type="monotone" dataKey="ss24" stroke="#3B82F6" strokeWidth={3} dot={{ r: 4 }} connectNulls name="24SS" />
                      <Line type="monotone" dataKey="past" stroke="#9CA3AF" strokeWidth={3} dot={{ r: 4 }} connectNulls name="과시즌" />
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <ResponsiveContainer width="100%" height={200}>
                    <LineChart data={months.map((month, idx) => ({
                      month,
                      yoy: salesItemYOY[selectedSalesItem]?.[idx]
                    }))} margin={{ top: 10, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} domain={[0, 'auto']} tickFormatter={(value) => `${value}%`} />
                      <Tooltip 
                        formatter={(value, name) => value ? [`${value}%`, name] : ['N/A', name]}
                        contentStyle={{ backgroundColor: "white", border: "1px solid #ccc", borderRadius: "4px", fontSize: "11px" }}
                      />
                      <Legend wrapperStyle={{ fontSize: '10px' }} />
                      <Line type="monotone" dataKey="yoy" stroke="#EA580C" strokeWidth={3} dot={{ r: 4 }} connectNulls name="YOY" />
                    </LineChart>
                  </ResponsiveContainer>
                )}
                
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full text-xs border-collapse">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border border-gray-300 px-2 py-1 text-left font-semibold">{selectedSalesItem === '전체' ? '아이템' : selectedSalesItem}</th>
                        {months.map(month => (
                          <th key={month} className="border border-gray-300 px-2 py-1 text-center font-semibold">{month}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {selectedSalesItem === '전체' ? (
                        <>
                          {['25FW', '25SS', '24FW', '24SS', '과시즌'].map(item => (
                            <tr key={item}>
                              <td className="border border-gray-300 px-2 py-1 font-semibold bg-orange-50">{item}</td>
                              {salesItemYOY[item].map((yoy, idx) => (
                                <td key={idx} className={`border border-gray-300 px-2 py-1 text-center font-bold ${yoy === null || yoy === 0 ? 'text-gray-400' : yoy >= 100 ? 'text-green-600' : 'text-red-600'}`}>
                                  {yoy === null || yoy === 0 ? '-' : `${yoy}%`}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </>
                      ) : (
                        <tr>
                          <td className="border border-gray-300 px-2 py-1 font-semibold bg-orange-50">YOY</td>
                          {salesItemYOY[selectedSalesItem].map((yoy, idx) => (
                            <td key={idx} className={`border border-gray-300 px-2 py-1 text-center font-bold ${yoy === null || yoy === 0 ? 'text-gray-400' : yoy >= 100 ? 'text-green-600' : 'text-red-600'}`}>
                              {yoy === null || yoy === 0 ? '-' : `${yoy}%`}
                            </td>
                          ))}
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
          
          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className="bg-red-50 border border-red-200 rounded-lg p-2">
              <h4 className="text-xs font-bold text-red-800 mb-1">🔥 시즌 트렌드</h4>
              <div className="space-y-0.5 text-xs text-red-700">
                <div>• 25SS: 5월 피크 $1,306K</div>
                <div>• 25FW: 7월 출시 지속 성장</div>
                <div>• 24FW: 자연 감소 추세</div>
              </div>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-2">
              <h4 className="text-xs font-bold text-blue-800 mb-1">👔 성과 분석</h4>
              <div className="space-y-0.5 text-xs text-blue-700">
                <div>• 25SS: 565% YOY (6월)</div>
                <div>• 24FW: 383% YOY (10월)</div>
                <div>• 과시즌: 높은 변동성</div>
              </div>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-2">
              <h4 className="text-xs font-bold text-amber-800 mb-1">⚡ 핵심 액션</h4>
              <div className="space-y-0.5 text-xs text-amber-700">
                <div>• 25FW 판촉 강화 필요</div>
                <div>• 과시즌 재고 소진 관리</div>
                <div>• 26SS 준비 시작</div>
              </div>
            </div>
          </div>
        </div>

        {/* 월별 아이템별 재고 추세 (이동됨) */}
        <div className="bg-white rounded-lg shadow-md p-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <div className="w-2 h-2 bg-purple-500 rounded-full mr-2"></div>
            2025년 월별 아이템별 재고 추세 (TAG, K USD)
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={[
              { month: '1월', '25FW': 0, '25SS': 7721, '24FW': 9508, '24SS': 1235, '과시즌': 1597 },
              { month: '2월', '25FW': 0, '25SS': 21488, '24FW': 7523, '24SS': 921, '과시즌': 2048 },
              { month: '3월', '25FW': 126, '25SS': 22927, '24FW': 6929, '24SS': 891, '과시즌': 2034 },
              { month: '4월', '25FW': 125, '25SS': 24169, '24FW': 6122, '24SS': 1232, '과시즌': 2187 },
              { month: '5월', '25FW': 149, '25SS': 22438, '24FW': 5605, '24SS': 1072, '과시즌': 2125 },
              { month: '6월', '25FW': 449, '25SS': 20385, '24FW': 5206, '24SS': 940, '과시즌': 2058 },
              { month: '7월', '25FW': 7933, '25SS': 18866, '24FW': 4206, '24SS': 779, '과시즌': 2216 },
              { month: '8월', '25FW': 15436, '25SS': 17108, '24FW': 3309, '24SS': 648, '과시즌': 2602 },
              { month: '9월', '25FW': 20417, '25SS': 15435, '24FW': 2469, '24SS': 541, '과시즌': 3844 },
              { month: '10월', '25FW': 19602, '25SS': 13172, '24FW': 2406, '24SS': 382, '과시즌': 3193 }
            ]} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} tickFormatter={(value) => value.toLocaleString()} />
              <Tooltip 
                formatter={(value, name) => {
                  if (name === 'total') return null;
                  return [`${value}K`, name];
                }}
                contentStyle={{ backgroundColor: "white", border: "1px solid #ccc", borderRadius: "4px", padding: "8px", fontSize: "11px" }}
              />
              <Bar dataKey="25FW" stackId="a" fill="#FCA5A5" />
              <Bar dataKey="25SS" stackId="a" fill="#86EFAC" />
              <Bar dataKey="24FW" stackId="a" fill="#FCD34D" />
              <Bar dataKey="24SS" stackId="a" fill="#93C5FD" />
              <Bar dataKey="과시즌" stackId="a" fill="#D1D5DB" />
            </BarChart>
          </ResponsiveContainer>
          
          {/* 범례 클릭 가능하게 만들기 */}
          <div className="mt-4">
            <div className="flex flex-wrap gap-2 justify-center">
              {[
                { name: '전체', color: '#A855F7' },
                { name: '25FW', color: '#FCA5A5' },
                { name: '25SS', color: '#86EFAC' },
                { name: '24FW', color: '#FCD34D' },
                { name: '24SS', color: '#93C5FD' },
                { name: '과시즌', color: '#D1D5DB' }
              ].map(item => (
                <button
                  key={item.name}
                  onClick={() => setSelectedInventoryItem(selectedInventoryItem === item.name ? null : item.name)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded transition-all ${
                    selectedInventoryItem === item.name
                      ? 'ring-2 ring-purple-600 scale-105'
                      : 'hover:scale-105'
                  }`}
                  style={{ 
                    backgroundColor: item.color,
                    color: '#1F2937'
                  }}
                >
                  {item.name}
                </button>
              ))}
            </div>
            
            {selectedInventoryItem && (
              <div className="mt-4">
                {selectedInventoryItem === '전체' ? (
                  <ResponsiveContainer width="100%" height={200}>
                    <LineChart data={months.map((month, idx) => ({
                      month,
                      fw25: inventoryItemYOY['25FW'][idx],
                      ss25: inventoryItemYOY['25SS'][idx],
                      fw24: inventoryItemYOY['24FW'][idx],
                      ss24: inventoryItemYOY['24SS'][idx],
                      past: inventoryItemYOY['과시즌'][idx]
                    }))} margin={{ top: 10, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} domain={[0, 'auto']} tickFormatter={(value) => `${value}%`} />
                      <Tooltip 
                        formatter={(value, name) => value ? [`${value}%`, name] : ['N/A', name]}
                        contentStyle={{ backgroundColor: "white", border: "1px solid #ccc", borderRadius: "4px", fontSize: "11px" }}
                      />
                      <Legend wrapperStyle={{ fontSize: '10px' }} />
                      <Line type="monotone" dataKey="fw25" stroke="#EF4444" strokeWidth={3} dot={{ r: 4 }} connectNulls name="25FW" />
                      <Line type="monotone" dataKey="ss25" stroke="#10B981" strokeWidth={3} dot={{ r: 4 }} connectNulls name="25SS" />
                      <Line type="monotone" dataKey="fw24" stroke="#F59E0B" strokeWidth={3} dot={{ r: 4 }} connectNulls name="24FW" />
                      <Line type="monotone" dataKey="ss24" stroke="#3B82F6" strokeWidth={3} dot={{ r: 4 }} connectNulls name="24SS" />
                      <Line type="monotone" dataKey="past" stroke="#9CA3AF" strokeWidth={3} dot={{ r: 4 }} connectNulls name="과시즌" />
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <ResponsiveContainer width="100%" height={200}>
                    <LineChart data={months.map((month, idx) => ({
                      month,
                      yoy: inventoryItemYOY[selectedInventoryItem]?.[idx]
                    }))} margin={{ top: 10, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} domain={[0, 'auto']} tickFormatter={(value) => `${value}%`} />
                      <Tooltip 
                        formatter={(value, name) => value ? [`${value}%`, name] : ['N/A', name]}
                        contentStyle={{ backgroundColor: "white", border: "1px solid #ccc", borderRadius: "4px", fontSize: "11px" }}
                      />
                      <Legend wrapperStyle={{ fontSize: '10px' }} />
                      <Line type="monotone" dataKey="yoy" stroke="#9333EA" strokeWidth={3} dot={{ r: 4 }} connectNulls name="YOY" />
                    </LineChart>
                  </ResponsiveContainer>
                )}
                
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full text-xs border-collapse">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border border-gray-300 px-2 py-1 text-left font-semibold">{selectedInventoryItem === '전체' ? '아이템' : selectedInventoryItem}</th>
                        {months.map(month => (
                          <th key={month} className="border border-gray-300 px-2 py-1 text-center font-semibold">{month}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {selectedInventoryItem === '전체' ? (
                        <>
                          {['25FW', '25SS', '24FW', '24SS', '과시즌'].map(item => (
                            <tr key={item}>
                              <td className="border border-gray-300 px-2 py-1 font-semibold bg-purple-50">{item}</td>
                              {inventoryItemYOY[item].map((yoy, idx) => (
                                <td key={idx} className={`border border-gray-300 px-2 py-1 text-center font-bold ${yoy === null || yoy === 0 ? 'text-gray-400' : yoy >= 100 ? 'text-red-600' : 'text-green-600'}`}>
                                  {yoy === null || yoy === 0 ? '-' : `${yoy}%`}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </>
                      ) : (
                        <tr>
                          <td className="border border-gray-300 px-2 py-1 font-semibold bg-purple-50">YOY</td>
                          {inventoryItemYOY[selectedInventoryItem].map((yoy, idx) => (
                            <td key={idx} className={`border border-gray-300 px-2 py-1 text-center font-bold ${yoy === null || yoy === 0 ? 'text-gray-400' : yoy >= 100 ? 'text-red-600' : 'text-green-600'}`}>
                              {yoy === null || yoy === 0 ? '-' : `${yoy}%`}
                            </td>
                          ))}
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
          
          {/* 인사이트 카드 이동 */}
          <div className="mt-3 grid grid-cols-3 gap-1">
            <div className="bg-red-50 border border-red-200 rounded-lg p-1.5">
              <h4 className="text-xs font-bold text-red-800 mb-1">🚨 Critical Alert</h4>
              <div className="space-y-0.5 text-xs text-red-700">
                <div>• 25FW 재고 급증</div>
                <div>• 9월 $20,417K → 10월 $19,602K</div>
                <div>• 25SS 514% YOY (10월)</div>
              </div>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-1.5">
              <h4 className="text-xs font-bold text-green-800 mb-1">✅ Positive Sign</h4>
              <div className="space-y-0.5 text-xs text-green-700">
                <div>• 24FW 지속 감소</div>
                <div>• $9,508K → $2,406K</div>
                <div>• 24SS 소진 양호</div>
              </div>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-1.5">
              <h4 className="text-xs font-bold text-blue-800 mb-1">💡 Key Insight</h4>
              <div className="space-y-0.5 text-xs text-blue-700">
                <div>• 총재고 10월 $38,777K</div>
                <div>• 25FW 비중 50.5%</div>
                <div>• 과시즌 관리 필요</div>
              </div>
            </div>
          </div>
        </div>
      </div>






      {/* 비용요약 섹션 */}
      <div className="mt-4 bg-white rounded-lg shadow-md p-4">
        <div className="flex items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center">
            <div className="w-2 h-2 bg-emerald-500 rounded-full mr-2"></div>
            비용요약
          </h3>
        </div>
        
        <div className="grid grid-cols-5 gap-4">
          {/* 전체 */}
          <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-lg shadow-md p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="text-sm font-semibold text-emerald-800">전체 비용</div>
              
              {/* 당월/누적 토글 버튼 */}
              <div className="flex gap-1">
                <button
                  onClick={() => setExpenseType('당월')}
                  className={`px-2 py-0.5 text-xs font-semibold rounded transition-colors ${
                    expenseType === '당월'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                  }`}
                >
                  당월
                </button>
                <button
                  onClick={() => setExpenseType('누적')}
                  className={`px-2 py-0.5 text-xs font-semibold rounded transition-colors ${
                    expenseType === '누적'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                  }`}
                >
                  누적
                </button>
              </div>
            </div>
            
            {expenseType === '당월' ? (
              <>
                <div className="text-2xl font-bold mb-2 text-emerald-900">$643K</div>
                <div className="text-xs mb-3 text-blue-600">YOY 97% (▼ $21K)</div>
                
                <div className="border-t pt-3 space-y-1.5 border-emerald-200">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-emerald-700">매출 대비 비율</span>
                    <span className="text-xs font-semibold text-emerald-900">33.2%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-emerald-700">전년 비율</span>
                    <span className="text-xs font-semibold text-emerald-900">39.5%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-emerald-700">매출 대비 비율 전년대비</span>
                    <span className="text-xs font-semibold text-green-600">▼ 6.3%p</span>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="text-2xl font-bold mb-2 text-emerald-900">$5,993K</div>
                <div className="text-xs mb-3 text-red-600">YOY 112% (▲ $644K)</div>
                
                <div className="border-t pt-3 space-y-1.5 border-emerald-200">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-emerald-700">매출 대비 비율</span>
                    <span className="text-xs font-semibold text-emerald-900">36.8%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-emerald-700">전년 비율</span>
                    <span className="text-xs font-semibold text-emerald-900">32.1%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-emerald-700">매출 대비 비율 전년대비</span>
                    <span className="text-xs font-semibold text-red-600">▲ 4.7%p</span>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* 인건비 */}
          <div className="bg-white rounded-lg shadow-md p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="text-sm font-semibold text-gray-700">인건비</div>
              <div className="text-xs font-bold px-2 py-1 rounded bg-blue-100 text-blue-700">
                {expenseType}
              </div>
            </div>
            
            {expenseType === '당월' ? (
              <>
                <div className="text-2xl font-bold mb-2 text-gray-800">$361K</div>
                <div className="text-xs mb-3 text-blue-600">YOY 86% (▼ $61K)</div>
                
                <div className="border-t pt-3 space-y-1.5 border-gray-200">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">매출 대비 비율 당월</span>
                    <span className="text-xs font-semibold text-gray-800">18.7%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">전년 비율</span>
                    <span className="text-xs font-semibold text-gray-800">25.1%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">매출 대비 비율 전년대비</span>
                    <span className="text-xs font-semibold text-green-600">▼6.5%p</span>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="text-2xl font-bold mb-2 text-gray-800">$3,471K</div>
                <div className="text-xs mb-3 text-red-600">YOY 102% (▲ $57K)</div>
                
                <div className="border-t pt-3 space-y-1.5 border-gray-200">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">매출 대비 비율 누적</span>
                    <span className="text-xs font-semibold text-gray-800">21.3%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">전년 비율</span>
                    <span className="text-xs font-semibold text-gray-800">20.5%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">매출 대비 비율 전년대비</span>
                    <span className="text-xs font-semibold text-red-600">▲0.8%p</span>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* 광고비 */}
          <div className="bg-white rounded-lg shadow-md p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="text-sm font-semibold text-gray-700">광고비</div>
              <div className="text-xs font-bold px-2 py-1 rounded bg-purple-100 text-purple-700">
                {expenseType}
              </div>
            </div>
            
            {expenseType === '당월' ? (
              <>
                <div className="text-2xl font-bold mb-2 text-gray-800">$62K</div>
                <div className="text-xs mb-3 text-blue-600">YOY 87% (▼ $9K)</div>
                
                <div className="border-t pt-3 space-y-1.5 border-gray-200">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">매출 대비 비율 당월</span>
                    <span className="text-xs font-semibold text-gray-800">3.2%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">전년 비율</span>
                    <span className="text-xs font-semibold text-gray-800">4.2%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">매출 대비 비율 전년대비</span>
                    <span className="text-xs font-semibold text-green-600">▼1.0%p</span>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="text-2xl font-bold mb-2 text-gray-800">$817K</div>
                <div className="text-xs mb-3 text-red-600">YOY 166% (▲ $325K)</div>
                
                <div className="border-t pt-3 space-y-1.5 border-gray-200">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">매출 대비 비율 누적</span>
                    <span className="text-xs font-semibold text-gray-800">5.0%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">전년 비율</span>
                    <span className="text-xs font-semibold text-gray-800">3.0%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">매출 대비 비율 전년대비</span>
                    <span className="text-xs font-semibold text-red-600">▲2.1%p</span>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* 지급수수료 */}
          <div className="bg-white rounded-lg shadow-md p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="text-sm font-semibold text-gray-700">지급수수료</div>
              <div className="text-xs font-bold px-2 py-1 rounded bg-orange-100 text-orange-700">
                {expenseType}
              </div>
            </div>
            
            {expenseType === '당월' ? (
              <>
                <div className="text-2xl font-bold mb-2 text-gray-800">$121K</div>
                <div className="text-xs mb-3 text-red-600">YOY 112% (▲ $13K)</div>
                
                <div className="border-t pt-3 space-y-1.5 border-gray-200">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">매출 대비 비율 당월</span>
                    <span className="text-xs font-semibold text-gray-800">6.2%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">전년 비율</span>
                    <span className="text-xs font-semibold text-gray-800">6.4%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">매출 대비 비율 전년대비</span>
                    <span className="text-xs font-semibold text-green-600">▼0.2%p</span>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="text-2xl font-bold mb-2 text-gray-800">$1,032K</div>
                <div className="text-xs mb-3 text-red-600">YOY 122% (▲ $187K)</div>
                
                <div className="border-t pt-3 space-y-1.5 border-gray-200">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">매출 대비 비율 누적</span>
                    <span className="text-xs font-semibold text-gray-800">6.4%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">전년 비율</span>
                    <span className="text-xs font-semibold text-gray-800">5.1%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">매출 대비 비율 전년대비</span>
                    <span className="text-xs font-semibold text-red-600">▲1.3%p</span>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* 운반비 */}
          <div className="bg-white rounded-lg shadow-md p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="text-sm font-semibold text-gray-700">운반비</div>
              <div className="text-xs font-bold px-2 py-1 rounded bg-pink-100 text-pink-700">
                {expenseType}
              </div>
            </div>
            
            {expenseType === '당월' ? (
              <>
                <div className="text-2xl font-bold mb-2 text-gray-800">$119K</div>
                <div className="text-xs mb-3 text-red-600">YOY 121% (▲ $20K)</div>
                
                <div className="border-t pt-3 space-y-1.5 border-gray-200">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">US EC 건당 운반비</span>
                    <span className="text-xs font-semibold text-gray-800">$8.96</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">EU EC 건당 운반비</span>
                    <span className="text-xs font-semibold text-gray-800">$9.12</span>
                  </div>
                  <div className="mt-2 pt-2 border-t border-gray-200">
                    <div className="text-xs text-gray-600">
                      EU 전년 고객부담율 25% → 당년 고객부담율 75%로 당월 EU 운반비 US운반비와 비슷한 수준
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="text-2xl font-bold mb-2 text-gray-800">$809K</div>
                <div className="text-xs mb-3 text-blue-600">YOY 86% (▼ $133K)</div>
                
                <div className="border-t pt-3 space-y-1.5 border-gray-200">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">US EC 건당 25년 평균 운반비</span>
                    <span className="text-xs font-semibold text-gray-800">$7.93</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">EU EC 건당 25년 평균 운반비</span>
                    <span className="text-xs font-semibold text-gray-800">$11.20</span>
                  </div>
                  <div className="mt-2 pt-2 border-t border-gray-200">
                    <div className="text-xs text-gray-600">
                      EU 전년 고객부담율 25% → 당년 고객부담율 75%로 당월 EU 운반비 US운반비와 비슷한 수준
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
        </>
      )}
    </div>
  );
};

export default CEOReport;