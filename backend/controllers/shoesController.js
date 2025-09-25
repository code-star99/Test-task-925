const shoesService = require("../services/shoesService");

async function getShoes(req, res) {
    try {
        const shoes = await shoesService.getAllShoes();
        res.json(shoes);
    }catch(err){
        res.status(500).json({err: "Failed to fetch shoes."})
    }
}

async function createShoe(req, res) {
    try{
        const {name, brand} = req.body;
        if (!name || !brand) return res.status(400).json({err: "Name and Brand error"})
        
        const newShoe = await shoesService.addShoe({name, brand});
        res.status(201).json(newShoe);
    }catch (err) {
        res.status(500).json({err: "failed to create shoe."})
    }
}

async function removeShoe(req, res) {
    try {
        const {id} = req.params;
        await shoesService.deleteShoe(id);
        res.json({message: 'shoe deleted'});
    }catch(err){
        res.status(500).json({err: 'failed to delete shoe'});
    }
}

module.exports = {getShoes, createShoe, removeShoe};