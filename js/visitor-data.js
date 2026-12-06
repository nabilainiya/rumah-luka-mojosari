/* Sinkronisasi Layanan */
const list = document.getElementById('public-services');
const select = document.getElementById('service');

function serviceCard(item) {
    const card = document.createElement('article');
    card.className = 'service-card';
    card.innerHTML = `
        <img class="visual" src="../assets/images/service-placeholder.png" alt="">
        <div>
            <img class="feature-icon" src="../assets/icons/layanan-icon.png" alt="">
            <h2></h2>
            <p></p>
        </div>
    `;
    card.querySelector('h2').textContent = item.name;
    card.querySelector('p').textContent = item.description;
    return card;
}

function renderServices(items) {
    const active = items.filter(item => item.isActive !== false);
    if (list) {
        list.replaceChildren(...active.map(serviceCard));
        if (!active.length) list.textContent = 'Belum ada layanan yang tersedia.';
    }
    if (select) {
        const previous = select.value;
        select.replaceChildren(
            new Option('Pilih layanan', ''),
            ...active.map(item => new Option(item.name, item.id))
        );
        if (active.some(item => item.id === previous)) select.value = previous;
        select.disabled = !active.length;
    }
}

function showError(error) {
    console.error(error);
    if (list) list.textContent = 'Layanan gagal dimuat. Periksa koneksi dan muat ulang.';
    if (select) {
        select.replaceChildren(new Option('Layanan gagal dimuat', ''));
        select.disabled = true;
    }
}

async function initializeServices() {
    try {
        const { watchServices } = await import('../firebase/firestore.js');
        let unsubscribe;
        const subscribe = () => {
            unsubscribe?.();
            unsubscribe = watchServices(renderServices, showError);
        };
        subscribe();
        window.addEventListener('pagehide', () => unsubscribe?.());
        window.addEventListener('pageshow', event => {
            if (event.persisted) subscribe();
        });
    } catch (error) {
        showError(error);
    }
}

initializeServices();
