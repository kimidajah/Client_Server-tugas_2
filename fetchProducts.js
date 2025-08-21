fetch('https://api.example.com/products', {
    method: 'GET'
  })
    .then(response => response.json())
    .then(data => {
      console.log(data); // Daftar produk
    });
  