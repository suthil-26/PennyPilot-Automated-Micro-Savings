package com.example.demo.service.impl;

import com.example.demo.dto.AuthDTO;
import com.example.demo.dto.RegisterRequest;
import com.example.demo.entity.User;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthServiceImpl implements AuthService {

    @Autowired
    private UserRepository repository;

    @Autowired
    private PasswordEncoder encoder;

    @Override
    public String register(RegisterRequest request) {

        User user = new User();

        user.setEmail(request.getEmail());
        user.setPassword(encoder.encode(request.getPassword()));
        user.setRole(request.getRole());

        repository.save(user);

        return "User Registered Successfully";
    }

    @Override
    public String login(AuthDTO request) {

        User user = repository.findByEmail(request.getEmail()).orElse(null);

        if(user == null)
            return "User Not Found";

        if(!encoder.matches(request.getPassword(), user.getPassword()))
            return "Invalid Password";

        return "Login Successful";
    }
}