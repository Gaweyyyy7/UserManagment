const API_URL = 'http://localhost:5000/api/users';

// DOM Elements
const signupForm = document.getElementById('signupForm');
const editForm = document.getElementById('editForm');
const usersList = document.getElementById('usersList');
const editModal = document.getElementById('editModal');
const closeModal = document.getElementById('closeModal');
const cancelEdit = document.getElementById('cancelEdit');
const refreshBtn = document.getElementById('refreshBtn');
const notification = document.getElementById('notification');
const notificationMessage = document.getElementById('notificationMessage');

// Validate name (only letters and spaces, no numbers or special characters)
function validateName(name, fieldName) {
    name = name.trim();
    if (!name) {
        return { valid: false, message: `${fieldName} is required` };
    }
    if (/\d/.test(name)) {
        return { valid: false, message: `${fieldName} cannot contain numbers` };
    }
    if (!/^[A-Za-z\s'-]+$/.test(name)) {
        return { valid: false, message: `${fieldName} cannot contain special characters like @, #, $, etc.` };
    }
    return { valid: true, message: '' };
}

// Validate date (not in future)
function validateDate(dateString, fieldName) {
    if (!dateString) {
        return { valid: false, message: `${fieldName} is required` };
    }
    const selectedDate = new Date(dateString);
    const today = new Date();
    today.setHours(23, 59, 59, 999);
    if (selectedDate > today) {
        return { valid: false, message: `${fieldName} cannot be in the future` };
    }
    return { valid: true, message: '' };
}

function showFieldError(fieldId, errorId, message) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(errorId);
    if (field && errorElement) {
        field.classList.add('error');
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

function clearFieldError(fieldId, errorId) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(errorId);
    if (field && errorElement) {
        field.classList.remove('error');
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }
}

function showNotification(message, isError = false) {
    notificationMessage.textContent = message;
    notification.className = `notification ${isError ? 'error' : ''}`;
    notification.classList.remove('hidden');
    setTimeout(() => {
        notification.classList.add('hidden');
    }, 3000);
}

function formatDate(dateString) {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

function formatDateForInput(dateString) {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toISOString().split('T')[0];
}

function calculateAge(dateOfBirth) {
    if (!dateOfBirth) return 'N/A';
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    return age;
}

async function loadUsers() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Failed to load users');
        const users = await response.json();
        displayUsers(users);
    } catch (error) {
        usersList.innerHTML = `<p class="loading">Error loading users: ${error.message}</p>`;
        console.error('Error loading users:', error);
    }
}

function displayUsers(users) {
    if (users.length === 0) {
        usersList.innerHTML = `
            <div class="empty-state">
                <p>No users registered yet.</p>
                <p>Sign up to get started!</p>
            </div>
        `;
        return;
    }
    usersList.innerHTML = users.map(user => {
        const isUpdated = user.updatedAt && new Date(user.updatedAt) > new Date(user.createdAt);
        const age = calculateAge(user.age);
        return `
            <div class="user-card ${isUpdated ? 'updated' : ''}" data-id="${user._id}">
                <div class="user-header">
                    <div>
                        <span class="user-name">${user.firstName} ${user.lastName}</span>
                        ${isUpdated ? '<span class="user-badge badge-updated">Updated</span>' : '<span class="user-badge badge-new">New</span>'}
                    </div>
                    <div class="user-actions">
                        <button class="btn btn-edit" onclick="editUser('${user._id}')">Edit</button>
                        <button class="btn btn-delete" onclick="deleteUser('${user._id}')">Delete</button>
                    </div>
                </div>
                <div class="user-details">
                    <div class="user-detail">
                        <span class="user-detail-label">Age</span>
                        <span class="user-detail-value">${age} years</span>
                    </div>
                    <div class="user-detail">
                        <span class="user-detail-label">Date of Birth</span>
                        <span class="user-detail-value">${formatDate(user.age)}</span>
                    </div>
                    <div class="user-detail">
                        <span class="user-detail-label">Email</span>
                        <span class="user-detail-value">${user.email}</span>
                    </div>
                    <div class="user-detail">
                        <span class="user-detail-label">Gender</span>
                        <span class="user-detail-value">${user.gender}</span>
                    </div>
                    <div class="user-detail">
                        <span class="user-detail-label">Mobile</span>
                        <span class="user-detail-value">${user.mobileNo}</span>
                    </div>
                    <div class="user-detail">
                        <span class="user-detail-label">Address</span>
                        <span class="user-detail-value">${user.homeAddress}</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearFieldError('firstName', 'firstNameError');
    clearFieldError('lastName', 'lastNameError');
    clearFieldError('age', 'ageError');

    const formData = new FormData(signupForm);
    const firstName = formData.get('firstName').trim();
    const lastName = formData.get('lastName').trim();
    const age = formData.get('age');

    const firstNameValidation = validateName(firstName, 'First Name');
    if (!firstNameValidation.valid) {
        showFieldError('firstName', 'firstNameError', firstNameValidation.message);
        return;
    }
    const lastNameValidation = validateName(lastName, 'Last Name');
    if (!lastNameValidation.valid) {
        showFieldError('lastName', 'lastNameError', lastNameValidation.message);
        return;
    }
    const dateValidation = validateDate(age, 'Date of Birth');
    if (!dateValidation.valid) {
        showFieldError('age', 'ageError', dateValidation.message);
        return;
    }

    const email = formData.get('email').trim().toLowerCase();
    if (!email || !email.includes('@')) {
        showNotification('Please enter a valid email address', true);
        return;
    }

    const userData = {
        firstName,
        lastName,
        age,
        email,
        gender: formData.get('gender'),
        mobileNo: formData.get('mobileNo'),
        homeAddress: formData.get('homeAddress'),
        password: formData.get('password')
    };

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
        });
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Failed to create user');
        }
        showNotification('Signed successfully!');
        signupForm.reset();
        loadUsers();
    } catch (error) {
        showNotification(error.message, true);
        console.error('Error creating user:', error);
    }
});

async function editUser(userId) {
    try {
        const response = await fetch(`${API_URL}/${userId}`);
        if (!response.ok) throw new Error('Failed to load user');
        const user = await response.json();

        const today = new Date().toISOString().split('T')[0];
        document.getElementById('editAge').setAttribute('max', today);

        document.getElementById('editUserId').value = user._id;
        document.getElementById('editFirstName').value = user.firstName;
        document.getElementById('editLastName').value = user.lastName;
        document.getElementById('editAge').value = formatDateForInput(user.age);
        document.getElementById('editEmail').value = user.email;
        document.getElementById('editGender').value = user.gender;
        document.getElementById('editMobileNo').value = user.mobileNo;
        document.getElementById('editHomeAddress').value = user.homeAddress;
        document.getElementById('editPassword').value = '';

        clearFieldError('editFirstName', 'editFirstNameError');
        clearFieldError('editLastName', 'editLastNameError');
        clearFieldError('editAge', 'editAgeError');

        editModal.classList.remove('hidden');
    } catch (error) {
        showNotification('Failed to load user details', true);
        console.error('Error loading user:', error);
    }
}

editForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearFieldError('editFirstName', 'editFirstNameError');
    clearFieldError('editLastName', 'editLastNameError');
    clearFieldError('editAge', 'editAgeError');

    const userId = document.getElementById('editUserId').value;
    const formData = new FormData(editForm);
    const firstName = formData.get('firstName').trim();
    const lastName = formData.get('lastName').trim();
    const age = formData.get('age');

    const firstNameValidation = validateName(firstName, 'First Name');
    if (!firstNameValidation.valid) {
        showFieldError('editFirstName', 'editFirstNameError', firstNameValidation.message);
        return;
    }
    const lastNameValidation = validateName(lastName, 'Last Name');
    if (!lastNameValidation.valid) {
        showFieldError('editLastName', 'editLastNameError', lastNameValidation.message);
        return;
    }
    const dateValidation = validateDate(age, 'Date of Birth');
    if (!dateValidation.valid) {
        showFieldError('editAge', 'editAgeError', dateValidation.message);
        return;
    }

    const email = formData.get('email').trim().toLowerCase();
    const userData = {
        firstName,
        lastName,
        age,
        email,
        gender: formData.get('gender'),
        mobileNo: formData.get('mobileNo'),
        homeAddress: formData.get('homeAddress'),
        password: formData.get('password')
    };

    try {
        const response = await fetch(`${API_URL}/${userId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
        });
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Failed to update user');
        }
        showNotification('User updated successfully!');
        editModal.classList.add('hidden');
        editForm.reset();
        loadUsers();
    } catch (error) {
        showNotification(error.message, true);
        console.error('Error updating user:', error);
    }
});

