function checkPassword() {
    var Password = document.getElementById('password').value.length;
    var Condition = document.getElementById('condition');
    if (Password === 0) {
        Condition.innerHTML = '';
    } else if (Password > 6) {
        Condition.innerHTML = 'Correct'; Condition.style.color = "#249109";
    } else {
        Condition.innerHTML = 'The password should contain more then 6 charachters'; Condition.style.color = "#940c0cff";
    }
    
}
document.getElementById('password').addEventListener('input', checkPassword);