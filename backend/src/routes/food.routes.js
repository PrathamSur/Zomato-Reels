const express = require('express');
const router = express.Router();
const foodController=require('../controllers/food.controller');
const authMiddleware=require('../middlewares/auth.middleware');
const multer = require('multer');

const upload = multer({ 
    storage: multer.memoryStorage()
 });


// Post /api/food/
router.post('/',
    authMiddleware.authFoodPartnerMiddleware,
    upload.single('video'),
    foodController.createFood 
);

// GET /api/food/

router.get('/',
    authMiddleware.authUserMiddleware,
    foodController.getAllFoodItems
)

router.get('/partner/:id',
    authMiddleware.authUserMiddleware,
    foodController.getFoodItemsByPartner
)



module.exports = router;