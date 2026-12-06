const searchInput = document.getElementById('searchInput');
const bookItems = document.querySelectorAll('.book-item');

searchInput.addEventListener('input', function () {
  const query = searchInput.value.toLowerCase().trim();

  bookItems.forEach(function (item) {
    const text = item.textContent.toLowerCase();

    if (text.includes(query)) {
      item.classList.remove('hidden');
    } else {
      item.classList.add('hidden');
    }
  });
});