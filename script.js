const title = document.querySelector('#welcome-title');
const welcome = document.querySelector('.demo-welcome');
const registratimonSection = document.querySelector('.registration-section');

//page render
document.addEventListener('DOMContentLoaded', () => {
    const data = {
        username: localStorage.getItem('currentUserName')
    };

    if (data.username) {
        welcome.style.display = 'block';
        registratimonSection.style.display = 'none';
        title.textContent = `Приветствуем вас, ${data.username}!`;
    } else {
        welcome.style.display = 'none';
        registratimonSection.style.display = 'block';
    }
});

//registration form
const regForm = document.querySelector('#registration-form');
const passwordMatchError = document.querySelector('#password-match-error');

regForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(regForm);
    const data = Object.fromEntries(formData.entries());

    if (data.password !== data.password2) {
        passwordMatchError.style.display = 'block';
        return;
    }
    passwordMatchError.style.display = 'none';

    const passwordRegExp = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;
    if (!passwordRegExp.test(data.password)) {
        alert('Пароль должен быть не менее 8 символов, содержать цифру, заглавную букву и спецсимвол');
        return;
    }
    const passwordInput = document.querySelector("#password");
    passwordInput.addEventListener("input", () => {
        if (passwordInput.value.length < 8) {
            passwordInput.style.border = "2px solid red";
        } else {
            passwordInput.style.border = "2px solid green";
        }
    });

    const emailRegExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegExp.test(data.email)) {
        alert('Введите корректный email');
        return;
    }

    localStorage.setItem('currentUserName', data.username);

    const userProfile = {
        username: data.username,
        email: data.email,
        password: data.password
    };

    localStorage.setItem('currentUser', JSON.stringify(userProfile));


    title.textContent = `Привет, ${data.username}!`;
    alert('Рады знакомству, ' + data.username);

    regForm.reset();

    welcome.style.display = 'block';
    title.textContent = `Привет, ${data.username}!`;
    registratimonSection.style.display = 'none';

});

//pswd validation
const passwordInput = document.querySelector('#password');
passwordInput.addEventListener('input', () => {
    if (passwordInput.value.length < 8) {
        passwordInput.style.border = '2px solid red';
    } else {
        passwordInput.style.border = '2px solid green';
    }
});

//setting page
document.addEventListener('DOMContentLoaded', () => {
    const registrationSection = document.querySelector('.registration-section');
    const appContainer = document.querySelector('.demo-welcome');

    const userData = localStorage.getItem('currentUser');

    if (!userData) return; 

    const user = JSON.parse(userData);

    registrationSection.style.display = 'none';


    const profileBlock = document.createElement('div');
    profileBlock.classList.add('demo-section', 'profile');

    const title = document.createElement('h3');
    title.textContent = 'Настройки профиля';

    const nameEl = document.createElement('p');
    nameEl.textContent = `Имя: ${user.username}`;

    const emailEl = document.createElement('p');
    emailEl.textContent = `Email: ${user.email}`;

    const logoutBtn = document.createElement('button');
    logoutBtn.textContent = 'Выйти';

    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('currentUser');
        localStorage.removeItem('currentUserName');
        location.reload();
    });

    profileBlock.append(title, nameEl, emailEl, logoutBtn);

    appContainer.append(profileBlock);
});
