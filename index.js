const express = require("express");
const app = express();

 
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.send("Server is working fine! ");
});


let users = [];

app.get("/signup", (req, res) => {
    res.send(`
        <h2>Signup Form</h2>
        <form action="/signup" method="POST">
            <input type="text" name="name" placeholder="Name" required><br><br>
            <input type="email" name="email" placeholder="Email" required><br><br>
            <input type="password" name="password" placeholder="Password" required><br><br>
            <button type="submit">Signup</button>
        </form>
    `);
});

 
app.post("/signup", (req, res) => {
    const { name, email, password } = req.body;

    // Check if user already exists
    const userExists = users.some(user => user.email === email);

    if (userExists) {
        return res.json({ message: "User already exists!" });
    }

    
    const newUser = {
        id: users.length + 1,
        name: name,
        email: email,
        password: password
    };

    users.push(newUser);

    res.json({
        message: "Signup successful!",
        data: newUser
    });
});

 
app.post("/login", (req, res) => {
    const { email, password } = req.body;

    
    const user = users.find(user => user.email === email);

    if (!user) {
        return res.json({ message: "User not found!" });
    }

    
    if (user.password !== password) {
        return res.json({ message: "Wrong password!" });
    }

    res.json({
        message: "Login successful!",
        data: user
    });
});

// Start the server
app.listen(8000, () => {
    console.log("Server running on port 8000");
});