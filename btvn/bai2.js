let books = [];

let n=parseInt(prompt("Hôm nay có bao nhiêu cuốn sách bị trả muộn : "));
for(i=0;i<n;i++){
let bookName=prompt("Nhập tên cuốn sách bị trả muộn thứ "+(i+1)+":");
books.push(bookName);
}
let count=0;
for(let i=0;i<books.length;i++){
    count++;
}
console.log("Tổng số sách được trả :"+ count);
console.log("Danh sách bị trả muộn :")
for(let i=0;i<books.length;i++){
    console.log((i+1)+"."+books[i]);
}