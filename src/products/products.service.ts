import { Injectable, NotFoundException } from "@nestjs/common";
import { Product } from "./entities/product.entity";

@Injectable()
export class ProductsService {
  private products: Product[] = [
    {
      id: "1",
      name: "Product 1",
      price: 100,
      image:
        "https://img.magnific.com/vetores-gratis/flor-rosa-retro-e-nostalgica_24877-82517.jpg?semt=ais_hybrid&w=740&q=80",
    },
    {
      id: "2",
      name: "Product 2",
      price: 200,
      image:
        "https://img.magnific.com/vetores-gratis/flor-rosa-retro-e-nostalgica_24877-82517.jpg?semt=ais_hybrid&w=740&q=80",
    },
    {
      id: "3",
      name: "Product 3",
      price: 300,
      image:
        "https://img.magnific.com/vetores-gratis/flor-rosa-retro-e-nostalgica_24877-82517.jpg?semt=ais_hybrid&w=740&q=80",
    },
  ];
  getProducts(): Product[] {
    return this.products;
  }

  getProduct(id: string): Product {
    const product = this.products.find((product) => product.id === id);
    if (!product) {
      throw new NotFoundException(`Product with id ${id} not found`);
    }
    return product;
  }
}
