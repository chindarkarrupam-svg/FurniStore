package com.furnistore.controller;

import com.furnistore.model.Category;
import com.furnistore.model.Product;
import com.furnistore.repository.CategoryRepository;
import com.furnistore.repository.ProductRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Comparator;
import java.util.List;

@RestController
@RequestMapping("/api")
public class CatalogController {
    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;

    public CatalogController(CategoryRepository categoryRepository, ProductRepository productRepository) {
        this.categoryRepository = categoryRepository;
        this.productRepository = productRepository;
    }

    @GetMapping("/categories")
    public List<Category> listCategories() {
        return categoryRepository.findAll();
    }

    @GetMapping("/products")
    public List<Product> listProducts(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String search,
            @RequestParam(required = false, defaultValue = "featured") String sort) {
        List<Product> products = productRepository.searchProducts(category, search);
        return switch (sort) {
            case "price-asc" -> products.stream()
                    .sorted(Comparator.comparing(Product::getPrice))
                    .toList();
            case "price-desc" -> products.stream()
                    .sorted(Comparator.comparing(Product::getPrice).reversed())
                    .toList();
            default -> products.stream()
                    .sorted(Comparator.comparing(Product::isFeatured).reversed().thenComparing(Product::getId))
                    .toList();
        };
    }

    @GetMapping("/products/{id}")
    public ResponseEntity<Product> getProduct(@PathVariable Long id) {
        return productRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
