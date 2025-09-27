/*
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

let affiliateLinks = [
  {
    title: "Amazon Echo Dot",
    url: "https://www.amazon.com/dp/B07FZ8S74R?tag=your-affiliate-id",
    image: "https://images-na.ssl-images-amazon.com/images/I/61IxWv3ecpL._AC_SL1000_.jpg"
  },
  {
    title: "Fire TV Stick",
    url: "https://www.amazon.com/dp/B0791TX5P5?tag=your-affiliate-id",
    image: "https://images-na.ssl-images-amazon.com/images/I/51CgKGfMelL._AC_SL1000_.jpg"
  }
];

// Get all affiliate links
app.get('/affiliate-links', (req, res) => {
  res.json(affiliateLinks);
});

// Add a new affiliate link
app.post('/affiliate-links', (req, res) => {
  const { title, url, image } = req.body;
  if (!title || !url || !image) {
    return res.status(400).json({ error: 'Missing fields' });
  }
  affiliateLinks.push({ title, url, image });
  res.status(201).json({ message: 'Link added', links: affiliateLinks });
});

// Delete an affiliate link by title
app.delete('/affiliate-links/:title', (req, res) => {
  const { title } = req.params;
  const initialLength = affiliateLinks.length;
  affiliateLinks = affiliateLinks.filter(link => link.title !== title);
  if (affiliateLinks.length === initialLength) {
    return res.status(404).json({ error: 'Link not found' });
  }
  res.json({ message: 'Link deleted', links: affiliateLinks });
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

*/
