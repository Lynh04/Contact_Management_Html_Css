const btnAdd = document.getElementById("btnAdd");
const dialogAdd = document.getElementById("dialogAdd");
const btnCloseAdd = document.getElementById("btnCloseAdd");
const btnCancelAdd = document.getElementById("btnCancelAdd");
const btnEdit = document.getElementById("btnEdit");
const btnDeleteDialog = document.getElementById("btnDeleteDialog");
const dialogDelete = document.getElementById("dialogDelete");
const btnCloseDelete = document.getElementById("btnCloseDelete");
const dialogAddTitle = document.getElementById("dialogAddTitle");
const dialogAddDescription = document.getElementById("dialogAddDescription");
const dialogAddItemTen = document.getElementById("dialogAddItemTen");
const dialogAddItemSdt = document.getElementById("dialogAddItemSdt");
const dialogAddItemEmail = document.getElementById("dialogAddItemEmail");
const dialogAddItemDiachi = document.getElementById("dialogAddItemDiachi");
const btnAddContact = document.getElementById("btnAddContact");




btnAdd.onclick = function() {
    alert("Hello My Website of meeeeeeee");
    btnAdd.style.backgroundColor = "red";
    btnAdd.innerText = "Clicked";
    dialogAdd.showModal();
}

btnCloseAdd.onclick = function(){
  dialogAdd.close();
}

btnCancelAdd.onclick = function(){
  dialogAdd.close();
}
btnDeleteDialog.onclick = function(){
  dialogDelete.showModal();
}
btnCloseDelete.onclick = function(){
  dialogDelete.close();
}

btnAddContact.onclick = function(){
  const tenValue = dialogAddItemTen.value;
  const sdtValue = dialogAddItemSdt.value;
  const emailValue = dialogAddItemEmail.value;
  const addressValue = dialogAddItemDiachi.value;
  console.log(tenValue)
  alert("Tên: " + tenValue + "\nSố điện thoại: " + sdtValue + "\nEmail: " + emailValue + "\nĐịa chỉ: " + addressValue);

  //nếu dialogAddItemTen < 3 => show alert lỗi
  if(dialogAddItemTen.value.length < 3){
    alert("Họ tên phải có ít nhất 3 ký tự");
  }
  //nếu dialogAddItemEmail thiếu @ => show alert email không hợp lệ
  if(!dialogAddItemEmail.value.includes("@")){
    alert("Email không hợp lệ");
  }
  //nếu dialogAddItemSdt không chứa số và dấu + và chưa đủ 10 số thì => show alert số điện thoại không hợp lệ 
  const sdtRegex = /^[+][0-9]{10,12}$/;
  if(!sdtRegex.test(dialogAddItemSdt.value)){
    alert("Số điện thoại không hợp lệ");
  }
  
}



