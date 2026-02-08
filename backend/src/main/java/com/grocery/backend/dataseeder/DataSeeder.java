package com.grocery.backend.dataseeder;

import java.util.List;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.grocery.backend.models.Product;
import com.grocery.backend.models.Seller;
import com.grocery.backend.models.User;
import com.grocery.backend.repositories.ProductRepository;
import com.grocery.backend.repositories.SellerRepository;
import com.grocery.backend.repositories.UserRepository;

import lombok.RequiredArgsConstructor;

@Configuration
@RequiredArgsConstructor
public class DataSeeder{

    private final UserRepository userRepository;
    private final SellerRepository sellerRepository;
    private final ProductRepository productRepository;
    private final PasswordEncoder passwordEncoder;

    @Bean
    CommandLineRunner initDatabase() {
        return args -> {
            seedUsers();
            seedSellers();
            seedSellerProducts();
        };
    }

    @SuppressWarnings("null")
    private void seedUsers() {
        if (userRepository.count() > 0) {
            System.out.println("Users already Seeded. Skipped!!");
            return;
        }

        this.userRepository.saveAll(List.of(
                User.builder().name("John Doe").email("userone@gmail.com").password(passwordEncoder.encode("user@123"))
                        .build(),
                User.builder().name("Don lee").email("usertwo@gmail.com").password(passwordEncoder.encode("user@123"))
                        .build()));
    }

    @SuppressWarnings("null")
    private void seedSellers() {
        if (sellerRepository.count() > 0) {
            System.out.println("Sellers already Seeded. Skipped!!");
            return;
        }

        this.sellerRepository.saveAll(List.of(
                Seller.builder().name("Healthy Veg Store").email("sellerone@gmail.com")
                        .password(passwordEncoder.encode("seller@123")).build(),
                Seller.builder().name("Organic Farm").email("sellertwo@gmail.com")
                        .password(passwordEncoder.encode("seller@123")).build()));
    }

    @SuppressWarnings("null")
    private void seedSellerProducts() {
        if (productRepository.count() > 0) {
            System.out.println("Products already seeded. Skipped!!");
            return;
        }

        List<String> sellerIds = sellerRepository.findAll().stream().map(s -> s.getId()).toList();
        
        if (sellerIds.size() < 2) {
            throw new RuntimeException("At least 2 sellers required for product seeding");
        }

        this.productRepository.saveAll(List.of(
                Product.builder().name("Tomato").category("Vegetables").price(40).offerPrice(35).images(
                        "https://res.cloudinary.com/doczmxvud/image/upload/v1761482075/freshGrocery/v8aodigsyeaam3kh5w0j.png")
                        .publicId("freshGrocery/v8aodigsyeaam3kh5w0j")
                        .description(
                                "Juicy and ripe,Rich in Vitamin C,Perfect for salads and sauces,Farm fresh quality")
                        .weight("1 Kg").stockCount(50).isActive(true).tax(5).sellerId(sellerIds.get(0)).build(),
                Product.builder().name("Potato").category("Vegetables").price(25).offerPrice(20).images(
                        "https://res.cloudinary.com/doczmxvud/image/upload/v1761481912/freshGrocery/kcqekyzsz4ti3wpccult.png")
                        .publicId("freshGrocery/kcqekyzsz4ti3wpccult")
                        .description("Fresh and organic,Rich in carbohydrates,Ideal for curries and fries")
                        .weight("500 g").stockCount(50).isActive(true).tax(5).sellerId(sellerIds.get(0)).build(),
                Product.builder().name("Spinach").category("Vegetables").price(40).offerPrice(35).images(
                        "https://res.cloudinary.com/doczmxvud/image/upload/v1768464175/freshGrocery/omht5gvogyfchroddf1s.png")
                        .publicId("freshGrocery/omht5gvogyfchroddf1s")
                        .description("Rich in iron,High in vitamins,Perfect for soups and salads")
                        .weight("500 g").stockCount(50).isActive(true).tax(5).sellerId(sellerIds.get(1)).build(),
                Product.builder().name("Grapes").category("Fruits").price(150).offerPrice(120).images(
                        "https://res.cloudinary.com/doczmxvud/image/upload/v1768459811/freshGrocery/e3adyta7winl3lpwoj5n.png")
                        .publicId("freshGrocery/e3adyta7winl3lpwoj5n")
                        .description("Fresh and juicy,Rich in antioxidants,Perfect for snacking and fruit salads")
                        .weight("500 g").stockCount(50).isActive(true).tax(5).sellerId(sellerIds.get(1)).build()));

    }
}