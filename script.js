/* =========================================
   MathJax Configuration
   ========================================= */
// 必須在 MathJax 腳本載入前定義
window.MathJax = {
    tex: {
      inlineMath: [['$', '$'], ['\\(', '\\)']],
      displayMath: [['$$', '$$'], ['\\[', '\\]']],
      processEscapes: true
    },
    svg: {
      fontCache: 'global'
    },
    options: {
      enableMenu: false
    }
};

/* =========================================
   UI Logic (Sidebar)
   ========================================= */
function toggleMenu() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.querySelector('.sidebar-overlay');
    sidebar.classList.toggle('active');
    overlay.classList.toggle('active');
}

/* =========================================
   Chart.js Logic
   ========================================= */

// 確保 DOM 載入完成後再繪製圖表
document.addEventListener('DOMContentLoaded', function() {
    
    // Chart.js 全局設定
    Chart.defaults.font.family = '-apple-system, "Microsoft JhengHei", sans-serif';
    Chart.defaults.font.size = 13;
    Chart.defaults.color = '#86868b';
    Chart.defaults.scale.grid.color = '#f0f0f5';

    // ------------------------------------------------------
    // Q1 Chart: 靜止心率與運動時數
    // 註：這是理論模型的視覺化，數據保持硬編碼
    // ------------------------------------------------------
    const ctxQ1 = document.getElementById('chartQ1').getContext('2d');
    new Chart(ctxQ1, {
        type: 'line',
        data: {
            labels: [0, 2, 4, 6, 8, 10],
            datasets: [
                {
                    label: '女性 (G=0)',
                    data: [80, 78, 76, 74, 72, 70], // 模擬數據：截距80, 斜率-2
                    borderColor: '#ff3b30',
                    backgroundColor: '#ff3b30',
                    borderWidth: 3,
                    tension: 0,
                    pointRadius: 5,
                    pointHoverRadius: 8
                },
                {
                    label: '男性 (G=1)',
                    data: [75, 72, 69, 66, 63, 60], // 模擬數據：截距75, 斜率-3
                    borderColor: '#0071e3',
                    backgroundColor: '#0071e3',
                    borderWidth: 3,
                    tension: 0,
                    pointRadius: 5,
                    pointHoverRadius: 8
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: { display: true, text: '運動時數對靜止心率的邊際效果', font: {size: 16, weight: 'bold'} },
                tooltip: { mode: 'index', intersect: false }
            },
            scales: {
                y: { title: { display: true, text: '靜止心率 (R)' }, min: 40, max: 85 },
                x: { title: { display: true, text: '每週運動時數 (Hours)' } }
            }
        }
    });

    // ------------------------------------------------------
    // Q2 Chart: 睡眠 vs 工作
    // ------------------------------------------------------
    const lineDataQ2 = [{x: 0, y: 3586}, {x: 4800, y: 2863}]; // 迴歸線端點 (基於報告係數)
    const ctxQ2 = document.getElementById('chartQ2').getContext('2d');
    new Chart(ctxQ2, {
        type: 'scatter',
        data: {
            datasets: [
                {
                    type: 'line',
                    label: '迴歸預測線 (Slope = -0.15)',
                    data: lineDataQ2,
                    borderColor: '#f59e2b',
                    borderWidth: 3,
                    pointRadius: 0,
                    fill: false
                },
                {
                    label: '觀測樣本',
                    data: q2_data, // 來自 data.js 的真實數據
                    backgroundColor: 'rgba(0, 0, 0, 0.1)',
                    pointRadius: 3,
                    pointHoverRadius: 6,
                    pointHoverBackgroundColor: '#0071e3'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: { display: true, text: '睡眠時間 vs 工作時間 (Trade-off)', font: {size: 16, weight: 'bold'} },
                legend: { position: 'top' }
            },
            scales: {
                x: { title: { display: true, text: '每週工作 (min)' }, type: 'linear', position: 'bottom' },
                y: { title: { display: true, text: '每週睡眠 (min)' } }
            }
        }
    });

    // ------------------------------------------------------
    // Q3 Chart: 價格歧視 (Psoda vs Prpblck)
    // ------------------------------------------------------
    const lineDataQ3 = [{x: 0, y: 0.956}, {x: 1, y: 1.071}]; // 趨勢線端點 (基於報告係數)
    const ctxQ3 = document.getElementById('chartQ3').getContext('2d');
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
                    pointRadius: 0
                },
                {
                    label: '分店數據',
                    data: q3_data, // 來自 data.js 的真實數據
                    backgroundColor: 'rgba(0, 113, 227, 0.5)',
                    pointRadius: 5,
                    pointHoverRadius: 8,
                    pointHoverBackgroundColor: '#0071e3'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: { display: true, text: '蘇打水價格 vs 黑人人口比例', font: {size: 16, weight: 'bold'} }
            },
            scales: {
                x: { title: { display: true, text: '黑人人口比例 (prpblck)' }, min: 0, max: 1 },
                y: { title: { display: true, text: '蘇打水價格 (USD)' } }
            }
        }
    });

    // ------------------------------------------------------
    // Q3(f) Chart: log(income) vs prppov (真實數據)
    // ------------------------------------------------------
    // 這裡直接使用 data.js 中的 q3f_data，不再動態生成模擬數據
    
    const ctxQ3f = document.getElementById('chartQ3f').getContext('2d');
    new Chart(ctxQ3f, {
        type: 'scatter',
        data: {
            datasets: [
                {
                    label: '地區樣本',
                    data: q3f_data, // 來自 data.js 的真實數據
                    backgroundColor: 'rgba(215, 58, 73, 0.6)', 
                    pointRadius: 5,
                    pointHoverRadius: 8
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: { display: true, text: 'log(income) 與 prppov 高度負相關示意圖', font: {size: 16, weight: 'bold'} },
                legend: { display: false }
            },
            scales: {
                x: { title: { display: true, text: 'log(income) - 收入對數' } },
                y: { title: { display: true, text: 'prppov - 貧窮比例' }, min: 0 }
            }
        }
    });

    // ------------------------------------------------------
    // Q4 Chart: 產檢次數與體重的非線性關係
    // ------------------------------------------------------
    const ctxQ4 = document.getElementById('chartQ4').getContext('2d');
    new Chart(ctxQ4, {
        type: 'line',
        data: {
            labels: q4_labels, // 來自 data.js
            datasets: [{
                label: '預測體重 (Log scale)',
                data: q4_data, // 來自 data.js
                borderColor: '#28a745',
                backgroundColor: 'rgba(40, 167, 69, 0.1)',
                borderWidth: 3,
                fill: true,
                pointRadius: 0,
                pointHoverRadius: 6,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: { display: true, text: '產檢次數與體重的非線性關係 (倒U型曲線)', font: {size: 16, weight: 'bold'} },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return 'Log Weight: ' + context.parsed.y.toFixed(4);
                        }
                    }
                }
            },
            scales: {
                x: { title: { display: true, text: '產檢次數 (npvis)' } },
                y: { title: { display: true, text: 'Log Birth Weight' } }
            }
        }
    });

});