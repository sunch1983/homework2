// ========== 資料模擬 ==========
const mockData = {
    devices: {
        ac: { name: '冷氣', status: true, power: 1200, icon: '❄️' },
        light: { name: '燈', status: true, power: 240, icon: '💡' },
        tv: { name: '電視', status: true, power: 420, icon: '📺' },
        fridge: { name: '冰箱', status: true, power: 540, icon: '🧊' },
        washer: { name: '洗衣機', status: false, power: 2000, icon: '🌊' },
        heater: { name: '熱水器', status: false, power: 3000, icon: '♨️' }
    },
    weeklyUsage: [156.5, 168.3, 145.2, 172.4, 158.9, 164.1, 151.8],
    weekDays: ['星期一', '星期二', '星期三', '星期四', '星期五', '星期六', '星期日'],
    monthlyUsage: [145.2, 152.3, 168.4, 155.6, 171.2, 163.8, 158.9, 175.4, 169.2, 
                   160.1, 174.3, 182.5, 158.7, 171.9, 165.3, 179.8, 173.2, 168.5,
                   180.1, 172.4, 167.8, 176.5, 181.3, 170.9, 164.2, 178.6, 185.2,
                   172.1, 169.4, 183.7],
    monthDays: Array.from({length: 30}, (_, i) => `${i + 1}日`),
    hourlyUsage: [
        15.2, 13.8, 12.1, 11.5, 10.8, 12.3, 18.5, 25.6, 32.4, 38.7,
        41.2, 39.8, 37.5, 35.2, 36.8, 40.5, 45.2, 43.1, 38.9, 35.6,
        32.4, 28.9, 24.3, 18.7
    ],
    hours: Array.from({length: 24}, (_, i) => `${i}:00`)
};

// ========== 應用程式狀態 ==========
let appState = {
    currentPeriod: 'week',
    devices: {...mockData.devices},
    updateInterval: null
};

// ========== 初始化 ==========
document.addEventListener('DOMContentLoaded', () => {
    initializeCharts();
    initializeEventListeners();
    updateTime();
    startTimeUpdater();
    updateDeviceCards();
});

// ========== 時間更新 ==========
function updateTime() {
    const now = new Date();
    const options = {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    };
    const timeString = now.toLocaleString('zh-TW', options);
    document.getElementById('currentTime').textContent = timeString;
}

function startTimeUpdater() {
    setInterval(updateTime, 1000);
}

// ========== 圖表初始化 ==========
function initializeCharts() {
    createUsageChart();
    createPeakHourChart();
}

function createUsageChart() {
    const isWeek = appState.currentPeriod === 'week';
    const data = isWeek ? mockData.weeklyUsage : mockData.monthlyUsage;
    const categories = isWeek ? mockData.weekDays : mockData.monthDays;
    
    const totalUsage = data.reduce((a, b) => a + b, 0).toFixed(1);
    const avgUsage = (totalUsage / data.length).toFixed(1);
    
    document.getElementById('totalUsage').textContent = `${totalUsage} kWh`;
    document.getElementById('avgUsage').textContent = `${avgUsage} kWh`;

    Highcharts.chart('usageChart', {
        chart: {
            type: 'column',
            backgroundColor: 'transparent',
            style: {
                fontFamily: 'Segoe UI, sans-serif'
            },
            height: 250
        },
        credits: {
            enabled: false
        },
        title: {
            text: null
        },
        xAxis: {
            categories: categories,
            crosshair: true,
            labels: {
                style: {
                    color: '#b0bec5',
                    fontSize: '11px'
                }
            },
            lineColor: '#37474f',
            gridLineColor: '#37474f'
        },
        yAxis: {
            title: {
                text: null
            },
            labels: {
                style: {
                    color: '#b0bec5',
                    fontSize: '11px'
                },
                formatter: function() {
                    return this.value + ' kWh';
                }
            },
            gridLineColor: '#37474f',
            gridLineWidth: 1
        },
        tooltip: {
            backgroundColor: 'rgba(31, 31, 31, 0.95)',
            borderColor: '#00bcd4',
            borderRadius: 6,
            borderWidth: 1,
            padding: 12,
            headerFormat: '<span style="font-size: 12px; color: #b0bec5;">{point.key}</span><br/>',
            pointFormat: '<span style="color: #00bcd4; font-weight: bold;">{point.y:.1f} kWh</span>',
            style: {
                color: '#ffffff',
                fontSize: '12px'
            }
        },
        plotOptions: {
            column: {
                dataLabels: {
                    enabled: false
                }
            },
            series: {
                borderWidth: 0,
                borderRadius: 4
            }
        },
        series: [{
            name: '用電量',
            data: data,
            color: '#00bcd4',
            states: {
                hover: {
                    color: '#00acc1'
                }
            }
        }],
        legend: {
            enabled: false
        }
    });
}

