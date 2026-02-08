package com.grocery.backend.utilities;

import java.util.Arrays;
import java.util.Date;
import java.util.List;
import java.util.function.Function;

import javax.crypto.SecretKey;

import org.springframework.stereotype.Service;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;

@Service
public class JWTUtilities {

    private final String SECRET_KEY = "SDSLJSXCVXNVSDFOASHWERWERWOEUROWIENCNX4239492342B34JH23JBJBSHBSDSDJV";

    private SecretKey generateSecreteKey() {
        return Keys.hmacShaKeyFor(SECRET_KEY.getBytes());
    }

    public String extractToken(HttpServletRequest request) {
        try {
            Cookie[] cookies = request.getCookies();
            if (cookies == null) {
                return null;
            }
            return Arrays.stream(cookies)
                    .filter(cookie -> {
                        return "token".equals(cookie.getName());
                    }).findFirst().map(cookie -> {
                        return cookie.getValue();
                    }).orElse(null);

        } catch (Exception e) {
            return null;
        }
    }

    public String generateJWTToken(String username, String role) {

        Claims claims = Jwts.claims();
        claims.put("role", role);

        return Jwts.builder().setIssuedAt(new Date()).setClaims(claims)
                .setExpiration(new Date(System.currentTimeMillis() + 86400000)).setIssuer("FoodBack")
                .signWith(generateSecreteKey(), SignatureAlgorithm.HS256).setSubject(username).compact();
    }

    public String getEmailFromJWTToken(String token) {
        return this.getClaimFromJWTToken(token, Claims::getSubject);
    }

    public boolean isJwtTokenExpired(String token) {
        return this.getExpirationDateJwtToken(token).before(new Date());
    }

    private Date getExpirationDateJwtToken(String token) {
        return this.getClaimFromJWTToken(token, Claims::getExpiration);
    }

    public boolean validateJWTToken(String token, String authenticateUserEmail) {
        return (getEmailFromJWTToken(token).equals(authenticateUserEmail) && !isJwtTokenExpired(token));
    }

    public boolean validate(String token) {
        try {
            Jwts.parserBuilder().setSigningKey(generateSecreteKey()).build().parseClaimsJws(token);
            return true;
        } catch (ExpiredJwtException e) {
            return false;
        } catch (JwtException | IllegalArgumentException e) {
            return false;
        }
    }

    public List<String> extractEmailAndRole(String token) throws Exception {
        try {
            String username = this.getEmailFromJWTToken(token);
            String role = this.getAllClaims(token).get("role", String.class);
            return List.of(username, role);
        } catch (Exception e) {
            throw new Exception("Credentials Token Expired");
        }
    }

    private <T> T getClaimFromJWTToken(String token, Function<Claims, T> resolver) {
        return resolver.apply(this.getAllClaims(token));
    }

    // claims
    private Claims getAllClaims(String token) {

        return Jwts.parserBuilder().setSigningKey(generateSecreteKey()).build().parseClaimsJws(token).getBody();

    }

}
