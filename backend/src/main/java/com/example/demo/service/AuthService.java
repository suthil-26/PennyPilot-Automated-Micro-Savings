package com.example.demo.service;

import com.example.demo.dto.AuthDTO;
import com.example.demo.dto.RegisterRequest;

public interface AuthService {

    String register(RegisterRequest request);

    String login(AuthDTO request);

}