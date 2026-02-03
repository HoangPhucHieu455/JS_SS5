// Khai báo 3 mảng rỗng
let booksId = [];
let booksName = [];
let bookStatus = [];

// Bảng ánh xạ tình trạng
const statusMap = {
    1: "Hỏng nhẹ",
    2: "Hỏng nặng",
    3: "Cần sửa gấp",
    4: "Đã sửa xong",
    5: "Loại bỏ"
};

// Hàm hiển thị danh sách
function showBooks() {
    console.log(`\n=> Danh sách hiện tại (${booksId.length} cuốn):`);
    for (let i = 0; i < booksId.length; i++) {
        console.log(`${i + 1}. [${booksId[i]}] ${booksName[i]} - ${bookStatus[i]}`);
    }
}

// ==========================
// Nhập dữ liệu ban đầu
// ==========================
const prompt = require("prompt-sync")({ sigint: true });

let n;
do {
    n = parseInt(prompt("Có bao nhiêu cuốn sách cần kiểm tra tình trạng hôm nay? "));
} while (isNaN(n) || n <= 0);

for (let i = 0; i < n; i++) {
    let id;
    do {
        id = prompt(`Nhập mã sách thứ ${i+1}: `);
    } while (!id || id.trim() === "");

    let name;
    do {
        name = prompt(`Nhập tên sách thứ ${i+1}: `);
    } while (!name || name.trim() === "");

    let statusChoice;
    do {
        statusChoice = parseInt(prompt("Nhập tình trạng ban đầu (1: Hỏng nhẹ, 2: Hỏng nặng, 3: Cần sửa gấp): "));
    } while (![1,2,3].includes(statusChoice));

    booksId.push(id);
    booksName.push(name);
    bookStatus.push(statusMap[statusChoice]);
}

showBooks();

do {
    console.log("\n--- MENU CHỈNH SỬA ---");
    console.log("1. Sửa tình trạng một cuốn sách");
    console.log("2. Loại bỏ (xóa) một cuốn sách");
    console.log("0. Kết thúc và in báo cáo cuối");

    choice = prompt("Bạn chọn: ");

    if (choice === "1") {
        let id = prompt("Nhập mã sách cần sửa: ");
        let index = -1;
        for (let i = 0; i < booksId.length; i++) {
            if (booksId[i] === id) {
                index = i;
                break;
            }
        }
        if (index === -1) {
            console.log("=> Không tìm thấy mã sách này!");
        } else {
            let newStatus;
            do {
                newStatus = parseInt(prompt("Chọn tình trạng mới (1: Hỏng nhẹ, 2: Hỏng nặng, 3: Cần sửa gấp, 4: Đã sửa xong, 5: Loại bỏ): "));
            } while (![1,2,3,4,5].includes(newStatus));
            bookStatus[index] = statusMap[newStatus];
            console.log("=> Đã cập nhật tình trạng!");
        }
        showBooks();
    } else if (choice === "2") {
        let id = prompt("Nhập mã sách cần xóa: ");
        let index = -1;
        for (let i = 0; i < booksId.length; i++) {
            if (booksId[i] === id) {
                index = i;
                break;
            }
        }
        if (index === -1) {
            console.log("=> Không tìm thấy mã sách này!");
        } else {
            booksId.splice(index, 1);
            booksName.splice(index, 1);
            bookStatus.splice(index, 1);
            console.log("=> Đã xóa sách khỏi danh sách!");
        }
        showBooks();
    }

} while (choice !== "0");

console.log(" BÁO CÁO CUỐI ");
console.log("Tổng số sách còn lại:", booksId.length);

let countFixed = 0, countRemoved = 0;
for (let status of bookStatus) {
    if (status === "Đã sửa xong") countFixed++;
    if (status === "Loại bỏ") countRemoved++;
}
console.log("Số sách đã 'Đã sửa xong':", countFixed);
console.log("Số sách 'Loại bỏ':", countRemoved);

if (booksId.length > 0) {
    console.log("\nDanh sách các sách còn lại:");
    showBooks();
} else {
    console.log("\nKhông còn sách nào trong danh sách!");
}
