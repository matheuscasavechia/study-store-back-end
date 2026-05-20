"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
let ProductsService = class ProductsService {
    products = [
        {
            id: "1",
            name: "Product 1",
            price: 100,
            image: "https://img.magnific.com/vetores-gratis/flor-rosa-retro-e-nostalgica_24877-82517.jpg?semt=ais_hybrid&w=740&q=80",
        },
        {
            id: "2",
            name: "Product 2",
            price: 200,
            image: "https://img.magnific.com/vetores-gratis/flor-rosa-retro-e-nostalgica_24877-82517.jpg?semt=ais_hybrid&w=740&q=80",
        },
        {
            id: "3",
            name: "Product 3",
            price: 300,
            image: "https://img.magnific.com/vetores-gratis/flor-rosa-retro-e-nostalgica_24877-82517.jpg?semt=ais_hybrid&w=740&q=80",
        },
    ];
    getProducts() {
        return this.products;
    }
    getProduct(id) {
        const product = this.products.find((product) => product.id === id);
        if (!product) {
            throw new common_1.NotFoundException(`Product with id ${id} not found`);
        }
        return product;
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)()
], ProductsService);
//# sourceMappingURL=products.service.js.map