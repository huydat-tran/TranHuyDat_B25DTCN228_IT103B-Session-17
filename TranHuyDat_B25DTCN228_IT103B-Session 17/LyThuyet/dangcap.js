// 1. Thao tác thêm dữ liệu trên local storage
localStorage.setItem("username", "Nguyễn Văn A");
localStorage.setItem("age", 20);
localStorage.setItem("isMarried", true);

const user = [
  {
    id: 1,
    name: "Trương Công DUy",
  },
  {
    id: 2,
    name: "Trần Huy Đạt",
  },
];

// Note: Dữ liệu có kiểu object, array, khi lưu lên localStorage sẽ
// không được hiểu bởi vì dữ liệu

// Cách chuyển đổi dữ liệu từ danjg JS thành JSON
console.log(JSON.stringify(user));

localStorage.setItem("users", JSON.stringify(user));

// 2. Thao tác đọc dữ liệu

console.log(localStorage.getItem("userName"));

// Cách chuyển đổi từ kiểu JSON sang JS
console.log(
  ("User đã chuyển đổi: ", localStorage.parse(localStorage.getItem("user"))),
);

// Xóa 1 key khỏi local
localStorage.removeItem("age");

// 4. Thao tác xóa tất cả dữ liệu khỏi local
localStorage.clear();
