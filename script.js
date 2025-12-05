// 頁面載入時，啟用動畫效果
window.onload = function() {
    // 在這裡，你可以加入任何想要的JS功能
    console.log("Python 網頁語法下載頁面已加載！");
    
    // 假設想要在使用者點擊下載按鈕時顯示提示訊息
    const downloadButton = document.querySelector('.download-btn');
    downloadButton.addEventListener('click', function() {
        alert('準備下載 Python 語法檔案！');
    });
};
