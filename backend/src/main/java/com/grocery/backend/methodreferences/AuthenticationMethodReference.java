package com.grocery.backend.methodreferences;

import java.util.Map;
import java.util.Optional;
import java.util.function.Function;

import org.springframework.http.ResponseCookie;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.grocery.backend.dtos.requests.LoginRequest;
import com.grocery.backend.dtos.requests.SignupRequest;
import com.grocery.backend.models.BaseUser;
import com.grocery.backend.models.Seller;
import com.grocery.backend.models.User;
import com.grocery.backend.records.AuthenticatedContextHolder;
import com.grocery.backend.records.AuthenticatorResponse;
import com.grocery.backend.repositories.SellerRepository;
import com.grocery.backend.repositories.UserRepository;
import com.grocery.backend.utilities.JWTUtilities;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthenticationMethodReference {

    private final AuthenticationManager authenticationManager;
    private final JWTUtilities jwtUtility;
    private final PasswordEncoder passwordEncoder;
    private final UserRepository userRepository;
    private final SellerRepository sellerRepository;

    public BaseUser signup(SignupRequest signup, String role) {

        if (this.checkUserSellerEmail(signup.getEmail())) {
            throw new RuntimeException("Choose another Email Address");
        }
        BaseUser baseUser = null;
        switch (role) {
            case "SELLER":
                baseUser = (BaseUser) this.createSeller(signup);
                break;
            case "USER":
                baseUser = (BaseUser) this.createUser(signup);
                break;
        }
        return baseUser;
    };

    @SuppressWarnings("null")
    private String createResponseCookie(String tokenValue,
            Long maxAge) {
        return ResponseCookie
                .from("token",
                        tokenValue)
                .httpOnly(true)
                .secure(true).maxAge(maxAge)
                .path("/api/app/")
                .sameSite("None")
                .build().toString();
    }

    private AuthenticatorResponse authenticatorCookieAndInfo(String email, String authority) {
        return new AuthenticatorResponse(
                this.createResponseCookie(this.jwtUtility.generateJWTToken(email, authority), 86400000L),
                this.getCurrentAuthenticationUserInfo(authority, email));
    }

    public AuthenticatorResponse authenticate(LoginRequest login) {
        Authentication authenticate = this.authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(login.getEmail(), login.getPassword()));

        return this.authenticatorCookieAndInfo(authenticate.getName(),
                authenticate.getAuthorities().stream().findFirst().get().getAuthority());
    }

    public AuthenticatedContextHolder authValidation() {
        Authentication validateAuthentication = SecurityContextHolder.getContext().getAuthentication();
        return this.getCurrentAuthenticationUserInfo(
                validateAuthentication.getAuthorities().stream().findFirst().get().getAuthority(),
                validateAuthentication.getName());
    }

    public String authLogout() {
        return SecurityContextHolder.getContext().getAuthentication().isAuthenticated()
                ? this.createResponseCookie(null, 0L)
                : null;
    }

    public AuthenticatedContextHolder findUser() {
        User user = this.userRepository
                .findByEmail(SecurityContextHolder.getContext().getAuthentication().getName())
                .orElseThrow(() -> new RuntimeException("User not Found"));
        return new AuthenticatedContextHolder(user.getId(), user.getName(), user.getEmail(), user.getRole());
    }

    public AuthenticatedContextHolder findSeller() {
        Seller seller = this.sellerRepository
                .findByEmail(SecurityContextHolder.getContext().getAuthentication().getName())
                .orElseThrow(() -> new RuntimeException("Seller not Found"));
        return new AuthenticatedContextHolder(seller.getId(), seller.getName(), seller.getEmail(), seller.getRole());
    }

    private AuthenticatedContextHolder getCurrentAuthenticationUserInfo(String authority, String email) {

        Map<String, Function<String, Optional<? extends BaseUser>>> rolesFunctions = Map.of("USER",
                userRepository::findByEmail, "SELLER", sellerRepository::findByEmail);
        Function<String, Optional<? extends BaseUser>> function = rolesFunctions.get(authority);
        if (function == null) {
            throw new IllegalArgumentException("Invalid authority : " + authority);
        }
        BaseUser baseUser = function.apply(email).orElseThrow(() -> new RuntimeException("No Context Holder Found"));

        return new AuthenticatedContextHolder(baseUser.getId(), baseUser.getName(), baseUser.getEmail(),
                baseUser.getRole());

    }

    private boolean checkUserSellerEmail(String email) {
        if (this.userRepository.findByEmail(email).isPresent()
                || this.sellerRepository.findByEmail(email).isPresent()) {
            return true;
        }
        return false;
    }

    @SuppressWarnings("null")
    private Seller createSeller(SignupRequest signup) {
        return this.sellerRepository.save(Seller.builder().email(signup.getEmail())
                .password(this.passwordEncoder.encode(signup.getPassword())).name(signup.getName()).build());
    }

    @SuppressWarnings("null")
    private User createUser(SignupRequest signup) {
        return this.userRepository.save(User.builder().email(signup.getEmail())
                .password(this.passwordEncoder.encode(signup.getPassword())).name(signup.getName()).build());
    }

    public void changeUserPassword(String name, String newpassword) {
        User user = this.userRepository
                .findByEmail(name)
                .orElseThrow(() -> new RuntimeException("User not Found"));
        user.setPassword(passwordEncoder.encode(newpassword));
        this.userRepository.save(user);
    }

    public void changeSellerPassword(String name, String newpassword) {
        Seller seller = this.sellerRepository
                .findByEmail(name)
                .orElseThrow(() -> new RuntimeException("Seller not Found"));
        seller.setPassword(passwordEncoder.encode(newpassword));
        this.sellerRepository.save(seller);

    }

}