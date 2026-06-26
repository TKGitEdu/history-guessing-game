// 1. Kho dữ liệu chia rõ theo từng câu (Round)
const GAME_ROUNDS = {
    1: {
        year: "1954",
        fact: "Sau khi cuộc kháng chiến chống Pháp kết thúc (Hiệp định Genève), Miền Bắc được giải phóng hoàn toàn và bước vào thời kỳ quá độ lên CNXH, trong khi Miền Nam vẫn tiếp tục cuộc cách mạng dân tộc dân chủ nhân dân."
    },
    2: {
        year: "1975",
        fact: "Sau khi đất nước thống nhất và được chính thức khẳng định về mặt đường lối tại Đại hội Đảng lần thứ IV (năm 1976) — đây là thời điểm cả nước cùng đi lên chủ nghĩa xã hội, bỏ qua giai đoạn phát triển tư bản chủ nghĩa."
    }
};

// 2. State quản lý trạng thái game
let currentRound = 1; // Bắt đầu từ Câu 1
let targetNumber = GAME_ROUNDS[currentRound].year;
let attemptsCount = 0;

// 3. Khai báo các phần tử giao diện (DOM)
const guessInput = document.getElementById('guess-input');
const guessBtn = document.getElementById('guess-btn');
const feedback = document.getElementById('feedback');
const resetBtn = document.getElementById('reset-btn');
const historyRows = document.getElementById('history-rows');
const historyFact = document.getElementById('history-fact');
const factYear = document.getElementById('fact-year');
const factContent = document.getElementById('fact-content');

// Chèn thêm một tag hiển thị "Câu hỏi hiện tại" lên giao diện để người chơi biết
const playZoneTitle = document.querySelector('.play-zone-title');

// 4. Hàm khởi tạo hoặc chuyển câu (Round) mới
function initGame(roundNumber = 1) {
    currentRound = roundNumber;
    targetNumber = GAME_ROUNDS[currentRound].year;
    attemptsCount = 0;
    
    // Cập nhật tiêu đề hiển thị Câu 1 hay Câu 2
    if (playZoneTitle) {
        playZoneTitle.innerHTML = `🎮 LƯỢT CHƠI CHÍNH THỨC: CÂU ${currentRound} (ĐOÁN MỐC LỊCH SỬ)`;
    }
    
    // Khôi phục giao diện ban đầu cho lượt chơi mới
    guessInput.value = "";
    guessInput.disabled = false;
    guessBtn.disabled = false;
    
    feedback.className = "feedback-box hidden";
    resetBtn.classList.add('hidden');
    historyFact.classList.add('hidden');
    historyRows.innerHTML = `<tr><td colspan="3" class="empty-text">Chưa có lượt đoán nào cho Câu ${currentRound}</td></tr>`;
    
    guessInput.focus();
}

// 5. Hàm kiểm tra so khớp vị trí (Core Logic)
function checkGuess(target, guess) {
    let exactMatches = 0;
    for (let i = 0; i < 4; i++) {
        if (guess[i] === target[i]) {
            exactMatches++;
        }
    }
    return exactMatches;
}

// 6. Hàm xử lý khi người chơi ấn đoán
function handleGuess() {
    const currentGuess = guessInput.value.trim();

    // Validate dữ liệu đầu vào
    if (currentGuess.length !== 4 || isNaN(currentGuess)) {
        showFeedback("⚠️ Vui lòng nhập đúng một số gồm 4 chữ số!", "error");
        return;
    }

    attemptsCount++;

    // Xóa dòng thông báo trống ở lượt đầu tiên
    if (attemptsCount === 1) {
        historyRows.innerHTML = "";
    }

    // Kiểm tra số lượng vị trí chính xác
    const correctCount = checkGuess(targetNumber, currentGuess);

    // Thêm lượt vừa đoán vào bảng lịch sử
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>${attemptsCount}</td>
        <td><strong class="guessed-num">${currentGuess}</strong></td>
        <td><span class="match-badge">${correctCount} số đúng vị trí</span></td>
    `;
    historyRows.insertBefore(row, historyRows.firstChild);

    // Xử lý kết quả Thắng / Tiếp tục chơi
    if (correctCount === 4) {
        showFeedback(`🎉 CHÚNG MỪNG! Lớp mình đã đoán chính xác Câu ${currentRound} là năm ${targetNumber}!`, "success");
        showHistoryFact(currentRound);
        endGame();
    } else {
        showFeedback(`🔍 Kết quả: ${correctCount} số đúng vị trí. Hãy thử tiếp tục!`, "info");
    }

    guessInput.value = "";
    guessInput.focus();
}

// 7. Hàm hiển thị thông điệp phản hồi
function showFeedback(text, type) {
    feedback.textContent = text;
    feedback.className = `feedback-box ${type}`;
}

// 8. Hàm hiển thị tư liệu thuyết minh và đổi nút chức năng
function showHistoryFact(round) {
    factYear.textContent = `Ý nghĩa lịch sử năm ${GAME_ROUNDS[round].year}:`;
    factContent.textContent = GAME_ROUNDS[round].fact;
    historyFact.classList.remove('hidden');
}

function endGame() {
    guessInput.disabled = true;
    guessBtn.disabled = true;
    
    // Nếu đang ở Câu 1 thì hiện nút qua Câu 2, nếu ở Câu 2 thì hiện nút Reset chơi lại từ đầu
    if (currentRound === 1) {
        resetBtn.textContent = "➡️ Tiến đến Câu 2 (Mốc tiếp theo)";
        resetBtn.onclick = function() { initGame(2); };
    } else {
        resetBtn.textContent = "🔄 Khởi động lại từ Câu 1";
        resetBtn.onclick = function() { initGame(1); };
    }
    resetBtn.classList.remove('hidden');
}

// 9. Lắng nghe các sự kiện tương tác
guessBtn.addEventListener('click', handleGuess);
guessInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') handleGuess();
});

// Chạy game mặc định từ câu 1 khi tải trang
initGame(1);
