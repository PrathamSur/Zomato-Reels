const foodPartnerModel = require('../models/foodpartner.model');

async function getFoodPartnerDetails(req, res) {
    const foodPartnerId = req.params.id;

    const foodPartner = await foodPartnerModel.findById(foodPartnerId)

    if(!foodPartner){
        return res.status(404).json({message:"Food Partner not found"});
    }
    res.status(200).json({
        message:"Food Partner details fetched successfully",
        foodPartner
    })
}

module.exports = { getFoodPartnerDetails };