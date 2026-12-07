/* Reusable Components */
const projectRoot = new URL('../', document.currentScript.src);

async function mountComponent(id) {
    const target = document.getElementById(id);
    if (!target) return;

    try {
        const response = await fetch(new URL(`components/${id}.html`, projectRoot));
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const template = document.createElement('template');
        template.innerHTML = await response.text();
        template.content.querySelectorAll('[src], [href], [data-active-src]').forEach(node => {
            for (const attr of ['src', 'href', 'data-active-src']) {
                const value = node.getAttribute(attr);
                if (value) node.setAttribute(attr, new URL(value, projectRoot).href);
            }
        });
        target.replaceChildren(template.content);
        target.querySelectorAll('nav a').forEach(link => {
            const normalize = path => path.replace(/index\.html$/, '');
            if (normalize(new URL(link.href).pathname) === normalize(location.pathname)) {
                link.setAttribute('aria-current', 'page');
                const icon = link.querySelector('[data-active-src]');
                if (icon) icon.src = icon.dataset.activeSrc;
            }
        });
    } catch (error) {
        target.textContent = `Komponen ${id} gagal dimuat. Gunakan Live Server.`;
        console.error(error);
    }
}

/* Menu */
function toggleMenu(buttonId, menuId) {
    const button = document.getElementById(buttonId);
    const menu = document.getElementById(menuId);
    if (!button || !menu) return;
    button.addEventListener('click', () => {
        menu.hidden = !menu.hidden;
        button.setAttribute('aria-expanded', String(!menu.hidden));
    });
}

window.componentsReady = (async () => {
    await Promise.all(['header', 'footer', 'cta', 'admin-header'].map(mountComponent));
    toggleMenu('menu-toggle', 'navigation');
    toggleMenu('account-toggle', 'account-menu');
    setupAdminPreview();
})();

/* Menampilkan akses kembali saat website dibuka dari dashboard admin */
function setupAdminPreview() {
    const back = document.getElementById('admin-return');
    if (!back) return;

    const url = new URL(location.href);
    if (url.searchParams.get('preview') !== 'admin') return;

    // Penanda preview bukan bukti autentikasi; dashboard tetap memakai admin guard.
    back.hidden = false;
    document.querySelectorAll('a[href]').forEach(link => {
        const destination = new URL(link.href, location.href);
        if (destination.origin !== projectRoot.origin ||
            !destination.pathname.startsWith(projectRoot.pathname) ||
            destination.pathname.startsWith(new URL('admin/', projectRoot).pathname)) return;
        if (!destination.pathname.endsWith('.html') && !destination.pathname.endsWith('/')) return;
        destination.searchParams.set('preview', 'admin');
        link.href = destination.href;
    });
}
