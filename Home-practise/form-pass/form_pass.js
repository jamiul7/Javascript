function formDataSend(event){
event.preventDefault();

    let uName = document.getElementById('name').value;
let email = document.getElementById('email').value;
let password = document.getElementById('password').value;
let gender = document.querySelector('input[name="gender"]:checked');
let hobby = document.querySelectorAll('input[name="hobby"]:checked');
let dob = document.getElementById('dob').value;
let course = document.getElementById('course').value;

let hobbyValue = [];
for(let i = 0;i<hobby.length; i++){
hobbyValue.push(hobby[i].value); 
}

let output = "Name: " + uName + "\n"
+ "Email: " + email + "\n"
+ "Password : " + password + "\n"
+ "Gender : " + gender.value + "\n"
+ "Hobby: " + hobbyValue + "\n"
+ "DoB: " + dob + "\n"
+ "Course: " + course + "\n"



let newWindow = window.open('', '_blank');
newWindow.document.write("<pre>" + output + "</pre>");
}

let myForm = document.getElementById('myForm');
myForm.addEventListener('submit', formDataSend);