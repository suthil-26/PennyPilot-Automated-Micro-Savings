package com.example.demo.security;

import org.springframework.stereotype.Component;

@Component
public class JwtUtil {

    public String generateToken(String email) {
        return "dummy-token";
    }

    public String extractUsername(String token) {
        return "user";
    }

    public boolean validateToken(String token) {
        return true;
    }
}