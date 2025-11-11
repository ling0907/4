// 增强的主应用逻辑
class EnhancedVisualizationApp {
    constructor() {
        this.currentPage = 'exchange';
        this.currentFunctionType = 'quadratic';
        this.currentColorMap = 'Blues';
        this.pointSize = 15;
        this.showRegression = false;
        this.showDerivative = false;
        this.init();
    }

    init() {
        document.addEventListener('DOMContentLoaded', () => {
            this.initCharts();
            this.setupEventListeners();
            this.setupFileUpload();
            this.showWelcomeMessage();
        });
    }

    setupEventListeners() {
        // 键盘导航
        document.addEventListener('keydown', (e) => {
            if (e.altKey) {
                const pages = ['exchange', 'sales', 'scatter', 'temperature', 'function', 'data-import'];
                const index = parseInt(e.key) - 1;
                if (index >= 0 && index < pages.length) {
                    this.switchPage(pages[index]);
                }
            }
        });

        // 窗口调整大小
        window.addEventListener('resize', () => {
            this.resizeCharts();
        });

        // 拖放文件上传
        const uploadArea = document.getElementById('uploadArea');
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.style.borderColor = '#3498db';
            uploadArea.style.background = '#e8f4fd';
        });

        uploadArea.addEventListener('dragleave', (e) => {
            e.preventDefault();
            uploadArea.style.borderColor = '#bdc3c7';
            uploadArea.style.background = '#f8f9fa';
        });

        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.style.borderColor = '#bdc3c7';
            uploadArea.style.background = '#f8f9fa';
            
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                this.handleFileSelect(files[0]);
            }
        });
    }

    setupFileUpload() {
        const fileInput = document.getElementById('fileInput');
        fileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                this.handleFileSelect(e.target.files[0]);
            }
        });
    }

    handleFileSelect(file) {
        const fileInfo = document.getElementById('fileInfo');
        const previewTable = document.getElementById('previewTable');
        
        fileInfo.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <i class="fas fa-file-excel" style="color: #27ae60; font-size: 1.5rem;"></i>
                <div>
                    <strong>${file.name}</strong>
                    <div style="color: #7f8c8d; font-size: 0.9rem;">
                        ${(file.size / 1024).toFixed(2)} KB • ${new Date().toLocaleString()}
                    </div>
                </div>
            </div>
        `;
        fileInfo.style.display = 'block';

        DataAPI.handleFileUpload(file, (error, data) => {
            if (error) {
                previewTable.innerHTML = `<p style="color: #e74c3c;">文件读取错误: ${error.message}</p>`;
                return;
            }

            if (data && data.length > 0) {
                let tableHTML = '<table style="width: 100%; border-collapse: collapse;">';
                
                // 表头
                if (data[0] && Array.isArray(data[0])) {
                    tableHTML += '<thead><tr>';
                    data[0].forEach(header => {
                        tableHTML += `<th style="border: 1px solid #ddd; padding: 8px; background: #3498db; color: white;">${header}</th>`;
                    });
                    tableHTML += '</tr></thead>';
                }

                // 数据行
                tableHTML += '<tbody>';
                data.slice(1, 11).forEach((row, index) => {
                    if (Array.isArray(row)) {
                        tableHTML += '<tr>';
                        row.forEach(cell => {
                            tableHTML += `<td style="border: 1px solid #ddd; padding: 8px;">${cell}</td>`;
                        });
                        tableHTML += '</tr>';
                    }
                });
                tableHTML += '</tbody></table>';

                if (data.length > 11) {
                    tableHTML += `<p style="margin-top: 10px; color: #7f8c8d;">显示前10行，共${data.length}行数据</p>`;
                }

                previewTable.innerHTML = tableHTML;
            } else {
                previewTable.innerHTML = '<p>没有找到数据</p>';
            }
        });
    }

    showWelcomeMessage() {
        console.log(`
    🌟 智能数据可视化分析平台 🌟
    
    功能特性:
    • 多页面数据可视化
    • 文件上传和API数据导入
    • 交互式图表控制
    • 响应式设计
    • 暗色主题支持
    
    快捷键:
    • Alt + 1-6: 快速切换页面
    • 点击图表右上角按钮导出图片
    
    开始探索吧！ 🚀
        `);
    }

    switchPage(pageId) {
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });
        
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        document.getElementById(`${pageId}-page`).classList.add('active');
        document.querySelector(`.nav-btn[onclick="switchPage('${pageId}')"]`).classList.add('active');
        
        this.currentPage = pageId;
        
        setTimeout(() => {
            this.resizeCharts();
        }, 100);
    }

    initCharts() {
        this.initExchangeChart();
        this.initSalesChart();
        this.initScatterChart();
        this.initTemperatureChart();
        this.initFunctionChart();
    }

    initExchangeChart() {
        const data = DataAPI.getExchangeData();
        
        Plotly.newPlot('exchange-rate-chart', [
            {
                x: data.dates,
                y: data.rates_2017,
                mode: 'lines+markers',
                name: '2017年7月美元/人民币汇率',
                line: {dash: 'dot', width: 2, color: '#27ae60'},
                marker: {size: 6, color: '#27ae60'}
            },
            {
                x: data.dates,
                y: data.rates_2019,
                mode: 'lines+markers',
                name: '2019年7月美元/人民币汇率',
                line: {dash: 'dash', width: 3, color: '#e74c3c'},
                marker: {size: 8, color: '#e74c3c'}
            }
        ], this.getChartLayout('2017年7月与2019年7月美元/人民币汇率走势', '日期', '汇率'));
    }

    initSalesChart() {
        const data = DataAPI.getSalesData();
        
        Plotly.newPlot('sales-chart', [
            {
                x: data.quarters,
                y: data.productA,
                mode: 'lines+markers',
                name: '产品A',
                line: {color: '#3498db', width: 3},
                marker: {size: 10, color: '#3498db'}
            },
            {
                x: data.quarters,
                y: data.productC,
                mode: 'lines+markers',
                name: '产品C',
                line: {color: '#e74c3c', width: 3},
                marker: {size: 10, color: '#e74c3c'}
            }
        ], this.getChartLayout('产品A与产品C销售额对比', '季度', '销售额(万元)'));
    }

    initScatterChart() {
        this.generateScatterChart();
    }

    generateScatterChart() {
        const data = DataAPI.generateScatterData(50);
        const traces = [{
            x: data.x,
            y: data.y,
            mode: 'markers',
            type: 'scatter',
            name: '数据点',
            marker: {
                size: this.pointSize,
                color: data.colors,
                colorscale: this.currentColorMap,
                showscale: true,
                line: {width: 1, color: 'white'}
            }
        }];

        if (this.showRegression) {
            // 简单的线性回归线
            const n = data.x.length;
            const sumX = data.x.reduce((a, b) => a + b, 0);
            const sumY = data.y.reduce((a, b) => a + b, 0);
            const sumXY = data.x.reduce((a, b, i) => a + b * data.y[i], 0);
            const sumXX = data.x.reduce((a, b) => a + b * b, 0);
            
            const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
            const intercept = (sumY - slope * sumX) / n;
            
            const regressionY = data.x.map(x => slope * x + intercept);
            
            traces.push({
                x: data.x,
                y: regressionY,
                mode: 'lines',
                name: '趋势线',
                line: {color: '#e74c3c', width: 2}
            });
        }

        Plotly.newPlot('scatter-chart', traces, 
            this.getChartLayout(`使用 ${this.currentColorMap} 颜色映射的随机散点图`, 'X轴', 'Y轴'));
    }

    initTemperatureChart() {
        const data = DataAPI.getTemperatureData();
        const maxTempIndex = data.maxTemp.indexOf(Math.max(...data.maxTemp));

        Plotly.newPlot('temperature-chart', [
            {
                x: data.days,
                y: data.maxTemp,
                mode: 'lines+markers',
                name: '最高温度',
                line: {color: '#e74c3c', width: 3},
                marker: {symbol: 'triangle-up', size: 10, color: '#e74c3c'}
            },
            {
                x: data.days,
                y: data.minTemp,
                mode: 'lines+markers',
                name: '最低温度',
                line: {color: '#3498db', width: 3},
                marker: {symbol: 'circle', size: 8, color: '#3498db'}
            }
        ], {
            ...this.getChartLayout('未来15天温度变化趋势预测', '日期', '温度(°C)'),
            yaxis: {range: [0, 40]},
            annotations: [{
                x: data.days[maxTempIndex],
                y: Math.max(...data.maxTemp),
                text: '最大气温',
                showarrow: true,
                arrowhead: 2,
                ax: 20,
                ay: -40,
                bgcolor: 'rgba(255,255,255,0.8)',
                bordercolor: '#e74c3c',
                borderwidth: 2
            }]
        });
    }

    initFunctionChart() {
        this.updateFunctionChart();
    }

    updateFunctionChart() {
        const funcData = DataAPI.getFunctionData(this.currentFunctionType);
        const funcTypes = DataAPI.getFunctionTypes();
        const currentFunc = funcTypes.find(f => f.type === this.currentFunctionType);

        const traces = [{
            x: funcData.x,
            y: funcData.y,
            mode: 'lines',
            name: currentFunc.name,
            line: {color: '#f39c12', width: 3}
        }];

        if (this.showDerivative && funcData.derivative) {
            traces.push({
                x: funcData.x,
                y: funcData.derivative,
                mode: 'lines',
                name: '导数',
                line: {color: '#e74c3c', width: 2, dash: 'dash'}
            });
        }

        Plotly.react('parabola-chart', traces, 
            this.getChartLayout(`函数图 (${currentFunc.name})`, 'X轴', 'Y轴'));
    }

    getChartLayout(title, xTitle, yTitle) {
        return {
            title: {text: title, font: {size: 16}},
            xaxis: {title: xTitle, gridcolor: '#f0f0f0'},
            yaxis: {title: yTitle, gridcolor: '#f0f0f0'},
            plot_bgcolor: 'rgba(0,0,0,0)',
            paper_bgcolor: 'rgba(0,0,0,0)',
            showlegend: true,
            legend: {x: 0, y: 1.1, orientation: 'h'},
            margin: {l: 60, r: 40, t: 80, b: 60}
        };
    }

    resizeCharts() {
        const chartIds = [
            'exchange-rate-chart',
            'sales-chart', 
            'scatter-chart',
            'temperature-chart',
            'parabola-chart'
        ];

        chartIds.forEach(id => {
            const chart = document.getElementById(id);
            if (chart) {
                Plotly.Plots.resize(chart);
            }
        });
    }
}

// 创建应用实例
const app = new EnhancedVisualizationApp();

// 全局函数
function switchPage(pageId) {
    app.switchPage(pageId);
}

function toggleLine(year) {
    const chart = document.getElementById('exchange-rate-chart');
    Plotly.restyle(chart, 'visible', [year === '2017', year === '2019']);
}

function resetView() {
    const chart = document.getElementById('exchange-rate-chart');
    Plotly.restyle(chart, 'visible', [true, true]);
}

function toggleProduct(product) {
    const chart = document.getElementById('sales-chart');
    Plotly.restyle(chart, 'visible', [product === 'A', product === 'C']);
}

function resetSalesView() {
    const chart = document.getElementById('sales-chart');
    Plotly.restyle(chart, 'visible', [true, true]);
    
    // 移除填充区域
    const currentTraces = document.getElementById('sales-chart').data;
    if (currentTraces.length > 2) {
        Plotly.deleteTraces('sales-chart', Array.from({length: currentTraces.length - 2}, (_, i) => i + 2));
    }
}

function showFillArea() {
    const data = DataAPI.getSalesData();
    const chart = document.getElementById('sales-chart');
    
    Plotly.addTraces(chart, {
        x: data.quarters,
        y: data.productA,
        type: 'scatter',
        mode: 'none',
        fill: 'tonexty',
        fillcolor: 'rgba(173,216,230,0.3)',
        name: 'A与C差额区域'
    });
}

function showExchangeStats() {
    const stats = DataAPI.getExchangeStats();
    alert(`汇率统计信息：
2017年平均汇率: ${stats.avg_2017}
2019年平均汇率: ${stats.avg_2019}
2017年最高汇率: ${stats.max_2017}
2017年最低汇率: ${stats.min_2017}
2019年最高汇率: ${stats.max_2019}
2019年最低汇率: ${stats.min_2019}`);
}

function showSalesComparison() {
    const stats = DataAPI.getSalesStats();
    alert(`销售对比分析：
产品A总销售额: ${stats.totalA}万元
产品C总销售额: ${stats.totalC}万元
产品A平均季度销售额: ${stats.avgA}万元
产品C平均季度销售额: ${stats.avgC}万元
产品A年度增长率: ${stats.growthA}%
产品C年度增长率: ${stats.growthC}%`);
}

function regeneratePoints() {
    app.generateScatterChart();
}

function changeColorMap() {
    const colorMaps = DataAPI.getColorMaps();
    app.currentColorMap = colorMaps[(colorMaps.indexOf(app.currentColorMap) + 1) % colorMaps.length];
    app.generateScatterChart();
}

function changePointSize() {
    app.pointSize = app.pointSize === 15 ? 8 : 15;
    app.generateScatterChart();
}

function addRegressionLine() {
    app.showRegression = !app.showRegression;
    app.generateScatterChart();
}

function toggleTemperature(type) {
    const chart = document.getElementById('temperature-chart');
    Plotly.restyle(chart, 'visible', [type === 'max', type === 'min']);
}

function highlightMaxTemp() {
    const chart = document.getElementById('temperature-chart');
    Plotly.restyle(chart, 'visible', [true, true]);
    
    Plotly.relayout(chart, {
        'annotations[0].bgcolor': 'yellow',
        'annotations[0].font.color': 'black',
        'annotations[0].borderwidth': 3
    });
}

function showTempStats() {
    const stats = DataAPI.getTemperatureStats();
    alert(`温度统计信息：
最高温度: ${stats.highest}°C (第${stats.maxDay}天)
最低温度: ${stats.lowest}°C (第${stats.minDay}天)
平均最高温度: ${stats.avgMax}°C
平均最低温度: ${stats.avgMin}°C`);
}

function addComfortZone() {
    const data = DataAPI.getTemperatureData();
    const chart = document.getElementById('temperature-chart');
    
    Plotly.addTraces(chart, {
        x: [data.days[0], data.days[data.days.length-1], data.days[data.days.length-1], data.days[0]],
        y: [22, 22, 26, 26],
        type: 'scatter',
        mode: 'none',
        fill: 'toself',
        fillcolor: 'rgba(46, 204, 113, 0.2)',
        name: '舒适温度区域',
        line: {color: 'rgba(46, 204, 113, 0.5)'}
    });
}

function changeFunction() {
    const funcTypes = DataAPI.getFunctionTypes();
    const currentIndex = funcTypes.findIndex(f => f.type === app.currentFunctionType);
    app.currentFunctionType = funcTypes[(currentIndex + 1) % funcTypes.length].type;
    app.updateFunctionChart();
}

function changeFunctionStyle() {
    const styles = ['lines', 'lines+markers', 'markers'];
    const chart = document.getElementById('parabola-chart');
    const currentMode = chart.data[0].mode;
    const nextMode = styles[(styles.indexOf(currentMode) + 1) % styles.length];
    
    Plotly.restyle(chart, 'mode', [nextMode]);
}

function adjustFunctionRange() {
    const ranges = [[-4, 4], [-6, 6], [-8, 8], [-10, 10]];
    const currentLayout = document.getElementById('parabola-chart').layout;
    const currentRange = currentLayout.xaxis.range || [-4, 4];
    const nextRange = ranges[(ranges.findIndex(r => r[0] === currentRange[0]) + 1) % ranges.length];
    
    Plotly.relayout('parabola-chart', {
        'xaxis.range': nextRange,
        'yaxis.range': [nextRange[0] * nextRange[0] * 0.1, nextRange[1] * nextRange[1] * 0.1]
    });
}

function addDerivative() {
    app.showDerivative = !app.showDerivative;
    app.updateFunctionChart();
}

function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    app.resizeCharts();
}

function downloadChart(chartId, filename) {
    Plotly.downloadImage(chartId, {
        format: 'png',
        width: 1200,
        height: 600,
        filename: filename
    });
}

function applyLineChartTemplate() {
    const template = DataAPI.generateDataTemplate('line');
    document.getElementById('previewTable').innerHTML = `
        <div style="color: #27ae60; margin-bottom: 10px;">
            <i class="fas fa-check-circle"></i> 已应用折线图数据模板
        </div>
        <p>请上传包含时间和数值两列的数据文件</p>
    `;
}

function applyBarChartTemplate() {
    const template = DataAPI.generateDataTemplate('bar');
    document.getElementById('previewTable').innerHTML = `
        <div style="color: #27ae60; margin-bottom: 10px;">
            <i class="fas fa-check-circle"></i> 已应用柱状图数据模板
        </div>
        <p>请上传包含类别和数值两列的数据文件</p>
    `;
}

function applyScatterTemplate() {
    const template = DataAPI.generateDataTemplate('scatter');
    document.getElementById('previewTable').innerHTML = `
        <div style="color: #27ae60; margin-bottom: 10px;">
            <i class="fas fa-check-circle"></i> 已应用散点图数据模板
        </div>
        <p>请上传包含X轴、Y轴、大小和颜色数据列的文件</p>
    `;
}

function showCustomSettings() {
    alert('自定义设置功能开发中...');
}

async function fetchAPIData() {
    const url = document.getElementById('apiUrl').value;
    const responseDiv = document.getElementById('apiResponse');
    
    if (!url) {
        responseDiv.innerHTML = '<p style="color: #e74c3c;">请输入API URL</p>';
        return;
    }

    responseDiv.innerHTML = '<p><i class="fas fa-spinner fa-spin"></i> 正在获取数据...</p>';

    try {
        const data = await DataAPI.fetchExternalAPIData(url);
        responseDiv.innerHTML = `<pre>${JSON.stringify(data, null, 2)}</pre>`;
    } catch (error) {
        responseDiv.innerHTML = `<p style="color: #e74c3c;">错误: ${error.message}</p>`;
    }
}

async function testMockAPI() {
    const responseDiv = document.getElementById('apiResponse');
    responseDiv.innerHTML = '<p><i class="fas fa-spinner fa-spin"></i> 正在获取模拟数据...</p>';

    try {
        const data = await DataAPI.fetchMockAPIData();
        responseDiv.innerHTML = `
            <div style="color: #27ae60; margin-bottom: 10px;">
                <i class="fas fa-check-circle"></i> 模拟数据获取成功
            </div>
            <pre>${JSON.stringify(data, null, 2)}</pre>
        `;
    } catch (error) {
        responseDiv.innerHTML = `<p style="color: #e74c3c;">错误: ${error.message}</p>`;
    }
}