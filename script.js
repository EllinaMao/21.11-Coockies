/**
 * @example 
 * setCookies(name, 'Natalia', 6);
* @param {string} name - cookie name
* @param {string} value - what will be in cookie
* @param {number} months - how long cookies will last
*/
function setCookies(name, value, months) {
    let expires = "";
    if (!Number.isInteger(months)) {
        console.error("Error with data");
    }
    if (months && months > 0) {
        let date = new Date();
        date.setMonth(date.getMonth() + months);
        expires = "; expires=" + date.toUTCString();
    }
    document.cookie = name + '=' + (encodeURIComponent(value) || '') + expires + '; path=/';
}

function getCookie(name) {
    let nameCookie = name + '=';
    let cookie_ = document.cookie.split(';');

    for (let i = 0; i < cookie_.length; i++) {
        let c = cookie_[i];
        while (c.charAt(0) == ' ') {
            c = c.substring(1, c.length);
        }
        if (c.indexOf(nameCookie) == 0) {
            return decodeURIComponent(c.substring(nameCookie.length, c.length));
        }
    }
    return null;
}

/**
* @param {Array} formData - elements what we need to fillin form of standart form
*/
function loadArray(formData) {
    formData.forEach(element => {
        let c = getCookie(element);
        if (c) {
            document.getElementById(element).value = c;
        }
    });
}

function loadInput(value) {
    const saveData = getCookie(value);
    if (saveData) {
        const langsArray = saveData.split(',');
        langsArray.forEach(val => {
            const cb = document.querySelector(`input[name=${value}][value="${val}"]`);
            if (cb) cb.checked = true;
        });
    }
}

function loadData() {
    const form = document.getElementById('regForm');
    let data = ['login', 'fullname', 'email', 'info', 'field']
    loadArray(data);
    loadInput('gender');
    loadInput('langs');
}

document.addEventListener('DOMContentLoaded', loadData);

document.addEventListener('submit', function (e) {
    e.preventDefault();

    const login = document.getElementById('login').value;
    const pass = document.getElementById('password').value;
    const confirm = document.getElementById('confirm_password').value;
    const email = document.getElementById('email').value;

    if (!login || !pass || !email) {
        alert("Пожалуйста, заполните обязательные поля (Логин, Пароль, Email).");
        return;
    }

    if (pass !== confirm) {
        alert("Пароли не совпадают!");
        return;
    }

    if (!email.includes('@') || !email.includes('.')) {
        alert("Введите корректный email.");//to do add pattern to email from stack overflow
        return;
    }

    setCookies('login', login, 7);
    setCookies('fullname', document.getElementById('fullname').value, 7);
    setCookies('email', email, 7);
    setCookies('info', document.getElementById('info').value, 7);
    setCookies('field', document.getElementById('field').value, 7);

    const gender = document.querySelector('input[name="gender"]:checked');
    if (gender) setCookies('gender', gender.value, 7);

    const langs = Array.from(document.querySelectorAll('input[name="langs"]:checked'))
        .map(cb => cb.value);
    setCookies('langs', langs.join(','), 7);

    alert("Данные успешно сохранены в Cookie! Перезагрузите страницу, чтобы проверить.");
});

// document.getElementById('resetBtn').addEventListener('click', () => {
//     // reset
// });