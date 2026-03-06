const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(bodyParser.json());

// بيانات وهمية للطلاب (كأنها قاعدة بيانات بسيطة)
const students = [
    { email: "mazen@science.cu.edu.eg", password: "yousseflovemazen" }
];

// استقبال بيانات الدخول
app.post('/login', (req, res) => {
    const { email, password } = req.body;
    
    const user = students.find(s => s.email === email && s.password === password);
    
    if (user) {
        res.json({ message: "Success", status: "Welcome to Faculty of Science!" });
    } else {
        res.status(401).json({ message: "Error", status: "Invalid Email or Password" });
    }
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));