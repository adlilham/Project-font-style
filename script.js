// Mengambil elemen-elemen penting dari HTML
const displayText = document.getElementById('displayText');
const exitButton = document.getElementById('exitButton');

// Mengambil semua pilihan warna dan gaya
const colorRadios = document.getElementsByName('fontColor');
const checkBold = document.getElementById('checkBold');
const checkItalic = document.getElementById('checkItalic');
const checkUnderline = document.getElementById('checkUnderline');
const checkStrikeout = document.getElementById('checkStrikeout');

/**
 * Fungsi ini dipanggil setiap kali ada perubahan pada pilihan
 * untuk menerapkan semua gaya yang dipilih ke teks.
 */
function applyStyles() {
    // 1. Logika untuk Warna (Font Color)
    let selectedColor = 'black'; // Warna default
    for (const radio of colorRadios) {
        if (radio.checked) {
            selectedColor = radio.value;
            break;
        }
    }
    displayText.style.color = selectedColor;

    // 2. Logika untuk Gaya (Font Style)
    // Atur Bold
    displayText.style.fontWeight = checkBold.checked ? 'bold' : 'normal';

    // Atur Italic
    displayText.style.fontStyle = checkItalic.checked ? 'italic' : 'normal';

    // Atur Underline dan Strikeout (keduanya menggunakan properti text-decoration)
    let textDecorations = [];
    if (checkUnderline.checked) {
        textDecorations.push('underline');
    }
    if (checkStrikeout.checked) {
        textDecorations.push('line-through');
    }
    
    displayText.style.textDecoration = textDecorations.length > 0 ? textDecorations.join(' ') : 'none';
}

// Menambahkan event listener untuk tombol Exit
exitButton.addEventListener('click', () => {
    // Menampilkan pesan sebelum mencoba menutup tab
    alert("Tombol 'Exit' akan mencoba menutup tab ini.");
    // Catatan: Perilaku window.close() dibatasi oleh browser modern
    // dan mungkin hanya berfungsi jika tab dibuka oleh skrip itu sendiri.
    window.close();
});

// Panggil fungsi sekali di awal untuk memastikan gaya default diterapkan
applyStyles();