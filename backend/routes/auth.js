const router = require('express').Router();
const pool = require('../db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (token == null) {
        return res.status(401).json({ isValid: false, message: "인증 토큰이 없습니다." });
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) {

            return res.status(403).json({ isValid: false, message: "토큰이 유효하지 않습니다." });
        }
        req.userId = user.userId;
        next();
    });
};


router.post('/register', async (req, res) => {
    try {
        const { email, password, username } = req.body;

        const user = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
        if (user.rows.length > 0) {
            return res.status(400).json({ message: "이미 사용 중인 이메일입니다." });
        }

        const salt = await bcrypt.genSalt(10);
        const bcryptPassword = await bcrypt.hash(password, salt);

        const newUser = await pool.query(
            "INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING user_id",
            [username, email, bcryptPassword]
        );

        res.status(201).json({ 
            message: "회원가입 성공", 
            userId: newUser.rows[0].user_id 
        });

    } catch (err) {
        console.error(err.message);
        res.status(500).send("서버 오류가 발생했습니다.");
    }
});

router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
        if (user.rows.length === 0) {
            return res.status(401).json({ message: "이메일 또는 비밀번호가 올바르지 않습니다." });
        }

        const validPassword = await bcrypt.compare(password, user.rows[0].password);
        if (!validPassword) {
            return res.status(401).json({ message: "이메일 또는 비밀번호가 올바르지 않습니다." });
        }

        const payload = {
            userId: user.rows[0].user_id
        };
        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });

        res.json({ token, userId: user.rows[0].user_id });

    } catch (err) {
        console.error(err.message);
        res.status(500).send("서버 오류가 발생했습니다.");
    }
});

router.get('/verify', authMiddleware, (req, res) => {
    res.json({
        isValid: true,
        userId: req.userId
    });
});


module.exports = router;