// 確保 HTML 元素完全載入後再執行代碼
document.addEventListener('DOMContentLoaded', function() {
    // 計算成本的函式
    window.calculateCost = function() {
        
        /* 
            1. 取得輸入欄位的值
            2. 執行計算公式
            3. 顯示結果

            使用 parseFloat() 或 parseInt() 將從 HTML 欄位取得的「字串」轉換為「數字」
            使用 || 0 是為了確保如果欄位是空的，值會被視為 0，避免計算出 NaN (Not a Number)
        */

        // 主材料
        const baseCost = parseFloat(document.getElementById('baseCost').value) || 0;
        
        // 超越總成本 = (超越材料費用 + 超越費用) * 超越次數
        const exaltMaterial = parseFloat(document.getElementById('exaltMaterial').value) || 0;
        const exaltCost = 25;
        const exaltCount = parseInt(document.getElementById('exaltCount').value) || 0;
        const totalExaltCost = (exaltMaterial + exaltCost) * exaltCount;
        
        // 古代製作總成本 = (古代石頭費用 + 古代製作費用) * 古代製作次數
        const ancientStone = 15;
        const ancientMastercraft = 85;
        const ancientCount = parseInt(document.getElementById('ancientCount').value) || 0;
        const totalAncientCost = (ancientStone + ancientMastercraft)*ancientCount;

        // 混沌製作總成本 = (混沌石頭費用 + 混沌製作費用) * 混沌製作次數
        const chaosStone = 20;
        const chaosMastercraft = 150;
        const chaosCount = parseInt(document.getElementById('chaosCount').value) || 0;
        const totalChaosCost = (chaosStone + chaosMastercraft)*chaosCount;

        // 扣除材料(神話)
        const mythicReductMaterial = parseFloat(document.getElementById('mythicReductMaterial').value) || 0;
        const mythicScroll = 10;
        const mythicReductCount = parseInt(document.getElementById('mythicReductCount').value) || 0;
        const totalMythicReductCost = (mythicReductMaterial + mythicScroll)*mythicReductCount;

        // 扣除材料(古代)
        const ancientReductMaterial = parseFloat(document.getElementById('ancientReductMaterial').value) || 0;
        const ancientScroll = 60;
        const ancientReductCount = parseInt(document.getElementById('ancientReductCount').value) || 0;
        const totalAncientReductCost = (ancientReductMaterial + ancientScroll)*ancientReductCount;

        // 總成本 = 主材料 + 超越總成本 + 古代製作總成本 + 混沌製作總成本 + 扣除材料(神話) + 扣除材料(古代)
        const totalCostM = baseCost + totalExaltCost + totalAncientCost + totalChaosCost + totalMythicReductCost + totalAncientReductCost; // million
        const totalCostB = totalCostM / 1000; // billion

        // 寫入 HTML
        document.getElementById('totalCostResult').textContent = totalCostB.toFixed(2); // toFixed(2) 保留兩位小數
        
        console.log(`totalCostM=${totalCostM.toFixed(2)}`);
        console.log(`totalCostB=${totalCostB.toFixed(2)}`);
    };
});

// 控制輸入欄位顯示/隱藏
window.toggleReductionFields = function(type) {
    const fields = document.getElementById(type + 'ReductionFields');
    const checkbox = document.getElementById('has' + type.charAt(0).toUpperCase() + type.slice(1) + 'Reduction');
    
    // 如果勾選框被選中，則顯示輸入欄位，否則隱藏
    if (checkbox.checked) {
        fields.style.display = 'flex'; // 使用 flex 讓樣式更好看
    } else {
        fields.style.display = 'none';
        
        // 額外清除輸入值，避免隱藏後的值仍然影響計算
        // 這是為了確保只有在勾選時，扣除值才有效
        const inputs = fields.querySelectorAll('input[type="number"]');
        inputs.forEach(input => {
            input.value = '0';
        });
    }

    // 每次變動都重新計算，確保結果即時更新
    calculateCost();
};