import Category from "../models/Category.js";

const createCategory = async (data) => Category.create(data);
const getAllCategories = async () => Category.find();

export default { createCategory, getAllCategories };

