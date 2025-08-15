const express = require('express');
const router = express.Router();
const productsData = require('../Models/productsData');

router.use(express.json());
router.use(express.urlencoded({ extended: true }));


router.get('/', async (req, res) => {
    try {
        const data = await productsData.find();
        res.status(200).send(data);
    } catch (error) {
        console.error(error);
        res.status(500).send("Failed to fetch data");
    }
});


router.post("/add", async (req, res) => {
    try {
        const post = req.body;
        const data = new productsData(post);
        await data.save();
        res.status(200).send({ message: "Product added", products: data });
    } catch (error) {
        console.error(error);
        res.status(500).send("Failed to add product");
    }
});


router.delete("/delete/:id", async (req, res) => {
    try {
        const id = req.params.id;
        await productsData.findByIdAndDelete(id);
        res.status(200).send({ message: "Product removed" });
    } catch (error) {
        console.error(error);
        res.status(500).send("Failed to delete product");
    }
});
router.post('/update/:id',async(req,res)=>{
    try{
        await productsData.findByIdAndUpdate(req.params.id,req.body)
        res.redirect('/product')
    } catch(err){
        res.status(500).send(err.message)
    }
})

module.exports = router;
