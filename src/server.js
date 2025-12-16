import express from "express";
import categoryRoutes from "./routes/category.router.js";
import productRoutes from "./routes/product.router.js";

const PORT = process.env.PORT || 3000;

const startServer = () => {
  const app = express();

  app.use(express.json());

  app.use("/categories", categoryRoutes);
  app.use("/products", productRoutes);

  app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
  });
};

export default startServer;

