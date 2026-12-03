package com.furnistore.repository;

import com.furnistore.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {
    @Query("SELECT p FROM Product p WHERE (:category IS NULL OR :category = '' OR p.categorySlug = :category) " +
           "AND (:search IS NULL OR :search = '' OR LOWER(p.name) LIKE LOWER(CONCAT('%', :search, '%')) " +
           "OR LOWER(p.material) LIKE LOWER(CONCAT('%', :search, '%')))")
    List<Product> searchProducts(@Param("category") String category, @Param("search") String search);
}
