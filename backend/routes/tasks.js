const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const auth = require('../middleware/auth');

router.post('/', auth(), async(req,res)=>{
  const {title,description} = req.body;
  const task = new Task({title,description,createdBy:req.user.id});
  await task.save();
  res.json(task);
});

router.get('/', auth(), async(req,res)=>{
  const tasks = await Task.find({createdBy:req.user.id});
  res.json(tasks);
});

router.put('/:id', auth(), async(req,res)=>{
  const task = await Task.findById(req.params.id);
  if(!task) return res.status(404).json({message:"Task not found"});
  if(task.createdBy.toString() !== req.user.id && req.user.role!=='admin') return res.status(403).json({message:"Access denied"});
  task.title=req.body.title||task.title;
  task.description=req.body.description||task.description;
  await task.save();
  res.json(task);
});

router.delete('/:id', auth(['admin']), async(req,res)=>{
  await Task.findByIdAndDelete(req.params.id);
  res.json({message:"Deleted"});
});

module.exports = router;
