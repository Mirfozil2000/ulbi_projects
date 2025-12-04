const express = require('express');
const router = express.Router();
const controller = require('./authController');
const { check } = require('express-validator');
const authMiddleware = require('./middleware/authMiddleware');
const roleMiddleware = require('./middleware/roleMiddleware');

router.post('/registration',
    check('username', 'Username should be longer than 3 and shorter than 15').isLength({ min: 3, max: 15 }),
    check('password', 'Password should be longer than 4 and shorter than 10').isLength({ min: 4, max: 10 }),
    controller.registration);
router.post('/login', controller.login);
router.get('/users', roleMiddleware(['USER', 'ADMIN']), controller.getUsers);

module.exports = router;
