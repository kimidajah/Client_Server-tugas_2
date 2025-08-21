const mongoose = require('mongoose');
const User = mongoose.model('User', { name: String });

app.get('/user/:id', (req, res) => {
  User.findById(req.params.id, (err, user) => {
    if (err) return res.status(500).send(err);
    res.json(user);
  });
});
