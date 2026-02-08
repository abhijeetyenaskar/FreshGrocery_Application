package com.grocery.backend.services.authservice;

import java.util.Map;
import java.util.function.BiConsumer;
import java.util.function.BiFunction;
import java.util.function.Function;
import java.util.function.Supplier;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.grocery.backend.dtos.requests.LoginRequest;
import com.grocery.backend.dtos.requests.SignupRequest;
import com.grocery.backend.methodreferences.AuthenticationMethodReference;
import com.grocery.backend.models.BaseUser;
import com.grocery.backend.records.AuthenticatedContextHolder;
import com.grocery.backend.records.AuthenticatorResponse;

@Service
public class AuthServiceImpl implements AuthService {

    private final AuthenticationMethodReference authenticationMethodReference;
    private final Map<String, Supplier<AuthenticatedContextHolder>> suppliers;
    private final Map<String, BiConsumer<String, String>> changePasswordConsumers;

    public AuthServiceImpl(AuthenticationMethodReference authenticationMethodReference) {
        this.authenticationMethodReference = authenticationMethodReference;
        suppliers = Map.of("USER",
                this.authenticationMethodReference::findUser, "SELLER", this.authenticationMethodReference::findSeller,
                "validator", this.authenticationMethodReference::authValidation);
        changePasswordConsumers = Map.of("USER",
                this.authenticationMethodReference::changeUserPassword, "SELLER",
                this.authenticationMethodReference::changeSellerPassword);

    }

    @Override
    public BaseUser signUp(SignupRequest signup, String role,
            BiFunction<SignupRequest, String, BaseUser> signupFunction) {
        return signupFunction.apply(signup, role);
    }

    @Override
    public AuthenticatorResponse authenticator(LoginRequest data,
            Function<LoginRequest, AuthenticatorResponse> authenticationFunction)
            throws AuthenticationException {
        return authenticationFunction.apply(data);
    }

    @Override
    public AuthenticatedContextHolder validateAuth() {
        return suppliers.get("validator").get();
    }

    @Override
    public String authenticatedLogout(Supplier<String> authLogout) {
        return authLogout.get();
    }

    @Override
    public AuthenticatedContextHolder authenticatedUserInfo() {
        return suppliers
                .get(SecurityContextHolder.getContext().getAuthentication().getAuthorities().stream().findFirst().get()
                        .getAuthority())
                .get();

    }

    @Override
    public void changePassword(String newpassword) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String role = authentication.getAuthorities().stream().findFirst().get().getAuthority();
        this.changePasswordConsumers.get(role).accept(authentication.getName(), newpassword);
    }

}
