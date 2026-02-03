let bookName=[];
let bookId=[];
let inventorQty=[];
let n=parseInt(prompt("Có bao nhiêu loại sách cần bổ sung hôm nay: "));
for(let i=0;i<n;i++){
   let name=prompt("Nhập vào tên sách thứ "+(i+1));
   let id=prompt("Nhập vào id sách thứ "+(i+1));
   let qty=parseInt(prompt("Nhập vào số lượng tồn kho htai sách thứ "+(i+1)));
   bookName.push(name);
   bookId.push(id);
   inventorQty.push(qty);
}
let count=0;
for(let i=0;i<bookName.length;i++){
    count++;
}
console.log("Danh sách sách cần bổ sung "+(count+"loại"));
for(let i=0;i<bookName.length;i++){
    console.log((i+1)+". "+"Mã :"+bookId[i]+ "Tên :"+bookName[i]+"Còn"+ inventorQty[i]+"bản");
}
let count1=0;
for( let i=0;i<inventorQty.length;i++){
    if(inventorQty[i]<=5)count1++;
}
console.log("số sách có tồn kho ≤  5 bản :"+count1 + "loại");
let count2=0;
for( let i=0;i<inventorQty.length;i++){
    if(inventorQty[i]===0){
        console.log("Các mã sách đã hết hàng (0 bản ):"+bookId(i));

    }
    
}
