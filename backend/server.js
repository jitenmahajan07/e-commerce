const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');

const { users , Product,Fruits,Seller} = require('./models');

const app = express();
const port = 1270;

app.use(cors());
app.use(express.json());


app.post('/register', async (req, res) => {
    const { username, email, password } = req.body;
    try {
      
        const existingUser = await users.findOne({ where: { username } });
        console.log("existingUser", existingUser);
        
        if (existingUser) {
            return res.status(400).json({ error: 'Username already exists' });
        }

     
        const hashedPassword = await bcrypt.hash(password, 10);

      
        const newUser = await users.create({
            username,
            email,
            password: hashedPassword,
        });

       
        res.status(200).json({ message: 'User registered successfully', user: newUser });
    } catch (error) {
        console.log("Error registering user", error);
        res.status(500).json({ error: 'Internal server error' });
    }
});


app.post('/login', async(req, res) => {
    const { username, password } = req.body;
    try {
      
        const user = await users.findOne({ where: { username } });
        console.log("user", user);
        
        if (!user) {
            return res.status(400).json({ error: 'User not found' });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ error: 'Invalid password' });
           
        }

      
    } catch (error) {
        console.log("Error logging in user", error);
        res.status(500).json({ error: 'Internal server error' });
    }
});


app.get('/api/product', async (req, res) => {
    try {
      const Products = await Product.findAll();
      res.json(Products);
    } catch (error) {
      console.error('Error fetching products:', error);
      res.status(500).json({ error: 'Internal server error'});
    }
})
app.get('/api/fruits', async (req, res) => {
    try {
      const Fal = await Fruits.findAll();
      res.json(Fal);
    } catch (error) {
      console.error('Error fetching products:', error);
      res.status(500).json({ error: 'Internal server error'});
    }
})

app.post('/seller', async (req, res) => {
    try {
      const seller = await Seller.create(req.body);
      res.status(201).json({ message: 'Seller added successfully!', seller });
    } catch (error) {
      console.error('Error adding seller:', error);
      res.status(500).json({ message: 'Error adding seller' });
    }s
  });


app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
