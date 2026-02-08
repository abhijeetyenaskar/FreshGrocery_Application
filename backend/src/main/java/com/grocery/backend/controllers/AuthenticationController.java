package com.grocery.backend.controllers;

import java.util.HashMap;
import java.util.Map;

import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.grocery.backend.dtos.requests.LoginRequest;
import com.grocery.backend.dtos.requests.SignupRequest;
import com.grocery.backend.methodreferences.AuthenticationMethodReference;
import com.grocery.backend.models.BaseUser;
import com.grocery.backend.records.AuthenticatorResponse;
import com.grocery.backend.services.authservice.AuthService;
import com.grocery.backend.services.passwordservice.PasswordResetService;

import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("api")
@RequiredArgsConstructor
public class AuthenticationController {

    private final AuthService authService;
    private final AuthenticationMethodReference authenticationMethodReference;
    private final PasswordResetService passwordResetService;

    private ResponseEntity<?> sendWarnings(BindingResult bindingResult) {
        Map<String, String> errors = new HashMap<>();
        bindingResult.getFieldErrors().forEach(error -> {
            errors.put(error.getField(), error.getDefaultMessage());
        });
        return ResponseEntity.ok()
                .body(errors.values().stream().sorted().toList());
    }

    @PostMapping("/auth/user-signup")
    public ResponseEntity<?> registerUser(@RequestBody @Valid SignupRequest grocerySignup,
            BindingResult bindingResult) {
        if (bindingResult.hasErrors()) {
            this.sendWarnings(bindingResult);
        }

        this.authService.signUp(grocerySignup, "USER", authenticationMethodReference::signup);
        return ResponseEntity.ok().body("Successfully Signed Up!");
    }

    @PostMapping("/auth/seller-signup")
    public ResponseEntity<?> registerSeller(@RequestBody @Valid SignupRequest grocerySignup,
            BindingResult bindingResult) {
        if (bindingResult.hasErrors()) {
            this.sendWarnings(bindingResult);
        }
        BaseUser signUp = this.authService.signUp(grocerySignup, "SELLER", this.authenticationMethodReference::signup);
        return ResponseEntity.ok().body(signUp.getName() + ", You successfully Registered.");
    }

    @PostMapping("/auth/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequest userLogin,
            BindingResult bindingResult,
            HttpServletResponse response) {
        try {
            if (bindingResult.hasErrors()) {
                this.sendWarnings(bindingResult);
            }
            AuthenticatorResponse authenticatorResponse = this.authService.authenticator(userLogin,
                    this.authenticationMethodReference::authenticate);
            response.addHeader(HttpHeaders.SET_COOKIE, authenticatorResponse.cookie().toString());
            return ResponseEntity.ok()
                    .body(authenticatorResponse.info());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid Username or Password!!");
        }
    }

    @PostMapping("/auth/forgot-password")
    public ResponseEntity<?> forgotPassword(@RequestBody Map<String, String> req) {
        passwordResetService.sendResetLink(req.get("email"));
        return ResponseEntity.ok("If email exists, reset link sent");
    }

    private record ResetPasswordRequest(String token, String newPassword) {
    }

    @PostMapping("/auth/reset-password")
    public ResponseEntity<?> resetPassword(@RequestBody ResetPasswordRequest req) {
        passwordResetService.resetPassword(req.token(), req.newPassword());
        return ResponseEntity.ok("Password reset successful");
    }

    private record ChangePasswordRequest(String currentpassword, String newpassword, String repassword) {
    }

    @PostMapping("/app/protected/change-password")
    public ResponseEntity<?> changePassword(@RequestBody ChangePasswordRequest req) {

        if (!req.newpassword().equals(req.repassword())) {
            return ResponseEntity.badRequest().body("New Password Mismatched!!");
        }

        authService.changePassword(req.newpassword());
        return ResponseEntity.ok("Password Changed successful");
    }

    @GetMapping("/app/protected/validate")
    public ResponseEntity<?> validation() {
        try {
            return ResponseEntity.ok().body(this.authService.validateAuth());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Validation Failed!!");
        }
    }

    @GetMapping("/app/protected/logout")
    public ResponseEntity<?> authenticatedLogout(HttpServletResponse servletResponse) {
        servletResponse.addHeader(HttpHeaders.SET_COOKIE,
                this.authService.authenticatedLogout(this.authenticationMethodReference::authLogout));
        return ResponseEntity.ok().body("Logout Successfully");

    }

}