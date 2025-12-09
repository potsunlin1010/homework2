// charts.js - 圖表繪製與互動邏輯

// =========================================
// Chart.js 預設配置
// =========================================
Chart.defaults.font.family = "'SF Pro Text', 'Helvetica Neue', 'Microsoft JhengHei', sans-serif";
Chart.defaults.color = '#666';
Chart.defaults.scale.grid.color = 'rgba(0,0,0,0.05)';

document.addEventListener('DOMContentLoaded', function() {
    
    // Q3: 蘇打水價格 vs 黑人人口比例 (Scatter with Line)
    const ctxQ3 = document.getElementById('chartQ3').getContext('2d');
    
    // 準備混合圖表的數據集
    // 散佈點數據 (來自 data.js 的 q3_data)
    // 線性數據 (來自 data.js 的 lineDataQ3)
    
    new Chart(ctxQ3, {
        type: 'scatter',
        data: {
            datasets: [
                {
                    type: 'line',
                    label: '趨勢線',
                    data: lineDataQ3,
                    borderColor: '#1d1d1f',
                    borderWidth: 2,
                    pointRadius: 0,
                    tension: 0
                },
                {
                    label: '分店數據',
                    data: q3_data,
                    backgroundColor: 'rgba(0, 113, 227, 0.5)', // 品牌藍
                    pointRadius: 5,
                    pointHoverRadius: 8,
                    pointHoverBackgroundColor: '#0071e3',
                    borderColor: 'rgba(0, 113, 227, 0.2)',
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: { 
                    display: true, 
                    text: '蘇打水價格 vs 黑人人口比例', 
                    font: {size: 16, weight: 'bold'},
                    padding: {bottom: 20}
                },
                legend: {
                    position: 'bottom'
                },
                tooltip: {
                    backgroundColor: 'rgba(0,0,0,0.8)',
                    padding: 10,
                    cornerRadius: 8,
                    callbacks: {
                        label: function(context) {
                            if (context.dataset.type === 'line') return null;
                            return `Price: $${context.parsed.y}, Black%: ${context.parsed.x}`;
                        }
                    }
                }
            },
            scales: {
                x: { 
                    type: 'linear', 
                    position: 'bottom', 
                    title: { display: true, text: 'prpblck - 黑人人口比例' },
                    min: 0
                },
                y: { 
                    title: { display: true, text: '蘇打水價格 (USD)' } 
                }
            }
        }
    });

    // Q3(f): log(income) vs prppov (Scatter - Real Data)
    const ctxQ3f = document.getElementById('chartQ3f').getContext('2d');
    
    // 計算回歸線 (簡單線性回歸 y = mx + b) 用於視覺輔助
    // 這裡我們直接計算簡單的趨勢線點，基於數據
    // n=409, 簡單計算 sums
    let sumX = 0, sumY = 0, sumXY = 0, sumXX = 0;
    let n = q3f_data.length;
    q3f_data.forEach(p => {
        sumX += p.x;
        sumY += p.y;
        sumXY += p.x * p.y;
        sumXX += p.x * p.x;
    });
    
    let slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
    let intercept = (sumY - slope * sumX) / n;
    
    // 生成趨勢線的頭尾點
    let minX = Math.min(...q3f_data.map(p => p.x));
    let maxX = Math.max(...q3f_data.map(p => p.x));
    let trendLineData = [
        {x: minX, y: slope * minX + intercept},
        {x: maxX, y: slope * maxX + intercept}
    ];

    new Chart(ctxQ3f, {
        type: 'scatter',
        data: {
            datasets: [
                {
                    type: 'line',
                    label: '趨勢線 (Trend)',
                    data: trendLineData,
                    borderColor: '#d73a49', // 紅色警告色，表示負相關
                    borderWidth: 2,
                    pointRadius: 0,
                    borderDash: [5, 5] // 虛線
                },
                {
                    label: '觀測值 (N=409)',
                    data: q3f_data,
                    backgroundColor: 'rgba(0, 113, 227, 0.4)', // 增加透明度以顯示重疊
                    pointRadius: 3, // 縮小點的大小
                    pointHoverRadius: 6,
                    borderColor: 'rgba(0, 113, 227, 0.6)',
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: { 
                    display: true, 
                    text: 'log(income) 與 prppov 相關性分析 (真實數據)', 
                    font: {size: 16, weight: 'bold'},
                    padding: {bottom: 20}
                },
                legend: { position: 'bottom' },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                             if (context.dataset.type === 'line') return null;
                            return `log(Inc): ${context.parsed.x.toFixed(2)}, Pov: ${context.parsed.y.toFixed(3)}`;
                        }
                    }
                }
            },
            scales: {
                x: { 
                    title: { display: true, text: 'log(income) - 收入對數', font: {weight: 'bold'} },
                    grid: { color: '#f0f0f0' }
                },
                y: { 
                    title: { display: true, text: 'prppov - 貧窮比例', font: {weight: 'bold'} }, 
                    min: 0,
                    grid: { color: '#f0f0f0' }
                }
            }
        }
    });

    // Q4 Chart: 產檢次數與體重關係
    const ctxQ4 = document.getElementById('chartQ4').getContext('2d');
    new Chart(ctxQ4, {
        type: 'line',
        data: {
            labels: q4_labels,
            datasets: [{
                label: '預測體重 (Log scale)',
                data: q4_data,
                borderColor: '#34c759', // 綠色 (Apple Success Green)
                backgroundColor: 'rgba(52, 199, 89, 0.1)',
                borderWidth: 3,
                fill: true,
                pointRadius: 0,
                pointHoverRadius: 6,
                tension: 0.4 // 平滑曲線
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: { 
                    display: true, 
                    text: '產檢次數與體重的非線性關係 (倒U型曲線)', 
                    font: {size: 16, weight: 'bold'},
                    padding: {bottom: 20}
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            return 'Log Weight: ' + context.parsed.y.toFixed(4);
                        }
                    }
                },
                legend: { display: false }
            },
            scales: {
                x: { 
                    title: { display: true, text: 'npvis - 產檢次數' },
                    grid: { display: false }
                },
                y: { 
                    title: { display: true, text: 'log(bwght)' },
                    suggestedMin: 8.0
                }
            },
            interaction: {
                mode: 'nearest',
                axis: 'x',
                intersect: false
            }
        }
    });
});

// =========================================
// 側邊選單互動邏輯
// =========================================
function toggleMenu() {
    const sidebar = document.getElementById('mySidebar');
    sidebar.classList.toggle('active');
}

// 點擊選單外區域關閉選單
document.addEventListener('click', function(event) {
    const sidebar = document.getElementById('mySidebar');
    const menuToggle = document.querySelector('.menu-toggle');
    
    if (!sidebar.contains(event.target) && !menuToggle.contains(event.target) && sidebar.classList.contains('active')) {
        sidebar.classList.remove('active');
    }
});