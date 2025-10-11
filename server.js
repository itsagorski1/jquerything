const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const app = express();
const port = 3000;
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(__dirname));
/**
 * Checks if a username or email already exists in the registered_users.txt file.
 * @param {string} uname The username to check.
 * @param {string} email The email to check.
 * @param {function(Error|null, boolean, string|null)} callback Callback function (err, exists, field)
 */
function checkUserExists(uname, email, callback) {
    fs.readFile('registered_users.txt', 'utf8', (err, data) => {
        if (err) {
            if (err.code === 'ENOENT') {
                return callback(null, false, null);
            }
            return callback(err, false, null);
        }
        const lines = data.split('\n').filter(line => line.trim() !== '');
        for (const line of lines) {
            const unameMatch = line.match(/Username: (.*?),/);
            const emailMatch = line.match(/Email: (.*?),/);
            const existingUname = unameMatch ? unameMatch[1].trim() : '';
            const existingEmail = emailMatch ? emailMatch[1].trim() : '';
            if (existingUname === uname) {
                return callback(null, true, 'username');
            }
            if (existingEmail === email) {
                return callback(null, true, 'email');
            }
        }
        callback(null, false, null);
    });
}
app.post('/api/register', (req, res) => {
    const { uname, pword, email } = req.body;
    if (!uname || !pword || !email) {
        return res.status(400).send({ message: 'Missing required fields.' });
    }
    checkUserExists(uname, email, (err, exists, field) => {
        if (err) {
            console.error('Error reading data:', err);
            return res.status(500).send({ message: 'Server error during registration check.' });
        }
        if (exists) {
            let message = '';
            if (field === 'username') {
                message = 'Username already exists.';
            } else if (field === 'email') {
                message = 'Email already exists.';
            }
            return res.status(409).send({ message: message });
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
});
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
    console.log(`Access registration page at http://localhost:${port}/register.html`);
});