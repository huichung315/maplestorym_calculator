// 確保 HTML 元素完全載入後再執行代碼
document.addEventListener('DOMContentLoaded', function() {
    calculateCost();
});

// 計算成本的函式
window.calculateCost = function() {
    /* 
        1. 取得輸入欄位的值
        2. 執行計算公式
        3. 顯示結果

        使用 parseFloat() 或 parseInt() 將從 HTML 欄位取得的「字串」轉換為「數字」
        使用 || 0 是為了確保如果欄位是空的，值會被視為 0，避免計算出 NaN (Not a Number)
    */

    // 基本費用 = 主材料 + 超越 + 古代製作 + 混沌製作
    const baseCost = parseFloat(document.getElementById('baseCost').value) || 0; // 主材料
    
    const exaltMaterial = parseFloat(document.getElementById('exaltMaterial').value) || 0; 
    const exaltCost = 25;
    const exaltCount = parseInt(document.getElementById('exaltCount').value) || 0;
    const totalExaltCost = (exaltMaterial + exaltCost) * exaltCount; // 超越 = (超越材料 + 超越費用) * 超越次數

    const ancientStone = 15;
    const ancientMastercraft = 85;
    const ancientCount = parseInt(document.getElementById('ancientCount').value) || 0;
    const totalAncientCost = (ancientStone + ancientMastercraft)*ancientCount; // 古代製作 = (古代石頭 + 古代製作費用) * 古代製作次數

    const chaosStone = 20;
    const chaosMastercraft = 150;
    const chaosCount = parseInt(document.getElementById('chaosCount').value) || 0;
    const totalChaosCost = (chaosStone + chaosMastercraft)*chaosCount; // 混沌製作 = (混沌石頭 + 混沌製作費用) * 次數

    const totalBaseCost = baseCost + totalExaltCost + totalAncientCost + totalChaosCost;

    // 失敗扣除費用 = 超越扣除 + 古代製作扣除 + 混沌製作扣除
    let totalFailureCost = 0;
    const isReductionEnabled = document.getElementById('enable_reduction').checked;

    if (isReductionEnabled) {
        // 只有勾選時才累加這些數值
        const exaltReductMaterial = parseFloat(document.getElementById('exaltReductMaterial').value) || 0;
        const exaltReductCost = 100;
        const exaltReductCount = parseInt(document.getElementById('exaltReductCount').value) || 0;
        const totalExaltReductCost = (exaltReductMaterial + exaltReductCost) * exaltReductCount; // 超越扣除 = (超越扣除材料 + 卷軸費用) * 次數

        const mythicReductMaterial = parseFloat(document.getElementById('mythicReductMaterial').value) || 0;
        const mythicScroll = 10;
        const mythicReductCount = parseInt(document.getElementById('mythicReductCount').value) || 0;
        const totalMythicReductCost = (mythicReductMaterial + mythicScroll)*mythicReductCount; // 古代製作扣除 = (神話扣除材料 + 卷軸費用) * 次數

        const ancientReductMaterial = parseFloat(document.getElementById('ancientReductMaterial').value) || 0;
        const ancientScroll = 60;
        const ancientReductCount = parseInt(document.getElementById('ancientReductCount').value) || 0;
        const totalAncientReductCost = (ancientReductMaterial + ancientScroll)*ancientReductCount; // 混沌製作扣除 = (古代扣除材料 + 卷軸費用) * 次數

        totalFailureCost = totalExaltReductCost + totalMythicReductCost + totalAncientReductCost;
    }

    // 總成本 = 基本費用 + 失敗扣除費用
    const totalCostM = totalBaseCost + totalFailureCost; // million
    const totalCostB = totalCostM / 1000; // billion

    // 利潤 = 售價 x (1 - 手續費) - 成本
    const price = parseFloat(document.getElementById('price').value) || 0;
    const fee = 0.1
    const profits = price * (1 - fee) - totalCostB // billion

    // 寫入 HTML
    document.getElementById('totalCostResult').textContent = totalCostB.toFixed(3); // toFixed(2) 保留兩位小數
    document.getElementById('profitsResult').textContent = profits.toFixed(3);
    
    console.log(`totalCostM=${totalCostM.toFixed(3)}`);
    console.log(`totalCostB=${totalCostB.toFixed(3)}`);
    console.log(`profits=${profits.toFixed(3)}`);
};

// 切換輸入框編輯狀態
function toggleReductionEdit() {
    // 取得 Checkbox 是否被勾選
    const isEnabled = document.getElementById('enable_reduction').checked;
    
    // 取得失敗扣除區域內所有的輸入框
    const inputs = document.querySelectorAll('.reduction-input');
    
    inputs.forEach(input => {
        // 如果勾選，則 disabled = false (可編輯)；反之則 true (不可編輯)
        input.disabled = !isEnabled;

        // 如果取消勾選，將數值重設為 0
        // if (!isEnabled) {
        //     input.value = 0;
        // }
    });

    // 可選：切換外層容器的透明度，讓「不可編輯」的感覺更明顯
    const grids = document.querySelectorAll('.reduction-grid');
    grids.forEach(grid => {
        grid.style.opacity = isEnabled ? "1" : "0.6";
    });

    // 取消勾選後立即重新計算一次，確保結果更新
    calculateCost();
}

// 自動為所有 number 類型的 input 加入範圍限制
document.querySelectorAll('input[type="number"]').forEach(input => {
    input.addEventListener('input', function() {
        const max = parseFloat(this.max);
        const min = parseFloat(this.min);
        
        if (max && this.value > max) {
            this.value = max;
        }
        if (min && this.value < min) {
            this.value = min;
        }
    });
});