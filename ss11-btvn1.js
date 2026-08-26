let year = +prompt("Moi ban nhap vao mot nam!");

if (year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)) {
  alert("Day la nam nhuan");
} else {
  alert("Day khong phai la nam nhuan");
}
