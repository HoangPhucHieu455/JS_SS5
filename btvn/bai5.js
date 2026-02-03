
let readerCardIds = [];
let readerNames = [];
let borrowedBookCodes = [];
let overdueDays = [];


let n = parseInt(prompt("Hôm nay có bao nhiêu bạn đọc bị ghi nhận quá hạn? "));


for (let i = 0; i < n; i++) {
    let cardId;
    
    do {
        cardId = prompt(`Nhập mã thẻ bạn đọc thứ ${i+1}:`);
        let isDuplicate = false;
        for (let j = 0; j < readerCardIds.length; j++) {
            if (readerCardIds[j].toLowerCase() === cardId.toLowerCase()) {
                isDuplicate = true;
                alert("Mã thẻ đã tồn tại, vui lòng nhập lại!");
                break;
            }
        }
        if (!isDuplicate) break;
    } while (true);


    let name;
    do {
        name = prompt(`Nhập tên bạn đọc thứ ${i+1}:`);
    } while (!name || name.trim() === "");

    let books = prompt(`Nhập các mã sách đang mượn (cách nhau bởi dấu phẩy):`);

    let overdue;
    do {
        overdue = parseInt(prompt(`Nhập số ngày quá hạn: (>=0)`));
    } while (isNaN(overdue) || overdue < 0);


    readerCardIds.push(cardId);
    readerNames.push(name);
    borrowedBookCodes.push(books);
    overdueDays.push(overdue);
}


let countOver10 = 0;
for (let i = 0; i < overdueDays.length; i++) {
    if (overdueDays[i] >= 10) countOver10++;
}
console.log("Tổng số bạn đọc quá hạn ≥ 10 ngày:", countOver10);


console.log("Danh sách mã thẻ mượn cả JS và PYT:");
for (let i = 0; i < borrowedBookCodes.length; i++) {
    let books = borrowedBookCodes[i].split(",");
    let hasJS = false, hasPYT = false;
    for (let book of books) {
        book = book.trim().toUpperCase();
        if (book.startsWith("JS")) hasJS = true;
        if (book.startsWith("PYT")) hasPYT = true;
    }
    if (hasJS && hasPYT) {
        console.log(readerCardIds[i]);
    }
}


let maxOverdue = -1;
let maxReader = "";
for (let i = 0; i < overdueDays.length; i++) {
    if (overdueDays[i] > maxOverdue) {
        maxOverdue = overdueDays[i];
        maxReader = readerNames[i];
    }
}
console.log("Bạn đọc có số ngày quá hạn cao nhất:", maxReader);


let countOver7 = 0;
for (let i = 0; i < overdueDays.length; i++) {
    if (overdueDays[i] >= 7) countOver7++;
}

if (countOver7 === 0) {
    console.log("Tình hình trả sách hôm nay khá tốt!");
} else if (countOver7 >= 1 && countOver7 <= 4) {
    console.log("Cần gửi nhắc nhở cho một số bạn đọc!");
} else {
    console.log("Tình trạng quá hạn nghiêm trọng! Cần liên hệ ngay!");
}
