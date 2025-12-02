// import fs from  'node:fs';
import Product from '../models/productModel.mjs';
// import Student from "../models/studentModel.mjs";



// const data = JSON.parse(fs.readFileSync("data.json","utf-8"));
// const data = JSON.parse(fs.readFileSync("data.json","utf-8"));
// const products=data.products;




let index = async (req, res) => {
  try {
    const products = await Product.find();

    if (products.length > 0) {
      res.status(200).json({ message: "Showing our products", products: products });
    } else {
      res.status(404).json({ message: "Showing our products", products: "No products found" });

    }

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message })
  }
}
  let create = async (req, res) => {
    try {
      const {
        title,
        description,
        price,
        discountPercentage,
        rating,
        stock,
        brand,
        category,
        thumbnail,
        images
      } = req.body;

    
      const product = new Product({
        title,
        description,
        price,
        discountPercentage,
        rating,
        stock,
        brand,
        category,
        thumbnail,
        images
      });


      const addProd = await product.save();

      res.status(201).json({
        message: "Product created successfully",
        product: addProd
      });

    } catch (error) {
      console.log(error);

      if (error.name === "ValidationError") {
        return res.status(400).json({ message: error.message });
      }

      res.status(500).json({ message: error.message });
    }
  };


let singleProduct = async (req, res) => {
  //     try {
  // let id= req.params.id;
  // let product = products.find((prd)=>{
  //   return prd.id== id
  // })
  // if (product) {
  //   res.status(200).json({message:"Product found",product:product});
  // } else {
  //   res.status(404).json({message:"No product found"});
  // }
  //   } catch (error) {
  //     console.log(error);
  //     res.status(500).json({message:error.message})
  //   }


  try {

    let id = req.params.id;
    let product = await Product.find({ _id: id });
    if (!product) {
      res.status(404).json({ message: "No products found" });
    } else {

      res.status(200).json({
        message: "product found",
        product: product,
      })
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server errror" });
  }
}

//get product by brand
let getProductByBrand = async (req, res) => {
    try {
let brand= req.params.brand;
let products = await Product.find({brand:brand}) // find returns an array of objects
if (products.length > 0) {
  res.status(200).json({message:`Showing products of ${brand}`,products:products});
} else {
  res.status(404).json({message:"No product found"});
}
  } catch (error) {
    console.log(error);
    res.status(500).json({message:error.message})
  }
}

//delete a product
let deleteProduct = async (req, res) => {
    try {
let id= req.params.id;
  // find returns an array of objects
if (delProduct) {
  res.status(200).json({message:"Product deleted successfully..!",product:delProduct});
} else {
  res.status(404).json({message:"No product found"});
}
  } catch (error) {
    console.log(error);
    res.status(500).json({message:error.message})
  }
}


// editProduct - put request
let editProduct =async (req, res) => {
   try {
    const id=req.params.id;
    const prod= await Product.findById(id);
if (prod) {

    const product=req.body;
    let updatedProduct= new Product(
      {

        _id:id,
        title:product.title,
        description:product.description,
        price:product.price,
        discount:product.discount,
        stock:product.stock,
        brand:product.brand,
        category:product.category,
        rating:product.rating,
        images:product.images,

      }
    )
    let updateprod =await Product.updateOne({_id:id},updatedProduct);
    if (updateprod) {
      res.status(200).json({message:"Product updated successfully",product:updateprod});
      
    } else {
      res.status(500).json({message:"Failed to edit product"});
      
    }
      
    } else {
      res.status(500).json({message:"Failed to edit product"});
      
    }
    

  } catch (error) {
    console.log(error);
    res.status(500).json({message:error.message})
  }
}


// image
 let addProductWithImage=async(req,res)=>{
try {
console.log(req.files)
let imagesArray = []
req.files.forEach(element => {
  console.log( "element",element.path)
  imagesArray.push(element.path);
});
console.log(imagesArray)

// console.log(req.file.path);
let newProduct = new Product({
     title:req.body.title,
        description:req.body.description,
        price:req.body.price,
        discountPercentage:req.body.discountPercentage,
        rating:req.body.rating,
        stock:req.body.stock,
        brand:req.body.brand,
        category:req.body.category,
        thumbnail:imagesArray[0],
        images:imagesArray

});

let addprod = await Product.insertOne(newProduct);
if (!addprod) {
       res.status(404).json({message:"Failed to add product"});
} else {

    res.status(200).json({
    message:"Product added successfully",
    product:addprod,
})
} 



} catch (error) {
   console.log(error) ;
   res.status(500).json({message:"Internal server errror"});
}
}
//  let addProductWithImage=async(req,res)=>{
// try {
// console.log(req.file)
// console.log(req.file.path);
// let newProduct = new Product({
//      title:req.body.title,
//         description:req.body.description,
//         price:req.body.price,
//         discountPercentage:req.body.discountPercentage,
//         rating:req.body.rating,
//         stock:req.body.stock,
//         brand:req.body.brand,
//         category:req.body.category,
//         thumbnail:req.file.path,
//         images:req.file.path

// });

// let addprod = await Product.insertOne(newProduct);
// if (!addprod) {
//        res.status(404).json({message:"Failed to add product"});
// } else {

//     res.status(200).json({
//     message:"Product added successfully",
//     product:addprod,
// })
// } 



// } catch (error) {
//    console.log(error) ;
//    res.status(500).json({message:"Internal server errror"});
// }
// }





const productController = {
  index,
  singleProduct,
  create,
  deleteProduct,
  editProduct,
  getProductByBrand,
  addProductWithImage
}


export default productController;