/* Reservasi WhatsApp */
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('reservation-form');
    if (!form) return;

    const date = document.getElementById('date');
    const today = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Jakarta', year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(new Date());
    const part = type => today.find(item => item.type === type).value;
    date.min = `${part('year')}-${part('month')}-${part('day')}`;

    form.addEventListener('submit', event => {
        event.preventDefault();
        const value = id => document.getElementById(id).value.trim();
        const name = value('name');
        const phone = value('phone');
        const selectedDate = value('date');
        const time = value('time');
        const serviceSelect = document.getElementById('service');

        const service = serviceSelect.value
            ? serviceSelect.selectedOptions[0].textContent.trim()
            : '';

        if (!name || !phone || !selectedDate || !time || !service) {
            alert('Mohon lengkapi seluruh formulir reservasi.');
            return;
        }
        if (!/^\+?\d{10,15}$/.test(phone.replace(/[\s()-]/g, ''))) {
            alert('Masukkan nomor WhatsApp yang valid.');
            document.getElementById('phone').focus();
            return;
        }
        if (selectedDate < date.min) {
            alert('Tanggal perawatan tidak boleh sebelum hari ini.');
            return;
        }
        const formattedDate = new Intl.DateTimeFormat('id-ID', {
            weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
        }).format(new Date(selectedDate + 'T00:00:00Z'));

        const message = [
            'Halo Rumah Luka Mojosari,', '',
            'Saya ingin mengajukan reservasi perawatan.', '',
            '*DETAIL RESERVASI*',
            `*Nama Lengkap:* ${name}`,
            `*Nomor WhatsApp:* ${phone}`,
            `*Tanggal Perawatan:* ${formattedDate}`,
            `*Waktu Perawatan:* ${time}`,
            `*Layanan Perawatan:* ${service}`, '',
            'Mohon konfirmasi ketersediaan jadwal perawatan. Terima kasih.'
        ].join('\n');

        const clinicNumber = window.clinicNumber || '6281330694146';
        window.location.href = `https://wa.me/${clinicNumber}?text=${encodeURIComponent(message)}`;
    });
});