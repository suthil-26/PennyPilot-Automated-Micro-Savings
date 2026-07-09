package com.example.demo.controller;

import com.example.demo.dto.BankAccountDTO;
import com.example.demo.model.BankAccount;
import com.example.demo.service.BankAccountService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bank-accounts")
public class BankAccountController {

    @Autowired
    private BankAccountService bankAccountService;

    public BankAccountController() {
    }

    @GetMapping
    public ResponseEntity<List<BankAccount>> getAll(Authentication authentication) {
        return ResponseEntity.ok(bankAccountService.getAllBankAccounts());
    }

    @PostMapping
    public ResponseEntity<BankAccount> create(
            @RequestBody BankAccountDTO dto,
            Authentication authentication) {

        BankAccount account = new BankAccount();

        account.setBankName(dto.getBankName());
        account.setAccountHolder(dto.getAccountHolder());
        account.setAccountNumber(dto.getAccountNumber());
        account.setAccountType(dto.getAccountType());
        account.setBalance(dto.getBalance());
        account.setUser(dto.getUser());

        BankAccount saved = bankAccountService.createBankAccount(account);

        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(@PathVariable Long id) {

        bankAccountService.deleteBankAccount(id);

        return ResponseEntity.ok("Bank account deleted successfully.");
    }
}