import Product from "../models/Products.js";

const createProduct = async (data) => Product.create(data);
const getAllProducts = async () => Product.find().populate("category");

export default { createProduct, getAllProducts };

