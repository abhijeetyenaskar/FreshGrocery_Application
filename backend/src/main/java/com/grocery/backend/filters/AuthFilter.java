package com.grocery.backend.filters;

import java.io.IOException;
import java.util.List;
import java.util.Map;
import java.util.function.Function;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.security.web.util.matcher.AntPathRequestMatcher;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.grocery.backend.utilities.JWTUtilities;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class AuthFilter extends OncePerRequestFilter {

    private final JWTUtilities utilities;
    private final UserDetailsService userDetailsService;
    private final UserDetailsService sellerDetailsService;

    private final Map<String, Function<String, UserDetails>> fetchUserDetails;

    public AuthFilter(JWTUtilities utilities, UserDetailsService userDetailsService,
            UserDetailsService sellerDetailsService) {
        this.utilities = utilities;
        this.userDetailsService = userDetailsService;
        this.sellerDetailsService = sellerDetailsService;
        this.fetchUserDetails = Map.of("SELLER", this.sellerDetailsService::loadUserByUsername, "USER",
                this.userDetailsService::loadUserByUsername);
    }

    private UserDetails getUserDetails(List<String> emailAndRole) {
        Function<String, UserDetails> function = fetchUserDetails.get(emailAndRole.get(1));
        return function.apply(emailAndRole.get(0));
    }

    @SuppressWarnings("null")
    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {
        try {
            String token = utilities.extractToken(request);

            if (token == null) {
                this.sendErrorResponse(response, HttpStatus.UNAUTHORIZED, "Credentials Missing.");
                return;
            }

            try {

                List<String> emailAndRole = utilities.extractEmailAndRole(token);

                if (emailAndRole.get(0) != null && SecurityContextHolder.getContext().getAuthentication() == null) {
                    UserDetails authDetails = this.getUserDetails(emailAndRole);
                    if (!this.utilities.validateJWTToken(token, authDetails.getUsername())) {
                        throw new Exception("Unauthenticated Access");
                    }
                    UsernamePasswordAuthenticationToken upat = new UsernamePasswordAuthenticationToken(
                            authDetails,
                            null, authDetails.getAuthorities());
                    upat.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                    SecurityContextHolder.getContext().setAuthentication(upat);
                } else {
                    throw new Exception("Credentials Required Missing.");
                }
            } catch (Exception e) {
                this.sendErrorResponse(response, HttpStatus.UNAUTHORIZED, e.getLocalizedMessage());
                return;
            }
            filterChain.doFilter(request, response);
        } catch (Throwable e) {
            this.sendErrorResponse(response, HttpStatus.INTERNAL_SERVER_ERROR, "Internal Server Error.");
        }
    }

    private record GroceryErrorApiResponse(int status, String error, String message, long timestamp) {
    }

    private void sendErrorResponse(HttpServletResponse response, HttpStatus status, String message) throws IOException {
        response.setStatus(status.value());
        response.setContentType(MediaType.APPLICATION_JSON_VALUE);
        new ObjectMapper().writeValue(response.getOutputStream(), new GroceryErrorApiResponse(status.value(),
                status.getReasonPhrase(), message, System.currentTimeMillis()));
    }

    @Override
    protected boolean shouldNotFilter(@SuppressWarnings("null") HttpServletRequest request) throws ServletException {
        List<String> sarra = List.of("/api/auth/**", "/api/public/**","/api/app/sse/**");
        return sarra.stream().anyMatch(url -> new AntPathRequestMatcher(url).matches(request));
    }

}
