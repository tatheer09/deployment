import express from 'express'
import productController from '../controllers/productController.mjs';
import { upload } from '../cloudinaryConfig.mjs';
import userController from '../controllers/userController.mjs';

const productRouter= express.Router();


// productRouter.get("route",function)
productRouter
.get("/",productController.index)
.get("/:id",productController.singleProduct)

.post("/", userController.auth,productController.create)
// .post("/addproduct",upload.single("image"),productController.addProductWithImage)
.post("/addproduct", userController.auth,upload.array("image"),productController.addProductWithImage)
// .post("/addproduct",upload.array("image"),productController.addProductWithImage)
//                   Middleware
.delete("/:id",productController.deleteProduct)
.put("/:id",productController.editProduct)
.get("/brand/:brand",productController.getProductByBrand)



export default productRouter;