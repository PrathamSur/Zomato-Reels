const foodModel = require('../models/food.model');
const storageService = require('../services/storage.service');
const { v4: uuid } = require('uuid');

async function createFood(req, res) {
    try {
        console.log(req.foodPartner);
        console.log(req.body);
        console.log(req.file);

        const fileUploadResult = await storageService.uploadFile(req.file.buffer, uuid());

        const foodItem = await foodModel.create({
            foodPartnerId: req.foodPartner._id,
            name: req.body.name,
            description: req.body.description,
            video: fileUploadResult.url
        });

        res.status(201).json({
            message: "Food item created successfully",
            food: foodItem
        });
        
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message || "Something went wrong" });
    }
}

async function getAllFoodItems(req, res) {
    const foodItems = await foodModel.find({});
    res.status(200).json({
        message: "Food items fetched successfully",
        foodItems: foodItems
    });
}

async function getFoodItemsByPartner(req, res) {
    const partnerId = req.params.id;
    const foodItems = await foodModel.find({ foodPartnerId: partnerId });
    return res.status(200).json({
        message: "Partner food items fetched successfully",
        foodItems
    });
}



module.exports = { createFood, getAllFoodItems, getFoodItemsByPartner };
