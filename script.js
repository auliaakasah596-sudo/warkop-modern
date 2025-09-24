function pesan(menu) {
    const nomor = "6283170218093"; // Ganti dengan nomor WhatsApp kamu (format internasional)
    const pesan = `Halo, saya mau pesan ${menu} 1 porsi.`;
    const url = `https://wa.me/${nomor}?text=${encodeURIComponent(pesan)}`;
    window.open(url, "_blank");
}