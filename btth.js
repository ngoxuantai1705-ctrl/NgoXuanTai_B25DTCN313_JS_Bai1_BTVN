//khai bao cac bien 
let bookName="Lap trinh web voi JS";
let author="Ngo Xuan Tai";
let pulish=2022;
let price=100.000;
let quantity=100;

//chuan hoa du lieu
//ten sach bo khoang trang thuong o hai dau, chuyen het thanh in hoa
 bookName.trim();//loai bo khang trang dau cuoi
 bookName.toUpperCase();//chuyen tat ca thanh in hoa
 console.log("Chuoi sau khi looai bo khoang trang va chuyen thanh in hoa:",bookName.toUpperCase().trim(),);
 //tac gia thanh chu in hoa
 console.log("ten tac gia thanh chu in hoa",author.toUpperCase(),);

 //Tạo mã định danh (Book ID):
// Mã sách được tạo tự động theo công thức: 3 ký tự đầu của Tên tác giả + Năm xuất bản + một số ngẫu nhiên từ 1 đến 1000.
//Ví dụ: Tác giả "NGUYEN VAN A", năm "2020", số ngẫu nhiên "123" -> Mã sách: "NGU2020-123"
console.log(
    "3 ki tu dau ten tac gia:",author.slice(0,3),
);
console.log(
    "nam xuat ban:",pulish
);
console.log(
    "so ngau hien tu 1 den 1000",Math.ceil(Math.random()*1000),
);

let bookCode=`${author.slice(0,3)}${pulish}${Math.ceil(Math.random()*1000)};`
console.log("ma sach:",bookCode);

//Tính toán số liệu:
//Tuổi của sách: Tính xem sách đã xuất bản được bao nhiêu năm (Lấy năm hiện tại là 2026 trừ đi Năm xuất bản).
//Tổng giá trị nhập kho: Giá tiền x Số lượng.
console.log("thoi gian hien tai:",new Date());
//lay ra nam
let year =new Date().getFullYear();
let month =new Date().getMonth();
let date =new Date().getDate();
let hours =new Date().getHours();
let second =new Date().getSeconds();

//tinh tuoi cua sach
let bookAge =year-pulish;
console.log(
    "Lay ra duoc tuoi cua sach:",bookAge
);
//lay tong gia tri
let totalPrice= price*quantity;
console.log("tong gia tri cua sach",totalPrice);

//in ra phieu nhap kho
console.log(
    `--- PHIẾU NHẬP KHO ---

Mã sách: ${bookCode}

Tên sách: ${bookName.toUpperCase().trim()}

Tác giả: ${author.toUpperCase()}

Năm xuất bản: ${pulish}

Tuổi sách: ${bookAge}

Tổng giá trị: ${totalPrice}
Ngăn kệ gợi ý: Kệ số ${Math.ceil(Math.random()*1000)} (Số ngẫu nhiên từ 1-10 tạo ra bằng Math Object)`
);






