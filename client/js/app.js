document.addEventListener('DOMContentLoaded', () => {
    
    const showError = (msg) => {
        const errorEl = document.getElementById('error-msg');
        if (errorEl) {
            errorEl.textContent = msg;
            errorEl.style.display = 'block';
        }
    };

    // --- Login Logic ---
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = document.getElementById('submit-btn');
            btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Signing in...';
            btn.disabled = true;

            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            try {
                const response = await api.auth.login({ email, password });
                // API returns { user, token } based on the backend structure
                let user, token;
                
                // Handle different response structures gracefully
                if (response.user && response.token) {
                    user = response.user;
                    token = response.token;
                } else if (response.data && response.data.user) {
                    user = response.data.user;
                    token = response.data.token || response.token;
                }

                if (!token || !user) throw new Error("Invalid response from server");

                localStorage.setItem('token', token);
                localStorage.setItem('user', JSON.stringify(user));
                
                window.location.href = 'dashboard.html';
            } catch (err) {
                showError(err.message || 'Login failed. Please check your credentials.');
                btn.innerHTML = 'Sign In';
                btn.disabled = false;
            }
        });

        // Toggle password visibility
        const toggleBtn = document.getElementById('toggle-password');
        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => {
                const passInput = document.getElementById('password');
                const icon = toggleBtn.querySelector('i');
                if (passInput.type === 'password') {
                    passInput.type = 'text';
                    icon.setAttribute('data-feather', 'eye-off');
                } else {
                    passInput.type = 'password';
                    icon.setAttribute('data-feather', 'eye');
                }
                feather.replace();
            });
        }
    }

    // --- Register Logic ---
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = document.getElementById('submit-btn');
            btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Creating Account...';
            btn.disabled = true;

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const role = document.getElementById('role').value;

            try {
                const response = await api.auth.register({ name, email, password, role });
                
                let user, token;
                if (response.user && response.token) {
                    user = response.user;
                    token = response.token;
                } else if (response.data && response.data.user) {
                    user = response.data.user;
                    token = response.data.token || response.token;
                }

                if (!token || !user) throw new Error("Registration succeeded but failed to log in automatically.");

                localStorage.setItem('token', token);
                localStorage.setItem('user', JSON.stringify(user));
                
                window.location.href = 'dashboard.html';
            } catch (err) {
                showError(err.message || 'Registration failed.');
                btn.innerHTML = 'Create Account';
                btn.disabled = false;
            }
        });
    }

});
