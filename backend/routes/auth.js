const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { check, validationResult } = require('express-validator');

router.post('/register', [
  check('name').notEmpty(),
  check('email').isEmail(),
  check('password').isLength({min:6})
], async(req,res)=>{
  const errors = validationResult(req);
  if(!errors.isEmpty()) return res.status(400).json({errors: errors.array()});

  const {name,email,password,role} = req.body;
  try{
    let user = await User.findOne({email});
    if(user) return res.status(400).json({message:"User exists"});
    user = new User({name,email,password,role});
    await user.save();
    const token = jwt.sign({id:user._id,role:user.role}, process.env.JWT_SECRET,{expiresIn:'1d'});
    res.json({token});
  }catch(err){res.status(500).send('Server Error');}
});

router.post('/login', [
  check('email').isEmail(),
  check('password').exists()
], async(req,res)=>{
  const errors = validationResult(req);
  if(!errors.isEmpty()) return res.status(400).json({errors: errors.array()});

  const {email,password} = req.body;
  try{
    const user = await User.findOne({email});
    if(!user) return res.status(400).json({message:"Invalid credentials"});
    const isMatch = await bcrypt.compare(password,user.password);
    if(!isMatch) return res.status(400).json({message:"Invalid credentials"});
    const token = jwt.sign({id:user._id,role:user.role}, process.env.JWT_SECRET,{expiresIn:'1d'});
    res.json({token});
  }catch(err){res.status(500).send('Server Error');}
});

module.exports = router;
