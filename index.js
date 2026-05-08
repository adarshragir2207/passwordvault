const form = document.getElementById('passwordForm');
const passwordList = document.getElementById('passwordList');
const searchInput = document.getElementById('search');

let passwords = JSON.parse(localStorage.getItem('passwords')) || [];

function renderPasswords(data) {
    passwordList.innerHTML = '';

    data.forEach((item, index) => {
        const div = document.createElement('div');
        div.classList.add('password-item');

        div.innerHTML = `
            <h3>${item.website}</h3>
            <p><strong>Username:</strong> ${item.username}</p>
            <p><strong>Password:</strong> ${item.password}</p>
            <button class="delete-btn" onclick="deletePassword(${index})">Delete</button>
        `;

        passwordList.appendChild(div);
    });
}

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const website = document.getElementById('website').value;
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    const newPassword = {
        website,
        username,
        password
    };

    passwords.push(newPassword);

    localStorage.setItem('passwords', JSON.stringify(passwords));

    renderPasswords(passwords);

    form.reset();

    console.log('Password Added');
});

function deletePassword(index) {
    passwords.splice(index, 1);
    localStorage.setItem('passwords', JSON.stringify(passwords));
    renderPasswords(passwords);

    console.log('Password Deleted');
}

searchInput.addEventListener('input', () => {
    const value = searchInput.value.toLowerCase();

    const filtered = passwords.filter(item =>
        item.website.toLowerCase().includes(value)
    );

    renderPasswords(filtered);
});

renderPasswords(passwords);
