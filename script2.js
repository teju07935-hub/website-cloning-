document.getElementById("form").addEventListener("submit", function(event) {

    // event.preventDefault();
let fname = document.getElementById("fname").value;
let lname = document.getElementById("lname").value;
let email = document.getElementById("email").value;
let phone = document.getElementById("phone").value;
let employeeId = document.getElementById("employeeId").value;
let department = document.getElementById("department").value;
let date = document.getElementById("date").value;


    alert("First Name: " + fname + "\nLast Name: " + lname + "\nEmail: " + email + "\nPhone: " + phone + "\nEmployee ID: " + employeeId + "\nDepartment: " + department + "\nStart Date: " + date);
});
