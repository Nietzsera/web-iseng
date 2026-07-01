// MASUKKAN URL WEB APP BARU YANG KAMU SALIN DARI LANGKAH 2 DI SINI!
        const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzgdGsmvCnnt-mts65ZgV0S91Fs39X_5meYe3cKLpWM2JRTF-hW09ClArsSkKacWTxz/exec"; 

        const noteForm = document.getElementById('noteForm');
        const notesWall = document.getElementById('notesWall');

        window.addEventListener('DOMContentLoaded', loadNotesFromSheets);

        function loadNotesFromSheets() {
            notesWall.innerHTML = "<p style='text-align:center; color:var(--teal);'>Memuat memo dari dinding...</p>";
            
            fetch(SCRIPT_URL)
                .then(response => response.json())
                .then(data => {
                    // A. Tampilkan Dinding Pesan (Notes)
                    notesWall.innerHTML = ""; 
                    const notesData = data.notes;
                    notesData.reverse().forEach(note => {
                        const noteElement = document.createElement('div');
                        noteElement.classList.add('sticky-note');
                        noteElement.innerHTML = `<p>"${note.content}"</p><div class="author">— ${note.author}</div>`;
                        notesWall.appendChild(noteElement);
                    });
                    
                    if(notesData.length === 0) {
                        notesWall.innerHTML = "<div class='sticky-note'><p>Dinding masih kosong. Jadilah yang pertama mengisi!</p><div class='author'>— System</div></div>";
                    }

                    // B. Tampilkan Total Visitor yang Valid dari Google Sheets ke Semua Orang
                    const totalVisitor = data.visitor_count;
                    document.getElementById('count').innerText = totalVisitor.toLocaleString('id-ID');
                })
                .catch(error => {
                    console.error('Error:', error);
                    notesWall.innerHTML = "<p style='color:red;'>Gagal memuat data halaman.</p>";
                });
        }

        function triggerEasterEgg() {
    // 1. Memasang style animasi kustom ke dalam website secara instan
    const style = document.createElement('style');
    style.id = 'glitch-style';
    style.innerHTML = `
        @keyframes screenGlitch {
            0% { transform: translate(0) skew(0deg); filter: hue-rotate(0deg); }
            10% { transform: translate(-3px, 2px) skew(-5deg); filter: hue-rotate(90deg); }
            20% { transform: translate(3px, -2px) skew(5deg); }
            30% { transform: translate(0) skew(0deg); }
            100% { transform: translate(0) skew(0deg); }
        }
        .glitch-active {
            animation: screenGlitch 0.2s infinite;
            background-color: #1E293B !important; /* Ubah latar jadi gelap konstan saat glitch */
        }
    `;
    document.head.appendChild(style);

    // 2. Mengaktifkan efek glitch pada seluruh elemen body
    document.body.classList.add('glitch-active');

    // 3. Menghentikan glitch setelah 2 detik, lalu munculkan pesan rahasia
    setTimeout(() => {
        document.body.classList.remove('glitch-active');
        document.getElementById('glitch-style').remove(); // Hapus style dekorasi kustom

        // Membuat kotak pesan pop-up estetik buatan sendiri (bukan alert bawaan browser)
        const modal = document.createElement('div');
        modal.style.position = 'fixed';
        modal.style.top = '50%';
        modal.style.left = '50%';
        modal.style.transform = 'translate(-50%, -50%)';
        modal.style.backgroundColor = '#2F4156'; // Navy
        modal.style.color = '#F5EFEB'; // Beige
        modal.style.padding = '30px';
        modal.style.borderRadius = '16px';
        modal.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
        modal.style.textAlign = 'center';
        modal.style.zindex = '100000';
        modal.style.fontFamily = "'Quicksand', sans-serif";
        modal.style.maxWidth = '90%';
        modal.style.width = '400px';

        modal.innerHTML = `
            <h3 style="margin-bottom: 15px; color: #C8D9E6;">Boo! 👻</h3>
            <p style="font-size: 0.95rem; margin-bottom: 20px; line-height: 1.5;">
                "Do I scare you? Heheh, just kidding! You've found a little secret in my world. Keep exploring, and who knows what other surprises await you!"
            </p>
            <button id="closeModalBtn" style="background-color: #567C8D; color: white; border: none; padding: 8px 20px; border-radius: 8px; cursor: pointer; font-weight: 600;">
                Kembali
            </button>
        `;
        document.body.appendChild(modal);

        // Fungsi tombol tutup modal
        document.getElementById('closeModalBtn').onclick = function() {
            modal.remove();
        };

    }, 2000);
}