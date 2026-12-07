import { getServiceIcon } from './service-icons.js';
import { watchServices, addService, updateService, deleteService, seedServices } from '../firebase/firestore.js';

const initialServices = [
    {
        "name": "Luka Gangren",
        "description": "Perawatan khusus untuk luka akibat diabetes, termasuk ulkus kaki diabetik.",
        "order": 1,
        "isActive": true
    },
    {
        "name": "Luka Dicubitus",
        "description": "Perawatan luka kulit dan akibat tekanan berkepanjangan yang menghambat aliran darah.",
        "order": 2,
        "isActive": true
    },
    {
        "name": "Luka Pasca Operasi",
        "description": "Perawatan luka setelah tindakan operasi untuk membantu proses penyembuhan, mencegah infeksi, dan menjaga kondisi luka tetap optimal.",
        "order": 3,
        "isActive": true
    },
    {
        "name": "Luka Kanker",
        "description": "Perawatan luka akibat kanker yang berfokus pada menjaga kebersihan luka, mengurangi keluhan, serta meningkatkan kenyamanan dan kualitas hidup pasien.",
        "order": 4,
        "isActive": true
    },
    {
        "name": "Luka Bakar",
        "description": "Perawatan luka bakar sesuai kondisi dan tingkat keparahan luka untuk membantu proses penyembuhan serta meminimalkan risiko komplikasi.",
        "order": 5,
        "isActive": true
    },
    {
        "name": "Luka Pasca Amputasi",
        "description": "Perawatan luka setelah amputasi untuk membantu proses penyembuhan, mencegah komplikasi, dan mendukung pemulihan pasien.",
        "order": 6,
        "isActive": true
    },
    {
        "name": "Luka Kecelakaan",
        "description": "Perawatan luka akibat kecelakaan atau trauma untuk membersihkan luka, mencegah infeksi, dan mendukung pemulihan jaringan.",
        "order": 7,
        "isActive": true
    }
];

/* Kelola Layanan */
export function initServices() {
    const byId = id => document.getElementById(id);
    const list = byId('service-list');
    const status = byId('service-status');
    const dialog = byId('service-dialog');
    const form = byId('service-form');
    const seed = byId('seed-services');
    const add = byId('add-service');
    let data = [];
    let editing = null;
    let saving = false;
    add.disabled = true;
    status.textContent = 'Memuat layanan...';

    function openForm(item) {
        if (saving) return;
        editing = item?.id ?? null;
        form.reset();
        byId('dialog-title').textContent = editing ? 'Edit Layanan' : 'Tambah Layanan';
        byId('service-name').value = item?.name ?? '';
        byId('service-description').value = item?.description ?? '';
        byId('service-order').value = item?.order ?? Math.max(0, ...data.map(x => Number(x.order) || 0)) + 1;
        byId('service-active').checked = item ? item.isActive === true : true;
        byId('form-status').textContent = '';
        dialog.showModal();
    }

    function card(item) {
        const article = document.createElement('article');
        article.className = 'admin-card service-card';
        article.innerHTML = `<div class="service-content">
            <img class="service-icon" src="../assets/icons/layanan-icon.png" alt="">
            <div><h3></h3><p></p><small></small></div>
        </div><div class="card-actions">
            <button class="outline" type="button"><img src="../assets/icons/admin-edit.png" alt="">Edit</button>
            <button class="danger" type="button"><img src="../assets/icons/admin-hapus.png" alt="">Hapus</button>
        </div>`;
        article.querySelector('.service-icon').src = getServiceIcon(item.name);
        article.querySelector('h3').textContent = item.name;
        article.querySelector('p').textContent = item.description;
        article.querySelector('small').textContent = `Urutan ${item.order ?? '-'} · ${item.isActive === true ? 'Aktif' : 'Nonaktif'}`;
        article.querySelector('.outline').onclick = () => openForm(item);
        article.querySelector('.danger').onclick = async event => {
            if (!confirm(`Hapus layanan ${item.name}?`)) return;
            event.currentTarget.disabled = true;
            try { await deleteService(item.id); }
            catch (error) { status.textContent = error.code || error.message; event.target.closest('button').disabled = false; }
        };
        return article;
    }

    add.onclick = () => openForm();
    byId('cancel-service').onclick = () => {
        if (!saving) dialog.close();
    };
    dialog.oncancel = event => {
        if (saving) event.preventDefault();
    };
    form.onsubmit = async event => {
        event.preventDefault();
        if (saving) return;
        const value = {
            name: byId('service-name').value.trim(),
            description: byId('service-description').value.trim(),
            order: Number(byId('service-order').value),
            isActive: byId('service-active').checked
        };
        if (!value.name || !value.description || !Number.isInteger(value.order) || value.order < 1) return;
        const button = form.querySelector('[type="submit"]');
        saving = true;
        button.disabled = true;
        byId('form-status').textContent = 'Menyimpan...';
        try {
            if (editing) await updateService(editing, value);
            else await addService(value);
            dialog.close();
        } catch (error) { byId('form-status').textContent = error.code || error.message; }
        finally {
            saving = false;
            button.disabled = false;
        }
    };
    seed.onclick = async () => {
        if (!confirm('Isi database kosong dengan tujuh layanan awal?')) return;
        seed.disabled = true;
        try { await seedServices(initialServices); }
        catch (error) { status.textContent = error.message; }
        finally { seed.disabled = false; }
    };
    return watchServices((items, metadata) => {
        data = items;
        list.replaceChildren(...items.map(card));
        add.disabled = false;
        seed.hidden = items.length !== 0 || metadata.fromCache || metadata.hasPendingWrites;
        status.textContent = items.length ? `${items.length} layanan${metadata.fromCache ? ' (cache)' : ''}` : 'Belum ada layanan.';
    }, error => {
        status.textContent = `Gagal membaca layanan: ${error.code || error.message}`;
        add.disabled = true;
        seed.hidden = true;
    });
}