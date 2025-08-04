const express=require('express')
const HomeController = require('../controller/HomeController')

const router=express.Router()



router.get('/',HomeController.homepage)
router.get('/about',HomeController.aboutpage)
router.get('/service',HomeController.servicepage)
router.get('/protfolio',HomeController.profoliopage)
router.get('/price',HomeController.pricepage)
router.get('/blog',HomeController.blogpage)
router.get('/contact',HomeController.contactpage)




module.exports=router