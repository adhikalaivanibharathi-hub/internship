const API_URL = "/api/users";


// Fetch and display users
async function fetchUsers() {

    try {

        const response = await fetch(API_URL);

        const users = await response.json();

        displayUsers(users);

    } catch (error) {

        console.error("Error fetching users:", error);

        document.getElementById("userList").innerHTML =
            "<p>Unable to fetch users.</p>";
    }
}


// Display users on the page
function displayUsers(users) {

    const userList = document.getElementById("userList");

    userList.innerHTML = "";

    if (users.length === 0) {

        userList.innerHTML = "<p>No users available.</p>";

        return;
    }

    users.forEach(user => {

        const card = document.createElement("div");

        card.className = "user-card";

        card.innerHTML = `
            <div class="user-info">
                <h3>${user.name}</h3>
                <p>${user.email}</p>
                <small>User ID: ${user.id}</small>
            </div>

            <div class="actions">

                <button onclick="editUser(${user.id})">
                    Edit
                </button>

                <button
                    class="delete-btn"
                    onclick="deleteUser(${user.id})">
                    Delete
                </button>

            </div>
        `;

        userList.appendChild(card);
    });
}


// Add new user
document
    .getElementById("userForm")
    .addEventListener("submit", async function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;

        try {

            const response = await fetch(API_URL, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    name: name,
                    email: email
                })

            });

            const result = await response.json();

            alert(result.message);

            document.getElementById("userForm").reset();

            fetchUsers();

        } catch (error) {

            console.error("Error adding user:", error);

            alert("Unable to add user.");
        }
    });


// Delete user
async function deleteUser(id) {

    const confirmation = confirm(
        "Are you sure you want to delete this user?"
    );

    if (!confirmation) {
        return;
    }

    try {

        const response = await fetch(`${API_URL}/${id}`, {

            method: "DELETE"

        });

        const result = await response.json();

        alert(result.message);

        fetchUsers();

    } catch (error) {

        console.error("Error deleting user:", error);

        alert("Unable to delete user.");
    }
}


// Edit user
async function editUser(id) {

    try {

        const response = await fetch(`${API_URL}/${id}`);

        const user = await response.json();

        document.getElementById("updateId").value = user.id;
        document.getElementById("updateName").value = user.name;
        document.getElementById("updateEmail").value = user.email;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    } catch (error) {

        console.error("Error loading user:", error);

        alert("Unable to load user.");
    }
}


// Update user
document
    .getElementById("updateForm")
    .addEventListener("submit", async function (event) {

        event.preventDefault();

        const id = document.getElementById("updateId").value;
        const name = document.getElementById("updateName").value;
        const email = document.getElementById("updateEmail").value;

        try {

            const response = await fetch(`${API_URL}/${id}`, {

                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    name: name,
                    email: email
                })

            });

            const result = await response.json();

            alert(result.message);

            document.getElementById("updateForm").reset();

            fetchUsers();

        } catch (error) {

            console.error("Error updating user:", error);

            alert("Unable to update user.");
        }
    });


// Load users when page opens
fetchUsers();