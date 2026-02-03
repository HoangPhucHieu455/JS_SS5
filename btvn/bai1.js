let books = [];

let n =parseInt(prompt("Bạn muốn trả bao nhiêu cuốn sách"));
for(let i=0;i<n;i++){
    let bookName=prompt("Nhập tên cuốn sách thứ :"+(i+1));
    books.push(bookName);
}

let count = 0;
for(let i=0;i<books.length;i++){
    count++;
}
console.log("Tổng số sách được trả : "+count);
console.log("Danh sách đã trả : ") 
for(let i=0;i<n;i++){
    console.log((i+1)+"."+books[i])
}