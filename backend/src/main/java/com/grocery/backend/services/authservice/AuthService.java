package com.grocery.backend.services.authservice;

import java.util.function.BiFunction;
import java.util.function.Function;
import java.util.function.Supplier;

import org.springframework.security.core.AuthenticationException;
import org.springframework.stereotype.Service;

import com.grocery.backend.dtos.requests.LoginRequest;
import com.grocery.backend.dtos.requests.SignupRequest;
import com.grocery.backend.models.BaseUser;
import com.grocery.backend.records.AuthenticatedContextHolder;
import com.grocery.backend.records.AuthenticatorResponse;

@Service
public interface AuthService {

        public BaseUser signUp(SignupRequest signup, String role,
                        BiFunction<SignupRequest, String, BaseUser> signupFunction);

        public AuthenticatorResponse authenticator(LoginRequest data,
                        Function<LoginRequest, AuthenticatorResponse> authenticationFunction)
                        throws AuthenticationException;

        public AuthenticatedContextHolder validateAuth();

        public String authenticatedLogout(Supplier<String> authLogout);

        public AuthenticatedContextHolder authenticatedUserInfo();

        public void changePassword(String newpassword);

}
