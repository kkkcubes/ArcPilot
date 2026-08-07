package com.arcpilot.arcpilot_backend.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.util.Date;

@Service
public class JwtService {

    private static final String SECRET =
            "arcpilot-super-secret-key-for-development-change-this-in-production-123456";

    private final SecretKey key =
            Keys.hmacShaKeyFor(SECRET.getBytes());

    private static final long EXPIRATION =
            1000L * 60 * 60 * 24;

    public String generateToken(String email) {

        Date now = new Date();

        Date expiry = new Date(
                now.getTime() + EXPIRATION
        );

        return Jwts.builder()
                .subject(email)
                .issuedAt(now)
                .expiration(expiry)
                .signWith(key)
                .compact();
    }

    public String extractEmail(String token) {

        Claims claims = Jwts.parser()
                .verifyWith(key)
                .build()
                .parseSignedClaims(token)
                .getPayload();

        return claims.getSubject();
    }

    public boolean isValid(String token) {

        try {

            extractEmail(token);

            return true;

        } catch (Exception e) {

            return false;

        }

    }

}