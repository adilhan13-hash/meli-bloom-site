const router = require('express').Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const User = require('../models/User');
// Demo login: returns token for pre-created admin
router.post('/login', async (req,res)=>{
  const { email, password } = req.body;
  // In demo mode: accept default credentials
  if(email === 'admin@melibloom.kz' && password === 'melibloom123') {
    const token = jwt.sign({ email, role: 'admin' }, process.env.JWT_SECRET || 'demosecret', { expiresIn: '7d' });
    return res.json({ token });
  }
  // Otherwise try to verify from DB (if exists)
  const user = await User.findOne({ email });
  if(!user) return res.status(401).json({ error: 'user not found' });
  const ok = await bcrypt.compare(password, user.passwordHash);
  if(!ok) return res.status(401).json({ error: 'invalid' });
  const token = jwt.sign({ email: user.email, role: user.role }, process.env.JWT_SECRET || 'demosecret');
  res.json({ token });
});
module.exports = router;
