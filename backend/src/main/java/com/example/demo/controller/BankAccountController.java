package com.example.demo.controller;

import com.example.demo.dto.BankAccountDTO;
import com.example.demo.model.BankAccount;
import com.example.demo.service.BankAccountService;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/bankaccounts")
public class BankAccountController {

    @Autowired
    private BankAccountService bankAccountService;

    @PostMapping
    public ResponseEntity<BankAccount> create(
            @RequestBody BankAccountDTO dto,
            Authentication authentication) {

        return ResponseEntity.ok(bankAccountService.create(dto, authentication));
    }

    @GetMapping
    public ResponseEntity<List<BankAccount>> getAll(
            Authentication authentication) {

        return ResponseEntity.ok(bankAccountService.getAll(authentication));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {

        bankAccountService.delete(id);

        return ResponseEntity.ok().build();
    }
}