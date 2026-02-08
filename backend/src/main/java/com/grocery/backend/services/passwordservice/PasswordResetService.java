package com.grocery.backend.services.passwordservice;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.time.LocalDateTime;
import java.time.Year;
import java.util.UUID;

import org.apache.commons.codec.digest.DigestUtils;
import org.springframework.core.io.Resource;
import org.springframework.core.io.ResourceLoader;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.grocery.backend.repositories.SellerRepository;
import com.grocery.backend.repositories.UserRepository;
import com.grocery.backend.services.emailservice.EmailService;

@Service
public class PasswordResetService {

    private final UserRepository userRepository;
    private final SellerRepository sellerRepository;
    private final PasswordEncoder passwordEncoder;
    private final EmailService emailService;
    private final ResourceLoader resourceLoader;

    public PasswordResetService(UserRepository userRepository, SellerRepository sellerRepository,
            PasswordEncoder passwordEncoder, EmailService emailService, ResourceLoader resourceLoader) {
        this.userRepository = userRepository;
        this.sellerRepository = sellerRepository;
        this.passwordEncoder = passwordEncoder;
        this.emailService = emailService;
        this.resourceLoader = resourceLoader;
    }

    private String loadTemplate(String path) throws IOException {
        Resource resource = resourceLoader.getResource("classpath:" + path);
        return new String(resource.getInputStream().readAllBytes(), StandardCharsets.UTF_8);
    }

    public void sendResetLink(String email) {

        userRepository.findByEmail(email).ifPresent(user -> {
            String rawToken = UUID.randomUUID().toString();
            String tokenHash = DigestUtils.sha256Hex(rawToken);
            user.setTokenHash(tokenHash);
            user.setExpiryTime(LocalDateTime.now().plusMinutes(15));
            userRepository.save(user);
            try {
                String template = loadTemplate("templates/reset-password.html");
                template = template
                        .replace("{{USER_NAME}}", user.getName() != null ? user.getName() : "User")
                        .replace("{{RESET_LINK}}",
                                "http://localhost:5173/auth/reset-password?token=" + rawToken)
                        .replace("{{APP_NAME}}", "Fresh Grocery")
                        .replace("{{EXPIRY_MINUTES}}", "15")
                        .replace("{{YEAR}}", String.valueOf(Year.now().getValue()));
                emailService.sendMimeMessage(email, "Reset Your Password", template);
            } catch (Exception e) {
                throw new RuntimeException("Failed to send reset email", e);
            }
        });

        sellerRepository.findByEmail(email).ifPresent(seller -> {
            String rawToken = UUID.randomUUID().toString();
            String tokenHash = DigestUtils.sha256Hex(rawToken);
            seller.setTokenHash(tokenHash);
            seller.setExpiryTime(LocalDateTime.now().plusMinutes(15));
            sellerRepository.save(seller);
            try {

                String template = loadTemplate("templates/reset-password.html");
                template = template
                        .replace("{{USER_NAME}}", seller.getName() != null ? seller.getName() : "User")
                        .replace("{{RESET_LINK}}",
                                "http://localhost:5173/auth/reset-password?token=" + rawToken)
                        .replace("{{APP_NAME}}", "Fresh Grocery")
                        .replace("{{EXPIRY_MINUTES}}", "15")

                        .replace("{{YEAR}}", String.valueOf(Year.now().getValue()));
                emailService.sendMimeMessage(email, "Reset Your Password", template);

            } catch (Exception e) {
                throw new RuntimeException("Failed to send reset email", e);
            }
        });
    }

    public void resetPassword(String rawToken, String newPassword) {

        String tokenHash = DigestUtils.sha256Hex(rawToken);
        userRepository.findByTokenHash(tokenHash).ifPresent(user -> {
            if (user.getExpiryTime().isBefore(LocalDateTime.now())) {
                throw new RuntimeException("Token expired");
            }
            System.out.println("Inside User");
            user.setPassword(passwordEncoder.encode(newPassword));
            user.setExpiryTime(null);
            userRepository.save(user);
        });

        sellerRepository.findByTokenHash(tokenHash).ifPresent(seller -> {
            if (seller.getExpiryTime().isBefore(LocalDateTime.now())) {
                throw new RuntimeException("Token expired");
            }
            System.out.println("Inside Seller");
            seller.setPassword(passwordEncoder.encode(newPassword));
            seller.setExpiryTime(null);
            sellerRepository.save(seller);
        });

    }
}
