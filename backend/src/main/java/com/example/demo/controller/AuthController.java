package com.example.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.model.User;
import com.example.demo.service.AuthService;

@RestController
public class AuthController {
@Autowired
private AuthService as;
@GetMapping("/get")
public List<User> getUser(){
    return as.getUser(@RequestBody User u){
        return as.getUser(u);
    }

}
}
