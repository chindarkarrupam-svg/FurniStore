package com.furnistore.controller;

import com.furnistore.model.ContactMessage;
import com.furnistore.model.NewsletterSubscriber;
import com.furnistore.repository.ContactMessageRepository;
import com.furnistore.repository.NewsletterSubscriberRepository;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class SupportController {
    private final ContactMessageRepository contactRepository;
    private final NewsletterSubscriberRepository newsletterRepository;

    public SupportController(ContactMessageRepository contactRepository, NewsletterSubscriberRepository newsletterRepository) {
        this.contactRepository = contactRepository;
        this.newsletterRepository = newsletterRepository;
    }

    public record ContactRequest(
            @NotBlank @Size(max = 120) String name,
            @NotBlank @Email String email,
            @NotBlank @Size(max = 120) String topic,
            @Size(max = 64) String orderReference,
            @NotBlank @Size(min = 10, max = 3000) String message) {}

    public record NewsletterRequest(@NotBlank @Email String email) {}

    @PostMapping("/contact")
    public ResponseEntity<?> submitContact(@Valid @RequestBody ContactRequest request) {
        ContactMessage msg = new ContactMessage();
        msg.setName(request.name().trim());
        msg.setEmail(request.email().trim().toLowerCase());
        msg.setTopic(request.topic().trim());
        msg.setOrderReference(request.orderReference() != null ? request.orderReference().trim() : null);
        msg.setMessage(request.message().trim());
        ContactMessage saved = contactRepository.save(msg);
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
                "id", saved.getId(),
                "message", "Thanks for reaching out. Our care team will reply within one business day."
        ));
    }

    @PostMapping("/newsletter")
    public ResponseEntity<?> subscribe(@Valid @RequestBody NewsletterRequest request) {
        String email = request.email().trim().toLowerCase();
        if (newsletterRepository.findByEmailIgnoreCase(email).isPresent()) {
            return ResponseEntity.ok(Map.of("message", "You’re already on our welcome list."));
        }
        NewsletterSubscriber sub = new NewsletterSubscriber();
        sub.setEmail(email);
        newsletterRepository.save(sub);
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
                "message", "Welcome home — check your inbox for 10% off your first order."
        ));
    }
}
