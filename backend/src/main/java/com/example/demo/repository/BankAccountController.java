package com.example.demo.controller;

import com.example.demo.dto.BankAccountDTO;
import com.example.demo.model.BankAccount;
import com.example.demo.model.User;
import com.example.demo.repository.BankAccountRepository;
import com.example.demo.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bank-accounts")
public class BankAccountController {

    @Autowired
    private BankAccountRepository bankAccountRepository;

    @Autowired
    private UserRepository userRepository;

    @PostMapping
    public BankAccount create(@RequestBody BankAccountDTO dto, Authentication authentication) {
        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        BankAccount account = new BankAccount(
                dto.getBankName(),
                dto.getAccountHolder(),
                dto.getAccountNumber(),
                dto.getAccountType(),
                dto.getBalance(),
                user
        );

        return bankAccountRepository.save(account);
    }

    @GetMapping
    public List<BankAccount> getAll(Authentication authentication) {
        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        return bankAccountRepository.findByUser(user);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        bankAccountRepository.deleteById(id);
    }
}