function createPeakHourChart() {
    Highcharts.chart('peakHourChart', {
        chart: {
            type: 'line',
            backgroundColor: 'transparent',
            style: {
                fontFamily: 'Segoe UI, sans-serif'
            },
            height: 250,
            margin: [40, 30, 40, 60]
        },
        credits: {
            enabled: false
        },
        title: {
            text: null
        },
        xAxis: {
            categories: mockData.hours,
            crosshair: true,
            labels: {
                style: {
                    color: '#b0bec5',
                    fontSize: '10px'
                }
            },
            lineColor: '#37474f',
            gridLineColor: '#37474f'
        },
        yAxis: {
            title: {
                text: null
            },
            labels: {
                style: {
                    color: '#b0bec5',
                    fontSize: '11px'
                },
                formatter: function() {
                    return this.value + ' kW';
                }
            },
            gridLineColor: '#37474f',
            gridLineWidth: 1
        },
        tooltip: {
            backgroundColor: 'rgba(31, 31, 31, 0.95)',
            borderColor: '#ff9800',
            borderRadius: 6,
            borderWidth: 1,
            padding: 12,
            headerFormat: '<span style="font-size: 12px; color: #b0bec5;">{point.key}</span><br/>',
            pointFormat: '<span style="color: #ff9800; font-weight: bold;">{point.y:.1f} kW</span>',
            style: {
                color: '#ffffff',
                fontSize: '12px'
            }
        },
        plotOptions: {
            series: {
                dataLabels: {
                    enabled: false
                }
            },
            line: {
                dataLabels: {
                    enabled: false
                }
            }
        },
        series: [{
            name: '用電量',
            data: mockData.hourlyUsage,
            color: '#ff9800',
            lineWidth: 2,
            marker: {
                enabled: false
            },
            states: {
                hover: {
                    lineWidth: 3
                }
            }
        }],
        legend: {
            enabled: false
        }
    });

    // 更新尖峰時段信息
    const maxUsage = Math.max(...mockData.hourlyUsage);
    const peakHourIndex = mockData.hourlyUsage.indexOf(maxUsage);
    const peakStart = peakHourIndex;
    const peakEnd = peakHourIndex + 1;
    
    document.getElementById('peakHour').textContent = 
        `下午 ${peakStart.toString().padStart(2, '0')}:00 - ${peakEnd.toString().padStart(2, '0')}:00`;
    document.getElementById('peakUsage').textContent = `${maxUsage.toFixed(1)} kW`;
}

// ========== 事件監聽器初始化 ==========
function initializeEventListeners() {
    // 設備切換按鈕
    document.querySelectorAll('.toggle-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleDevice(e.target.closest('.toggle-btn').dataset.device);
        });
    });

    // 設備卡片點擊
    document.querySelectorAll('.device-card').forEach(card => {
        card.addEventListener('click', () => {
            const device = card.dataset.device;
            toggleDevice(device);
        });
    });

    // 週月切換
    document.querySelectorAll('.toggle-period-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.toggle-period-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            appState.currentPeriod = btn.dataset.period;
            createUsageChart();
        });
    });
}

// ========== 設備切換功能 ==========
function toggleDevice(deviceKey) {
    if (!appState.devices[deviceKey]) return;
    
    appState.devices[deviceKey].status = !appState.devices[deviceKey].status;
    updateDeviceCards();
    updateDeviceRanking();
    showNotification(deviceKey);
}

function updateDeviceCards() {
    Object.keys(appState.devices).forEach(deviceKey => {
        const device = appState.devices[deviceKey];
        const card = document.querySelector(`[data-device="${deviceKey}"]`);
        const toggleBtn = card.querySelector('.toggle-btn');
        
        if (device.status) {
            card.classList.remove('off');
            toggleBtn.classList.add('active');
        } else {
            card.classList.add('off');
            toggleBtn.classList.remove('active');
        }
    });
}

function updateDeviceRanking() {
    // 獲取已啟用的設備並按功率排序
    const activeDevices = Object.entries(appState.devices)
        .filter(([_, device]) => device.status)
        .sort((a, b) => b[1].power - a[1].power);
    
    // 更新排名顯示（前4名）
    const topDevicesContainer = document.querySelector('.top-devices');
    topDevicesContainer.innerHTML = '';
    
    activeDevices.slice(0, 4).forEach((item, index) => {
        const [key, device] = item;
        const maxPower = Math.max(...mockData.devices[Object.keys(mockData.devices)[0]].power, 
                                  ...Object.values(mockData.devices).map(d => d.power));
        const percentage = (device.power / 1200) * 100; // 以冷氣功率為基準
        
        const rankElement = document.createElement('div');
        rankElement.className = 'device-rank';
        rankElement.innerHTML = `
            <span class="rank-badge">${index + 1}</span>
            <span class="rank-name">${device.name}</span>
            <div class="rank-bar">
                <div class="rank-fill" style="width: ${percentage}%"></div>
            </div>
            <span class="rank-value">${device.power}W</span>
        `;
        topDevicesContainer.appendChild(rankElement);
    });
}

function showNotification(deviceKey) {
    const device = appState.devices[deviceKey];
    const status = device.status ? '已啟用' : '已關閉';
    
    // 可選：在控制台顯示通知
    console.log(`${device.name} ${status}`);
    
    // 或者可以添加視覺通知（Toast消息）
    // 這裡簡化版本，可根據需要擴展
}

// ========== 頁面初始化時更新排名 ==========
window.addEventListener('load', () => {
    updateDeviceRanking();
});

// ========== 模擬實時數據更新 ==========
function simulateRealTimeUpdate() {
    // 每30秒更新一次時間和數據
    setInterval(() => {
        // 可添加更多實時更新邏輯
        updateDeviceCards();
    }, 30000);
}

// 啟動實時更新
simulateRealTimeUpdate();
