const router = require('express').Router();
const Product = require('../models/Product');
const auth = require('../utils/auth');
// GET all
router.get('/', async (req, res) => {
  try {
    const products = await Product.find().limit(100);
    res.json(products);
  } catch (e) { res.status(500).json({error: e.message}); }
});
// POST create (admin)
router.post('/', auth, async (req, res) => {
  try {
    const p = new Product(req.body);
    const saved = await p.save();
    res.json(saved);
  } catch (e) { res.status(500).json({error: e.message}); }
});
// PUT update
router.put('/:id', auth, async (req,res)=>{
  try{ const updated = await Product.findByIdAndUpdate(req.params.id, req.body, {new:true}); res.json(updated);}catch(e){res.status(500).json({error:e.message});}
});
// DELETE
router.delete('/:id', auth, async (req,res)=>{
  try{ await Product.findByIdAndDelete(req.params.id); res.json({ok:true}); }catch(e){res.status(500).json({error:e.message});}
});
module.exports = router;
