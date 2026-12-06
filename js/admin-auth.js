/* Autentikasi Admin */
const status = document.querySelector('#login-status, #auth-status');
const form = document.getElementById('login-form');
const shell = document.getElementById('admin-shell');

function showError(error) {
    console.error(error);
    status.hidden = false;
    status.textContent = `Akses gagal: ${error.code || error.message}`;
}

async function initializeAdmin() {
    const timer = setTimeout(() => {
        if (!status.hidden) {
            status.textContent = 'Firebase masih memuat. Periksa koneksi internet.';
        }
    }, 12000);

    try {
        const { loginAdmin, logoutAdmin, isAdmin, watchAuth } =
            await import('../firebase/auth.js');

        /* Login Admin */
        if (form) {
            clearTimeout(timer);
            const button = form.querySelector('[type="submit"]');
            button.disabled = false;
            status.textContent = '';

            form.addEventListener('submit', async event => {
                event.preventDefault();
                button.disabled = true;
                status.textContent = 'Memeriksa akun...';

                try {
                    const email = document.getElementById('email').value.trim();
                    const password = document.getElementById('password').value;
                    const result = await loginAdmin(email, password);

                    if (!await isAdmin(result.user)) {
                        await logoutAdmin();
                        throw new Error('UID akun belum terdaftar pada collection admins.');
                    }

                    location.replace('index.html');
                } catch (error) {
                    showError(error);
                    button.disabled = false;
                }
            });
            return;
        }

        /* Hak Akses Admin */
        let stopServices;
        let generation = 0;

        watchAuth(async user => {
            const current = ++generation;
            stopServices?.();
            stopServices = undefined;
            shell.hidden = true;
            status.hidden = false;
            status.textContent = 'Memeriksa akses admin...';

            if (!user) {
                clearTimeout(timer);
                location.replace('login.html');
                return;
            }

            try {
                const allowed = await isAdmin(user);
                if (current !== generation) return;
                if (!allowed) {
                    await logoutAdmin();
                    location.replace('login.html');
                    return;
                }

                await window.componentsReady;
                if (current !== generation) return;
                const logout = document.getElementById('logout');
                if (logout) {
                    logout.onclick = async () => {
                        try {
                            await logoutAdmin();
                            location.replace('login.html');
                        } catch (error) {
                            showError(error);
                        }
                    };
                }

                if (document.getElementById('service-list')) {
                    const { initServices } = await import('./admin-layanan.js');
                    if (current !== generation) return;
                    stopServices = initServices();
                }

                shell.hidden = false;
                status.hidden = true;
            } catch (error) {
                if (current === generation) {
                    showError(error);
                    const link = document.createElement('a');
                    link.href = 'login.html';
                    link.textContent = ' Kembali ke login';
                    status.append(link);
                }
            } finally {
                clearTimeout(timer);
            }
        });
    } catch (error) {
        clearTimeout(timer);
        showError(error);
    }
}

initializeAdmin();