async function deleteUser(userId) {
    if (!confirm('Are you sure you want to delete this user?')) {
        return;
    }
    try {
        const response = await fetch(`${API_URL}/${userId}`, { method: 'DELETE' });
        if (!response.ok) throw new Error('Failed to delete user');
        showNotification('User deleted successfully!');
        loadUsers();
    } catch (error) {
        showNotification('Failed to delete user', true);
        console.error('Error deleting user:', error);
    }
}

closeModal.addEventListener('click', () => {
    editModal.classList.add('hidden');
    editForm.reset();
});
cancelEdit.addEventListener('click', () => {
    editModal.classList.add('hidden');
    editForm.reset();
});
editModal.addEventListener('click', (e) => {
    if (e.target === editModal) {
        editModal.classList.add('hidden');
        editForm.reset();
    }
});
refreshBtn.addEventListener('click', () => loadUsers());

document.addEventListener('DOMContentLoaded', () => {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('age').setAttribute('max', today);
    document.getElementById('editAge').setAttribute('max', today);

    ['firstName', 'lastName'].forEach((name, i) => {
        const field = name === 'firstName' ? 'First' : 'Last';
        document.getElementById(name).addEventListener('input', (e) => {
            const val = e.target.value.trim();
            if (val) {
                const v = validateName(val, `${field} Name`);
                if (!v.valid) showFieldError(name, `${name}Error`, v.message);
                else clearFieldError(name, `${name}Error`);
            } else clearFieldError(name, `${name}Error`);
        });
    });
    document.getElementById('age').addEventListener('change', (e) => {
        const val = e.target.value;
        if (val) {
            const v = validateDate(val, 'Date of Birth');
            if (!v.valid) showFieldError('age', 'ageError', v.message);
            else clearFieldError('age', 'ageError');
        } else clearFieldError('age', 'ageError');
    });
    ['editFirstName', 'editLastName'].forEach((id) => {
        const field = id.includes('First') ? 'First' : 'Last';
        document.getElementById(id).addEventListener('input', (e) => {
            const val = e.target.value.trim();
            if (val) {
                const v = validateName(val, `${field} Name`);
                if (!v.valid) showFieldError(id, `${id}Error`, v.message);
                else clearFieldError(id, `${id}Error`);
            } else clearFieldError(id, `${id}Error`);
        });
    });
    document.getElementById('editAge').addEventListener('change', (e) => {
        const val = e.target.value;
        if (val) {
            const v = validateDate(val, 'Date of Birth');
            if (!v.valid) showFieldError('editAge', 'editAgeError', v.message);
            else clearFieldError('editAge', 'editAgeError');
        } else clearFieldError('editAge', 'editAgeError');
    });
});

loadUsers();
