// Shared components: works without fetch(), including file://.
const projectRoot = new URL('../', document.currentScript.src);
const components = {
    "header": "<header class=\"header\">\n   <div class=\"nav-wrap\">\n        <a href=\"index.html\"><img class=\"logo\" src=\"assets/images/navbar-logo.png\" alt=\"Rumah Luka Mojosari\"></a>\n        <div class=\"actions\">\n            <a href=\"https://wa.me/6281330694146\"><img class=\"icon\" src=\"assets/images/navbar-whatsapp.png\" alt=\"WhatsApp\"></a>\n            <button id=\"menu-toggle\" aria-label=\"Menu\" aria-expanded=\"false\"><img class=\"icon\" src=\"assets/images/navbar-menu.png\" alt=\"\"></button>\n        </div>\n        <nav id=\"navigation\" hidden>\n            <a href=\"index.html\">Beranda</a>\n            <a href=\"pages/profil.html\">Profil</a>\n        </nav>\n    </div>\n</header>",
    "cta": "<section class=\"cta\">\n    <h2>Butuh penanganan<br> luka segera?</h2>\n    <p>Konsultasikan kondisi luka Anda.<br>Kami siap membantu</p>\n    <a class=\"button white\" href=\"reservasi.html\">\n        <img class=\"icon\" src=\"assets/icons/cta-reservation.png\" alt=\"\"> Reservasi Sekarang\n    </a>\n</section>",
    "footer": "<footer>\n    <div class=\"footer-inner\">\n        <div class=\"brand\"><img src=\"assets/images/logo-putih.png\" alt=\"Rumah Luka Mojosari\"><strong>Klinik perawatan luka<br>di Mojosari</strong></div>\n        <h3>Kontak</h3>\n        <address>\n            <p><img class=\"icon\" src=\"assets/icons/footer-map.png\" alt=\"\"><span>Perum Griya Pekukuhan Asri Blok K No.13, Pekukuhan, Mojosari, Mojokerto</span></p>\n            <p><img class=\"icon\" src=\"assets/icons/footer-phone.png\" alt=\"\"><a href=\"tel:+6281330694146\">0813 3069 4146</a></p>\n            <p><img class=\"icon\" src=\"assets/icons/footer-clock.png\" alt=\"\"><span>Setiap hari, 16.00–21.00 WIB</span></p>\n        </address>\n        <hr>\n        <p class=\"copyright\">© 2026 Rumah Luka Mojosari</p>\n    </div>\n</footer>"
};

function mountComponent(id) {
    const target = document.getElementById(id);
    if (!target) return;
    target.innerHTML = components[id];
    target.querySelectorAll('[src], [href]').forEach(node => {
        for (const attr of ['src', 'href']) {
            const value = node.getAttribute(attr);
            if (value && !/^(?:[a-z][a-z0-9+.-]*:|#|\/)/i.test(value)) {
                node.setAttribute(attr, new URL(value, projectRoot).href);
            }
        }
    });
}

function initComponents() {
    ['header', 'cta', 'footer'].forEach(mountComponent);
    const menu = document.getElementById('menu-toggle');
    const nav = document.getElementById('navigation');
    if (menu && nav) {
        menu.addEventListener('click', () => {
            nav.hidden = !nav.hidden;
            menu.setAttribute('aria-expanded', String(!nav.hidden));
        });
        nav.querySelectorAll('a').forEach(link => {
            if (new URL(link.href).pathname === location.pathname) {
                link.setAttribute('aria-current', 'page');
            }
        });
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initComponents);
} else {
    initComponents();
}
