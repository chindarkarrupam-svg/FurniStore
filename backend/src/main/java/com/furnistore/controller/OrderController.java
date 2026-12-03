package com.furnistore.controller;

import com.furnistore.model.Order;
import com.furnistore.model.OrderItem;
import com.furnistore.model.Product;
import com.furnistore.repository.OrderRepository;
import com.furnistore.repository.ProductRepository;
import com.furnistore.service.TokenService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/orders")
public class OrderController {
    private static final BigDecimal FREE_SHIPPING_THRESHOLD = new BigDecimal("500.00");
    private static final BigDecimal FLAT_SHIPPING_FEE = new BigDecimal("45.00");

    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final TokenService tokenService;

    public OrderController(OrderRepository orderRepository, ProductRepository productRepository, TokenService tokenService) {
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
        this.tokenService = tokenService;
    }

    public record OrderItemInput(@NotNull Long productId, @Min(1) @Max(20) int quantity) {}

    public record CreateOrderRequest(
            @NotBlank @Size(max = 120) String customerName,
            @NotBlank @Email String customerEmail,
            @NotBlank @Size(max = 255) String shippingAddress,
            @NotBlank @Size(max = 120) String city,
            @NotBlank @Size(max = 32) String postalCode,
            @NotEmpty List<@Valid OrderItemInput> items) {}

    @GetMapping
    public ResponseEntity<?> listMyOrders(@RequestHeader(value = "Authorization", required = false) String authHeader) {
        Long userId = tokenService.verifyToken(authHeader);
        if (userId == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "Sign in to view your orders."));
        }
        return ResponseEntity.ok(orderRepository.findByUserIdOrderByCreatedAtDesc(userId));
    }

    @PostMapping
    @Transactional
    public ResponseEntity<?> createOrder(
            @RequestHeader(value = "Authorization", required = false) String authHeader,
            @Valid @RequestBody CreateOrderRequest request) {
        Long userId = tokenService.verifyToken(authHeader);

        Order order = new Order();
        order.setOrderNumber("FS-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        order.setUserId(userId);
        order.setCustomerName(request.customerName().trim());
        order.setCustomerEmail(request.customerEmail().trim().toLowerCase());
        order.setShippingAddress(request.shippingAddress().trim());
        order.setCity(request.city().trim());
        order.setPostalCode(request.postalCode().trim());

        BigDecimal subtotal = BigDecimal.ZERO;
        for (OrderItemInput itemInput : request.items()) {
            Product product = productRepository.findById(itemInput.productId()).orElse(null);
            if (product == null) {
                return ResponseEntity.badRequest().body(Map.of("error", "Product not found: " + itemInput.productId()));
            }
            if (product.getStock() < itemInput.quantity()) {
                return ResponseEntity.badRequest().body(Map.of("error", "Insufficient stock for " + product.getName()));
            }
            product.setStock(product.getStock() - itemInput.quantity());
            productRepository.save(product);

            OrderItem item = new OrderItem();
            item.setOrder(order);
            item.setProductId(product.getId());
            item.setProductName(product.getName());
            item.setUnitPrice(product.getPrice());
            item.setQuantity(itemInput.quantity());
            order.getItems().add(item);

            subtotal = subtotal.add(product.getPrice().multiply(BigDecimal.valueOf(itemInput.quantity())));
        }

        BigDecimal shippingFee = subtotal.compareTo(FREE_SHIPPING_THRESHOLD) >= 0 ? BigDecimal.ZERO : FLAT_SHIPPING_FEE;
        order.setSubtotal(subtotal);
        order.setShippingFee(shippingFee);
        order.setTotal(subtotal.add(shippingFee));

        Order saved = orderRepository.save(order);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }
}
