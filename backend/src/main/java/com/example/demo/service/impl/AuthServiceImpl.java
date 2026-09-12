// package com.example.demo.service.impl;

// import java.util.Collections;
// import java.util.Optional;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.security.core.authority.SimpleGrantedAuthority;
// import org.springframework.security.crypto.password.PasswordEncoder;
// import org.springframework.stereotype.Service;

// import com.example.demo.dto.AuthDTO;
// import com.example.demo.dto.RegisterRequest;
// import com.example.demo.model.User;
// import com.example.demo.repository.UserRepository;
// import com.example.demo.security.JwtUtil;
// import com.example.demo.service.AuthService;

// @Service
// public class AuthServiceImpl implements AuthService {

//     @Autowired
//     private UserRepository userRepository;

//     @Autowired
//     private PasswordEncoder passwordEncoder;

//     @Autowired
//     private JwtUtil jwtUtil;
    

//     @Override
//     public String register(RegisterRequest request) {

//         Optional<User> existingUser = userRepository.findByEmail(request.getEmail());

//         if (existingUser.isPresent()) {
//             return "Email already exists";
//         }

//         User user = new User();
//         user.setEmail(request.getEmail());
//         user.setPassword(passwordEncoder.encode(request.getPassword()));

//         // Accept the role sent by the client
//         user.setRole(request.getRole());

//         userRepository.save(user);

//         return "User registered successfully";
//     }

//     @Override
//     public String login(AuthDTO request) {

//         Optional<User> optionalUser = userRepository.findByEmail(request.getEmail());

//         if (optionalUser.isEmpty()) {
//             return "Invalid credentials";
//         }

//         User user = optionalUser.get();

//         if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
//             return "Invalid credentials";
//         }

//         org.springframework.security.core.userdetails.User userDetails =
//                 new org.springframework.security.core.userdetails.User(
//                         user.getEmail(),
//                         user.getPassword(),
//                         Collections.singletonList(
//                                 new SimpleGrantedAuthority(user.getRole())
//                         )
//                 );

//         return jwtUtil.generateToken(userDetails);
//     }
    
// }
package com.example.demo.service.impl;

import java.util.Collections;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.demo.dto.AuthDTO;
import com.example.demo.dto.RegisterRequest;
import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import com.example.demo.security.JwtUtil;
import com.example.demo.service.AuthService;

@Service
public class AuthServiceImpl implements AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    @Override
    public String register(RegisterRequest request) {
        Optional<User> existingUser = userRepository.findByEmail(request.getEmail());

        if (existingUser.isPresent()) {
            return "Email already exists";
        }

        User user = new User();
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        
        // SECURITY HARDENING FIX: 
        // Always force public signups to be a standard "USER". 
        // This completely ignores any malicious or tampered role parameter from the request.
        user.setRole("USER");

        userRepository.save(user);

        return "User registered successfully";
    }

    @Override
    public String login(AuthDTO request) {
        Optional<User> optionalUser = userRepository.findByEmail(request.getEmail());

        if (optionalUser.isEmpty()) {
            return "Please register first";
        }

        User user = optionalUser.get();

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            return "Invalid credentials";
        }

        org.springframework.security.core.userdetails.User userDetails =
                new org.springframework.security.core.userdetails.User(
                        user.getEmail(),
                        user.getPassword(),
                        Collections.singletonList(
                                new SimpleGrantedAuthority(user.getRole())
                        )
                );

        return jwtUtil.generateToken(userDetails);
    }
}