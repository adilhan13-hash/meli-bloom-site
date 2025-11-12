const router = require('express').Router();
// Very small orders stub - in real app store in DB and process payments
let orders = [];
router.post('/', async (req,res)=>{
  const order = { id: Date.now().toString(), ...req.body, status: 'new' };
  orders.push(order);
  res.json(order);
});
router.get('/', (req,res)=> res.json(orders));
module.exports = router;
