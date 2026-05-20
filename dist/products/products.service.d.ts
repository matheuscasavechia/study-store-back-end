import { Product } from "./entities/product.entity";
export declare class ProductsService {
    private products;
    getProducts(): Product[];
    getProduct(id: string): Product;
}
