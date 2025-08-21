fetch('https://api.example.com/posts', {
    method: 'GET',
    headers: {
      'Authorization': 'Bearer your_token'
    }
  })
    .then(response => response.json())
    .then(data => {
      // Render feed di aplikasi mobile
      console.log(data.posts);
    });
  