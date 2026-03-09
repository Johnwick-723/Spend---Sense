import express from 'express';
const router = express.Router();

router.post('/login', (req, res) => {
    const { username, email, password } = req.body;
    // Hardcoded user details per requirement
    if (
        (username === 'giri' || email === 'giri@gmail.com') &&
        password === '123456'
    ) {
        res.json({ success: true, user: { username: 'giri', email: 'giri@gmail.com' } });
    } else {
        res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
});

export default router;
