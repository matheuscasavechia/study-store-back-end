import { ProductsService } from "./products.service";
import { Product } from "./entities/product.entity";
export declare class ProductsController {
    private readonly productsService;
    constructor(productsService: ProductsService);
    getProducts(): Product[];
    getProduct(id: string): Product;
}
