const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const app = express();
const port = 3000;
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(__dirname)); 
app.post('/api/register', (req, res) => {
    const { uname, pword, email } = req.body;
    if (!uname || !pword || !email) {
        return res.status(400).send({ message: 'Missing required fields.' });
    }
    const userData = `Username: ${uname}, Email: ${email}, Password: ${pword}\n`;
    fs.appendFile('registered_users.txt', userData, (err) => {
        if (err) {
            console.error('Error saving data:', err);
            return res.status(500).send({ message: 'Server error during registration.' });
        }
        console.log(`New user registered: ${uname}`);
        res.status(200).send({ message: 'Registration successful!' });
    });
});
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
    console.log(`Access registration page at http://localhost:${port}/register.html`);
});