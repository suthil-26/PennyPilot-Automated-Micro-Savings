package com.example.demo.controller;

import com.example.demo.dto.BankAccountDTO;
import com.example.demo.model.BankAccount;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bank-accounts")
public interface BankAccountController {

    @PostMapping
    BankAccount create(@RequestBody BankAccountDTO dto, Authentication authentication);

    @GetMapping
    List<BankAccount> getAll(Authentication authentication);

    @DeleteMapping("/{id}")
    void delete(@PathVariable Long id);

    // Existing methods
    List<BankAccount> getAllBankAccounts();

    BankAccount getBankAccountById(Long id);

    BankAccount createBankAccount(BankAccount bankAccount);

    BankAccount updateBankAccount(Long id, BankAccount bankAccount);

    void deleteBankAccount(Long id);
}