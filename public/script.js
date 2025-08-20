let API = 'http://localhost:5000/api/auth';
let userList = document.getElementById('userList');
let userForm = document.getElementById('userForm');

let userId = document.getElementById('userId');
let userName = document.getElementById('name');
let userEmail = document.getElementById('email');
let userAge = document.getElementById('age');

// Fetch and display users
async function fetchUsers() {
    try {
        let fetchResponse = await fetch(API);
        let users = await fetchResponse.json();

        let list = users.map(user => `
            <tr>
                <td>${user.name}</td>
                <td>${user.age}</td>
                <td>${user.email}</td>
                <td>
                    <button class="btn btn-sm btn-warning" onclick='editUser(${JSON.stringify(user)})'>Edit</button>
                    <button class="btn btn-sm btn-danger" onclick="deleteUser('${user._id}')">Delete</button>
                </td>
            </tr>
        `).join('');

        userList.innerHTML = `
            <table class="table">
                <thead>
                    <tr><th>Name</th><th>Age</th><th>Email</th><th>Actions</th></tr>
                </thead>
                <tbody>${list}</tbody>
            </table>
        `;
    } catch (err) {
        console.error('Error fetching users:', err);
        userList.innerHTML = '<p class="text-danger">Failed to load users.</p>';
    }
}

// Handle form submission for add/update
userForm.addEventListener('submit', async e => {
    e.preventDefault();

    let id = userId.value;
    let user = {
        name: userName.value.trim(),
        email: userEmail.value.trim(),
        age: parseInt(userAge.value.trim())
    };

    let method = id ? 'PUT' : 'POST';
    let url = id ? `${API}/${id}` : API;

    try {
        let response = await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(user)
        });

        let result = await response.json();

        if (!response.ok) {
            alert(result.message || "Error saving user");
            return;
        }

        alert(id ? "User updated successfully!" : "User added successfully!");
        userForm.reset();
        userId.value = '';
        fetchUsers();
    } catch (err) {
        console.error('Error saving user:', err);
        alert('Something went wrong.');
    }
});

// Populate form for editing
function editUser(user) {
    userId.value = user._id;
    userName.value = user.name;
    userEmail.value = user.email;
    userAge.value = user.age;
}

// Delete user
async function deleteUser(id) {
    if (!confirm("Are you sure you want to delete this user?")) return;

    try {
        let res = await fetch(`${API}/${id}`, { method: 'DELETE' });
        if (!res.ok) {
            let result = await res.json();
            alert(result.message || 'Delete failed');
            return;
        }
        alert("User deleted successfully");
        fetchUsers();
    } catch (err) {
        console.error('Delete error:', err);
        alert('Something went wrong.');
    }
}

fetchUsers();
