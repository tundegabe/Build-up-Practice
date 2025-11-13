
//select inputs

function myfunc(event) {
    event,preventDefault();
var nameInput = document.getElementById('nameInput').value;
var phoneNumberInput = document.getElementById('phoneNumberInput').value;
var addressInput = document.getElementById('addressInput').value;
var tempGender = document.getElementById('gender');


tempGender.checked ? gender = "Male" : gender = "Female";

localStorage.setItem('lsFullName', nameInput);
localStorage.setItem('lsGender', tempGender);
localStorage.setItem('lsNumber', phoneNumberInput);
localStorage.setItem('lsAddress', addressInput);

}