// Fungsi untuk menampilkan modal dengan detail kegiatan
function showModal(title, description, tips, link) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-description').textContent = description;
    
    // Tampilkan tips jika ada
    if (tips) {
        document.getElementById('modal-tips-text').textContent = tips;
        document.getElementById('modal-tips').style.display = 'block';
    } else {
        document.getElementById('modal-tips').style.display = 'none';
    }
    
    // Tampilkan location jika ada link
    if (link && link !== '#') {
        document.getElementById('modal-link').href = link;
        
        // Tentukan teks berdasarkan URL
        let linkText = 'View Link';
        if (link.includes('maps')) {
            linkText = 'View on Google Maps';
        } else if (link.includes('tiktok')) {
            linkText = 'Watch Video on TikTok';
        } else if (link.includes('instagram')) {
            linkText = 'View on Instagram';
        } else if (link.includes('youtube')) {
            linkText = 'Watch on YouTube';
        } else if (link === 'https://example.com') {
            // Special "mystery" link: display as ???? but still opens the URL
            linkText = '?????';
        }
        
        document.getElementById('modal-link').textContent = linkText;
        document.getElementById('modal-location').style.display = 'block';
    } else {
        document.getElementById('modal-location').style.display = 'none';
    }
    
    document.getElementById('modal').classList.remove('hidden');
}

// Fungsi untuk menutup modal
function closeModal() {
    document.getElementById('modal').classList.add('hidden');
}

// Event listeners untuk tombol Yes/No
document.getElementById('yesBtn').addEventListener('click', function() {
    document.getElementById('confirmation').classList.add('hidden');
    document.getElementById('welcome').classList.remove('hidden');
    document.getElementById('photoGallery').classList.remove('hidden');
    document.getElementById('rundown').classList.remove('hidden');
    document.getElementById('welcome').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('noBtn').addEventListener('click', function() {
    alert("That's okay! Maybe next time? 😊");
});

// Event listeners untuk setiap item rundown
document.getElementById('activity1').addEventListener('click', function() {
    showModal(
        'Meet at Curry\'s House',
        'We can just chill together while waiting for jumuah prayer time.',
        '#',
        '#' // Tidak ada Maps, jadi disembunyikan
    );
});

document.getElementById('activity2').addEventListener('click', function() {
    showModal(
        'Jumuah Prayer at the Mosque',
        'Jangan lupa sholat.',
        '#',
        'https://maps.app.goo.gl/KiKqk6Na8WBdymTTA' // Placeholder, ganti dengan park asli
    );
});

document.getElementById('activity3').addEventListener('click', function() {
    showModal(
        'Lunch Timeeeeee!',
        'u want it, u got it! we will go to Obihiro Nikudon!',
        'Dont eat too much ya, takut ngantuk abis makan.',
        'https://maps.app.goo.gl/KiKqk6Na8WBdymTTA' // Tidak ada Maps
    );
});

document.getElementById('activity4').addEventListener('click', function() {
    showModal(
        'Geser dikit kak',
        'Biar gak kelamaan di Obihiro, kita pindah ke SMS dulu yaa',
        '#',
        'https://maps.app.goo.gl/RF9aKz4kuYyFDGjy5' // Placeholder, ganti dengan restaurant asli
    );
});

document.getElementById('activity5').addEventListener('click', function() {
    showModal(
        'Photobooothh!!',
        'Sayang banget gaksih kalo kita gak photobooth, kamu pasti cantik bangeetttt nantii',
        '#',
        'https://vt.tiktok.com/ZSa7P2K8j/' // Placeholder, ganti dengan lokasi asli
    );
});
document.getElementById('activity6').addEventListener('click', function() {
    showModal(
        'Cafe timee!',
        'sudah saatnya, signature moves kita... cafee! tapi.. cafe mana yaa kira kira??',
        '#',
        'https://example.com' // Mystery link: display as '?????' but opens this URL
    );
});
document.getElementById('activity7').addEventListener('click', function() {
    showModal(
        'Time to say goodbye :(',
        'aku bakal sedih banget sih pas pulaang :( tapi aku seneng banget bisa quality time sama kamu hari itu.',
        'Istirahat yang cukup yaa sayang!!',
        '#'
    );
});


// Event listener untuk download rundown
document.getElementById('downloadBtn').addEventListener('click', function() {
    const link = document.createElement('a');
    link.href = 'rundown.docx';
    link.download = 'rundown.docx';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
});

// Event listener untuk close modal
document.querySelector('.close').addEventListener('click', closeModal);
document.getElementById('modal').addEventListener('click', function(event) {
    if (event.target === this) {
        closeModal();
    }
});