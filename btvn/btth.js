// Khai báo mảng ban đầu
let books = ["Nha Gia Kim", "Dac Nhan Tam", "Tuan Lam Viec 4 Gio"];

function showMenu() {
    console.log("\n--- THƯ VIỆN KHOA HỌC ---");
    console.log("1. Xem danh sách");
    console.log("2. Nhập sách mới");
    console.log("3. Mượn sách (Xóa)");
    console.log("4. Sửa tên sách");
    console.log("5. Sắp xếp kệ");
    console.log("0. Thoát");

function showBooks() {
    console.log(`\n=> Danh sách hiện tại (${books.length} cuốn):`);
    for (let i = 0; i < books.length; i++) {
        console.log(`${i + 1}. ${books[i]}`);
    }
}


function addBook(promptSync) {
    let newBook = promptSync("Nhập tên sách mới: ");
    books.push(newBook);
    console.log(`=> Đã thêm thành công cuốn '${newBook}'!`);
}


function borrowBook(promptSync) {
    let bookName = promptSync("Nhập tên sách muốn mượn: ");
    let index = books.indexOf(bookName);
    if (index === -1) {
        console.log(`=> Lỗi: Không tìm thấy sách '${bookName}'!`);
    } else {
        books.splice(index, 1);
        console.log(`=> Đã cho mượn cuốn '${bookName}'.`);
    }
}

function updateBook(promptSync) {
    let oldName = promptSync("Nhập tên sách cần sửa: ");
    let index = books.indexOf(oldName);
    if (index === -1) {
        console.log(`=> Lỗi: Không tìm thấy sách '${oldName}'!`);
    } else {
        let newName = promptSync("Nhập tên mới: ");
        books[index] = newName;
        console.log(`=> Đã cập nhật '${oldName}' thành '${newName}'.`);
    }
}


function sortBooks() {
    books.sort();
    console.log("=> Danh sách sau khi sắp xếp:");
    showBooks();
}


const promptSync = require("prompt-sync")({ sigint: true });

let choice;
do {
    showMenu();
    choice = promptSync("Bạn chọn: ");
    switch (choice) {
        case "1":
            showBooks();
            break;
        case "2":
            addBook(promptSync);
            break;
        case "3":
            borrowBook(promptSync);
            break;
        case "4":
            updateBook(promptSync);
            break;
        case "5":
            sortBooks();
            break;
        case "0":
            console.log("Thoát chương trình. Tạm biệt!");
            break;
        default:
            console.log("=> Lựa chọn không hợp lệ, vui lòng nhập lại!");
    }
} while (choice !== "0");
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

// Hiển thị danh sách ban đầu
showBooks();

// ==========================
// Chế độ chỉnh sửa
// ==========================
let choice;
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

console.log("\n--- BÁO CÁO CUỐI ---");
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
