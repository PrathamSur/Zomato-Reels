const express = require('express');
const { authUserMiddleware, authFoodPartnerMiddleware } = require('../middlewares/auth.middleware');
const foodPartnerController = require('../controllers/food-partner.controller');

const router = express.Router();

router.get("/:id",
    authUserMiddleware,
    foodPartnerController.getFoodPartnerDetails

)

module.exports = router;