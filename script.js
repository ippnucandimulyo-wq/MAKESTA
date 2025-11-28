function scrollToForm() {
    const targetElement = document.getElementById('form-pendaftaran');
    
    if (targetElement) {
        // Metode modern untuk smooth scrolling
        targetElement.scrollIntoView({
            behavior: 'smooth', 
            block: 'start'
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    
    // ⚠️ LANGKAH 1: GANTI URL DI BAWAH DENGAN ALAMAT GOOGLE FORMS BARU ANDA
    // Format harus: https://docs.google.com/forms/d/e/[ID UNIK GOOGLE FORMS BARU ANDA]/formResponse
    const googleFormURL = "https://docs.google.com/forms/d/e/1FAIpQLSe6e4zvR8MlIlT0D2ayjzmKzLnaUUxjrZECYtrZ8RYRzQP6EA/viewform?usp=header"; 

    const form = document.getElementById('pendaftaranForm');
    
    // Pastikan elemen formulir ditemukan
    if (!form) return; 

    form.addEventListener('submit', async (e) => {
        e.preventDefault(); // Mencegah refresh halaman
        
        const submitButton = form.querySelector('.btn-submit');
        submitButton.disabled = true;
        submitButton.textContent = 'Mengirim...';

        const formData = new FormData(form);
        
        try {
            // Mengirim data ke Google Forms
            const response = await fetch(googleFormURL, {
                method: 'POST',
                mode: 'no-cors', // Penting untuk Google Forms (agar CORS tidak memblokir)
                body: formData
            });

            // Penanganan Sukses: data berhasil dikirim ke Google Sheets
            
            // Hapus formulir
            form.innerHTML = ''; 
            
            // Buat dan tampilkan pesan sukses
            const successMessage = document.createElement('h3');
            successMessage.textContent = '🎉 Pendaftaran Berhasil! Data Anda sudah kami terima.';
            successMessage.style.color = 'var(--color-secondary)'; 
            successMessage.style.textAlign = 'center';
            successMessage.style.padding = '50px';
            successMessage.style.fontSize = '1.5em';
            
            form.appendChild(successMessage);
            alert('Pendaftaran Berhasil!'); // Notifikasi tambahan

        } catch (error) {
            // Penanganan Gagal (error koneksi, dll.)
            console.error('Terjadi kesalahan saat mengirim formulir:', error);
            alert('❌ Gagal mendaftar. Silakan cek koneksi Anda atau coba lagi.');
            
            // Aktifkan kembali tombol
            submitButton.disabled = false;
            submitButton.textContent = 'SUBMIT PENDAFTARAN';
        }
    });
});
