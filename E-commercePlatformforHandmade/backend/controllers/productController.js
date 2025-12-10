const Product = require("../models/productModel");

exports.createProduct = async(req,res)=>{

    const imagePath = req.file ? req.file.path : "";

    const product = await Product.create({
        name: req.body.name,
        price: req.body.price,
        description: req.body.description,
        image: imagePath
    });

    res.json(product);
}
