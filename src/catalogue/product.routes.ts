import { Router } from "express";
import { authenticate } from "../auth/auth.middleware";
import { CategoryRepository } from "../repositories/category.repository";
import { ProductRepository } from "../repositories/product.repository";
import { validate } from "../shared/validate";
import { ProductController } from "./product.controller";
import { ProductService } from "./product.service";
import { createProductSchema, updateProductSchema } from "./product.schema";

const productRepository = new ProductRepository();
const categoryRepository = new CategoryRepository();
const productService = new ProductService(productRepository, categoryRepository);
const productController = new ProductController(productService);

export const productRoutes = Router();

productRoutes.get("/", productController.list);
productRoutes.get("/:id", productController.getOne);
productRoutes.post("/", authenticate, validate(createProductSchema), productController.create);
productRoutes.patch("/:id", authenticate, validate(updateProductSchema), productController.update);
productRoutes.delete("/:id", authenticate, productController.remove);