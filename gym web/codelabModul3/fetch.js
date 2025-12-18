async function ambilBuku() {
  try {
    // URL API
    const url = 'https://www.googleapis.com/books/v1/volumes?q=javascript&maxResults=40';
    const respons = await fetch(url);

    if (!respons.ok) {
      throw new Error(`HTTP error! Status: ${respons.status}`);
    }

    const data = await respons.json();

    // Bersihkan isi kontainer
    $('#buku-container').empty();

    // Cek jika tidak ada data
    if (!data.items || data.items.length === 0) {
      $('#buku-container').html('<p class="text-red-600 font-semibold">Tidak ada hasil ditemukan.</p>');
      return;
    }

    const $grid = $('<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"></div>');

    // Loop semua hasil
    $.each(data.items, function (_, buku) {
      const info = buku.volumeInfo;
      const judul = info.title || 'Tanpa Judul';
      const penulis = info.authors ? info.authors.join(', ') : 'Tidak diketahui';
      const gambar = info.imageLinks && info.imageLinks.thumbnail
        ? info.imageLinks.thumbnail
        : 'https://via.placeholder.com/128x180?text=No+Cover';

      const $card = $(`
        <div class="w-full rounded-xl shadow-md hover:shadow-2xl transition-all transform hover:-translate-y-1 bg-white">
          <img src="${gambar}" alt="${judul}" class="w-full h-60 object-cover rounded-t-xl border border-gray-200">
          <div class="p-4 text-center">
            <h3 class="text-lg font-semibold text-gray-800 mb-1">${judul}</h3>
            <p class="text-sm text-gray-500 mb-3">${penulis}</p>
            <a href="${info.previewLink}" target="_blank"
              class="inline-block bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition">
              Lihat Buku
            </a>
          </div>
        </div>
      `);

      $grid.append($card);
    });

    // Tambahkan ke container
    $('#buku-container').append($grid);

  } catch (error) {
    console.error('Gagal fetch data:', error);
    $('#buku-container').html('<p class="text-red-600 font-semibold">❌ Gagal memuat data buku.</p>');
  }
}

// Jalankan saat halaman dimuat
$(document).ready(() => {
  ambilBuku();
});
