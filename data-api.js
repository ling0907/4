// 增强的数据接口模块
const DataAPI = {
    // 当前导入的数据
    importedData: null,
    currentFile: null,

    // 汇率数据接口
    getExchangeData: function() {
        return {
            dates: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 17, 18, 19, 24, 25, 26, 31],
            rates_2017: [6.8007, 6.8007, 6.8015, 6.8015, 6.8060, 6.8060, 6.8060, 6.8036, 
                        6.8025, 6.7877, 6.7835, 6.7758, 6.7700, 6.7463, 6.7519, 6.7511, 
                        6.7511, 6.7539, 6.7265],
            rates_2019: [6.8640, 6.8705, 6.8697, 6.8697, 6.8697, 6.8881, 6.8853, 6.8856, 
                        6.8677, 6.8662, 6.8662, 6.8662, 6.8827, 6.8761, 6.8635, 6.8860, 
                        6.8737, 6.8796, 6.8841]
        };
    },

    // 获取汇率统计信息
    getExchangeStats: function() {
        const data = this.getExchangeData();
        return {
            avg_2017: (data.rates_2017.reduce((a, b) => a + b, 0) / data.rates_2017.length).toFixed(4),
            avg_2019: (data.rates_2019.reduce((a, b) => a + b, 0) / data.rates_2019.length).toFixed(4),
            max_2017: Math.max(...data.rates_2017).toFixed(4),
            min_2017: Math.min(...data.rates_2017).toFixed(4),
            max_2019: Math.max(...data.rates_2019).toFixed(4),
            min_2019: Math.min(...data.rates_2019).toFixed(4)
        };
    },

    // 销售额数据接口
    getSalesData: function() {
        return {
            quarters: ['第1季度', '第2季度', '第3季度', '第4季度'],
            productA: [2144, 4617, 7674, 4409],
            productC: [153, 1214, 2414, 680]
        };
    },

    // 获取销售额统计信息
    getSalesStats: function() {
        const data = this.getSalesData();
        return {
            totalA: data.productA.reduce((a, b) => a + b, 0),
            totalC: data.productC.reduce((a, b) => a + b, 0),
            avgA: Math.round(data.productA.reduce((a, b) => a + b, 0) / data.productA.length),
            avgC: Math.round(data.productC.reduce((a, b) => a + b, 0) / data.productC.length),
            growthA: (((data.productA[3] - data.productA[0]) / data.productA[0]) * 100).toFixed(1),
            growthC: (((data.productC[3] - data.productC[0]) / data.productC[0]) * 100).toFixed(1)
        };
    },

    // 温度数据接口
    getTemperatureData: function() {
        return {
            days: Array.from({length: 15}, (_, i) => i + 4),
            maxTemp: [32, 33, 34, 34, 33, 31, 30, 29, 30, 29, 26, 23, 21, 25, 31],
            minTemp: [19, 19, 20, 22, 22, 21, 22, 16, 18, 18, 17, 14, 15, 16, 16]
        };
    },

    // 获取温度统计信息
    getTemperatureStats: function() {
        const data = this.getTemperatureData();
        const maxTemp = Math.max(...data.maxTemp);
        const minTemp = Math.min(...data.minTemp);
        const avgMax = data.maxTemp.reduce((a, b) => a + b, 0) / data.maxTemp.length;
        const avgMin = data.minTemp.reduce((a, b) => a + b, 0) / data.minTemp.length;
        
        return {
            highest: maxTemp,
            lowest: minTemp,
            avgMax: avgMax.toFixed(1),
            avgMin: avgMin.toFixed(1),
            maxDay: data.days[data.maxTemp.indexOf(maxTemp)],
            minDay: data.days[data.minTemp.indexOf(minTemp)]
        };
    },

    // 函数数据接口
    getFunctionData: function(type = 'quadratic') {
        const x = Array.from({length: 200}, (_, i) => -4 + i * 8/199);
        let y, derivative;
        
        switch(type) {
            case 'quadratic':
                y = x.map(val => val * val);
                derivative = x.map(val => 2 * val);
                break;
            case 'cubic':
                y = x.map(val => val * val * val);
                derivative = x.map(val => 3 * val * val);
                break;
            case 'sine':
                y = x.map(val => Math.sin(val));
                derivative = x.map(val => Math.cos(val));
                break;
            case 'cosine':
                y = x.map(val => Math.cos(val));
                derivative = x.map(val => -Math.sin(val));
                break;
            case 'absolute':
                y = x.map(val => Math.abs(val));
                derivative = x.map(val => val >= 0 ? 1 : -1);
                break;
            default:
                y = x.map(val => val * val);
                derivative = x.map(val => 2 * val);
        }
        
        return { x, y, derivative, type };
    },

    // 随机散点数据接口
    generateScatterData: function(count = 50) {
        const x = Array.from({length: count}, () => Math.random());
        const y = Array.from({length: count}, () => Math.random());
        const colors = Array.from({length: count}, () => Math.random());
        
        // 添加一些聚类效果
        for(let i = 0; i < 3; i++) {
            const centerX = Math.random();
            const centerY = Math.random();
            for(let j = 0; j < 5; j++) {
                x.push(centerX + (Math.random() - 0.5) * 0.2);
                y.push(centerY + (Math.random() - 0.5) * 0.2);
                colors.push(Math.random());
            }
        }

        return { x, y, colors };
    },

    // 颜色映射选项
    getColorMaps: function() {
        return ['Blues', 'Reds', 'Greens', 'Viridis', 'Plasma', 'Hot', 'Cool', 'Rainbow', 'Portland', 'Jet'];
    },

    // 函数类型选项
    getFunctionTypes: function() {
        return [
            {name: 'y = x²', type: 'quadratic'},
            {name: 'y = x³', type: 'cubic'},
            {name: 'y = sin(x)', type: 'sine'},
            {name: 'y = cos(x)', type: 'cosine'},
            {name: 'y = |x|', type: 'absolute'}
        ];
    },

    // 文件处理功能
    handleFileUpload: function(file, callback) {
        this.currentFile = file;
        const reader = new FileReader();
        
        reader.onload = function(e) {
            try {
                const data = new Uint8Array(e.target.result);
                const workbook = XLSX.read(data, {type: 'array'});
                
                // 获取第一个工作表
                const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
                const jsonData = XLSX.utils.sheet_to_json(firstSheet, {header: 1});
                
                DataAPI.importedData = jsonData;
                callback(null, jsonData);
            } catch (error) {
                callback(error, null);
            }
        };
        
        reader.onerror = function(error) {
            callback(error, null);
        };
        
        reader.readAsArrayBuffer(file);
    },

    // 模拟API数据
    fetchMockAPIData: function() {
        return new Promise((resolve) => {
            setTimeout(() => {
                const mockData = {
                    status: 'success',
                    data: {
                        timestamp: new Date().toISOString(),
                        metrics: {
                            users: Math.floor(Math.random() * 1000) + 500,
                            revenue: (Math.random() * 100000).toFixed(2),
                            growth: (Math.random() * 20 - 5).toFixed(2)
                        },
                        chartData: this.generateScatterData(30)
                    }
                };
                resolve(mockData);
            }, 1500);
        });
    },

    // 处理外部API
    fetchExternalAPIData: async function(url) {
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            return data;
        } catch (error) {
            throw new Error(`API请求失败: ${error.message}`);
        }
    },

    // 生成数据模板
    generateDataTemplate: function(type) {
        const templates = {
            line: {
                headers: ['日期', '数值'],
                data: [
                    ['2024-01-01', 100],
                    ['2024-01-02', 120],
                    ['2024-01-03', 90],
                    ['2024-01-04', 150],
                    ['2024-01-05', 130]
                ]
            },
            bar: {
                headers: ['类别', '数值'],
                data: [
                    ['产品A', 300],
                    ['产品B', 450],
                    ['产品C', 200],
                    ['产品D', 600],
                    ['产品E', 350]
                ]
            },
            scatter: {
                headers: ['X轴', 'Y轴', '大小', '颜色'],
                data: [
                    [0.1, 0.2, 10, 0.1],
                    [0.3, 0.5, 20, 0.3],
                    [0.7, 0.4, 15, 0.7],
                    [0.2, 0.8, 25, 0.2],
                    [0.9, 0.1, 30, 0.9]
                ]
            }
        };
        
        return templates[type] || templates.line;
    }
};