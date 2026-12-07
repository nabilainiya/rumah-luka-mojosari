/* Ilustrasi layanan berdasarkan nama, dengan ikon cadangan */
const serviceIcons = {
    'luka gangren': 'luka-gangren.png',
    'luka dicubitus': 'luka-dicubitus.png',
    'luka pasca operasi': 'luka-pasca-operasi.png',
    'luka kanker': 'luka-kanker.png',
    'luka bakar': 'luka-bakar.png',
    'luka pasca amputasi': 'luka-pasca-amputasi.png',
    'luka kecelakaan': 'luka-kecelakaan.png',
    'luka dekubitus': 'luka-dicubitus.png',
    'luka decubitus': 'luka-dicubitus.png'
};

/* Memilih aset lokal berdasarkan nama layanan dari Firestore */
export function getServiceIcon(name) {
    const key = String(name ?? '').trim().toLowerCase().replace(/[-\s]+/g, ' ');
    const filename = Object.hasOwn(serviceIcons, key)
        ? serviceIcons[key]
        : 'layanan-icon.png';

    return new URL(`../assets/icons/${filename}`, import.meta.url).href;
}
