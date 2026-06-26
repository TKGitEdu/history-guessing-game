// Danh sách các số bí mật lịch sử
const HISTORICAL_TARGETS = [
    {
        year: "1954",
        fact: "Chiến dịch Điện Biên Phủ kết thúc thắng lợi hoàn toàn vào ngày 7/5/1954, đập tan tập đoàn cứ điểm mạnh nhất của thực dân Pháp ở Đông Dương, mở ra bước ngoặt mới quyết định cho hòa bình và độc lập dân tộc Việt Nam."
    },
    {
        year: "1975",
        fact: "Chiến dịch Hồ Chí Minh lịch sử giành thắng lợi hoàn toàn vào ngày 30/4/1975, giải phóng hoàn toàn miền Nam, thống nhất đất nước, kết thúc vẻ vang chặng đường kháng chiến cứu nước vẻ vang của nhân dân ta."
    }
];

let secretTarget = null;
let guessCount = 0;
let gameOver = false;

const guessInput = document.getElementById("guess-input");
const guessBtn = document.getElementById("guess-btn");
const resetBtn = document.getElementById("reset-btn");
const feedback = document.getElementById("feedback");
const historyRows = document.getElementById("history-rows");
const historyFact = document.getElementById("history-fact");
const factYear = document.getElementById("fact-year");
const factContent = document.getElementById("fact-content");

// Khởi tạo game mới
function initGame() {
    // Chọn ngẫu nhiên 1 trong 2 năm lịch sử làm số bí mật
    const randomIndex = Math.floor(Math.random() * HISTORICAL_TARGETS.length);
    secretTarget = HISTORICAL_TARGETS[randomIndex];
    
    guessCount = 0;
    gameOver = false;
    
    guessInput.value = "";
    guessInput.disabled = false;
    guessBtn.disabled = false;
    
    feedback.className = "feedback-box hidden";
    feedback.innerText = "";
    
    resetBtn.classList.add("hidden");
    historyFact.classList.add("hidden");
    
    // Ghi nhận trạng thái trống ban đầu
    historyRows.innerHTML = `<tr><td colspan="3" class="empty-text">Chưa có lượt đoán nào. Hãy nhập số và bắt đầu!</td></tr>`;
    
    guessInput.focus();
}

function handleGuess() {
    if (gameOver) return;
    
    const guessVal = guessInput.value.trim();
    
    // Kiểm tra định dạng (4 chữ số)
    if (!/^\d{4}$/.test(guessVal)) {
        showFeedback("Vui lòng nhập đúng 4 chữ số từ 0-9!", "error");
        return;
    }
    
    // Xóa dòng trống nếu là lượt đầu tiên
    if (guessCount === 0) {
        historyRows.innerHTML = "";
    }
    
    guessCount++;
    
    // So sánh số đúng vị trí
    const correctCount = countCorrectPositions(secretTarget.year, guessVal);
    
    // Thêm vào bảng lịch sử
    const row = document.createElement("tr");
    
    let badgeStyle = "";
    let badgeText = `➜ ${correctCount} số đúng vị trí`;
    
    if (correctCount === 4) {
        badgeStyle = "background: #eafaf1; color: #27ae60; border: 1px dashed #27ae60;";
    } else if (correctCount > 0) {
        badgeStyle = "background: #fff9e6; color: #d35400; border: 1px solid #ffeaa7;";
    } else {
        badgeStyle = "background: #fce4e4; color: #c0392b; border: 1px solid #f8d7da;";
    }
    
    row.innerHTML = `
        <td><strong>Lượt ${guessCount}</strong></td>
        <td><span class="guessed-num">${guessVal}</span></td>
        <td><span class="match-badge" style="${badgeStyle}">${badgeText}</span></td>
    `;
    historyRows.appendChild(row);
    
    // Cuộn dòng mới nhất vào tầm nhìn
    row.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    
    if (correctCount === 4) {
        // Thắng cuộc!
        gameOver = true;
        guessInput.disabled = true;
        guessBtn.disabled = true;
        
        showFeedback(`🎉 Chúc mừng! Bạn đã đoán chính xác số bí mật là: ${secretTarget.year}`, "success");
        
        // Hiện thuyết minh lịch sử
        factYear.innerText = `🔑 Ý nghĩa lịch sử của mốc năm ${secretTarget.year}:`;
        factContent.innerText = secretTarget.fact;
        
        historyFact.classList.remove("hidden");
        resetBtn.classList.remove("hidden");
    } else {
        showFeedback(`Bạn đoán: ${guessVal} ➜ Có ${correctCount} số đúng vị trí. Tiếp tục cố lên nào!`, "info");
        guessInput.value = "";
        guessInput.focus();
    }
}

function countCorrectPositions(secret, guess) {
    let count = 0;
    for (let i = 0; i < 4; i++) {
        if (secret[i] === guess[i]) {
            count++;
        }
    }
    return count;
}

function showFeedback(msg, type) {
    feedback.className = `feedback-box ${type}`;
    feedback.innerText = msg;
}

// Bắt sự kiện
guessBtn.addEventListener("click", handleGuess);
guessInput.addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
        handleGuess();
    }
});
resetBtn.addEventListener("click", initGame);

// Khởi chạy game
window.addEventListener("DOMContentLoaded", initGame);
