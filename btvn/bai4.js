
let booksId = [];
let booksName = [];
let booksCategory = [];
let inventoryQuantity = [];


let n;
while (true) {
    n = parseInt(prompt("Có bao nhiêu loại sách cần nhập thông tin hôm nay? "));
    if (n > 0) break;
    console.log(" Vui lòng nhập số nguyên dương.");
}


for (let i = 0; i < n; i++) {
    console.log(`\nNhập thông tin cho sách thứ ${i + 1}:`);

   
    let bookId;
    while (true) {
        bookId = prompt(`Nhập mã sách thứ ${i + 1}: `).trim();
        if (bookId === "") {
            console.log(" Mã sách không được để trống.");
        } else if (booksId.includes(bookId)) {
            console.log(" Mã sách đã tồn tại, vui lòng nhập lại.");
        } else {
            break;
        }
    }

    let bookName;
    while (true) {
        bookName = prompt(`Nhập tên sách thứ ${i + 1}: `).trim();
        if (bookName === "") {
            console.log("Tên sách không được để trống.");
        } else {
            break;
        }
    }

    let bookCategory = prompt(
        `Nhập các thể loại của sách thứ ${i + 1} (cách nhau bởi dấu phẩy): `
    ).trim();


    let quantity;
    while (true) {
        quantity = parseInt(prompt(`Nhập số lượng tồn kho của sách thứ ${i + 1}: `));
        if (isNaN(quantity) || quantity < 0) {
            console.log(" Số lượng tồn kho phải là số nguyên ≥ 0.");
        } else {
            break;
        }
    }


    booksId.push(bookId);
    booksName.push(bookName);
    booksCategory.push(bookCategory);
    inventoryQuantity.push(quantity);
}


let countLapTrinh = booksCategory.filter(cat =>
    cat.toLowerCase().includes("lập trình")
).length;
console.log(`\nTổng số sách thuộc thể loại 'Lập trình': ${countLapTrinh}`);


console.log("\nDanh sách mã sách thuộc cả hai thể loại 'JavaScript' và 'Web':");
for (let i = 0; i < n; i++) {
    let catLower = booksCategory[i].toLowerCase();
    if (catLower.includes("javascript") && catLower.includes("web")) {
        console.log(booksId[i]);
    }
}


let minQuantity = Math.min(...inventoryQuantity);
let minIndex = inventoryQuantity.indexOf(minQuantity);
console.log("\nLoại sách có số lượng tồn kho thấp nhất:");
console.log(
    `Mã sách: ${booksId[minIndex]}, Tên sách: ${booksName[minIndex]}, Tồn kho: ${inventoryQuantity[minIndex]}`
);
