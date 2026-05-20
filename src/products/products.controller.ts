import { Controller, Get, Param } from "@nestjs/common";
import { ProductsService } from "./products.service";
import { Product } from "./entities/product.entity";

@Controller("products")
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  getProducts(): Product[] {
    return this.productsService.getProducts();
  }

  @Get(":id")
  getProduct(@Param("id") id: string): Product {
    return this.productsService.getProduct(id);
  }
}
