package com.example.demo.controller;

import com.example.demo.dto.BankAccountDTO;
import com.example.demo.model.BankAccount;
import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.BankAccountService;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/bank-accounts")
public class BankAccountController {

    @Autowired
    private BankAccountService bankAccountService;

    @Autowired
    private UserRepository userRepository;

    @PostMapping
    public ResponseEntity<BankAccount> create(@RequestBody BankAccountDTO dto) {

        User user = userRepository.findById(dto.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        BankAccount account = new BankAccount();

        account.setBankName(dto.getBankName());
        account.setAccountHolder(dto.getAccountHolder());
        account.setAccountNumber(dto.getAccountNumber());
        account.setAccountType(dto.getAccountType());
        account.setBalance(dto.getBalance());
        account.setUser(user);

        BankAccount saved = bankAccountService.createBankAccount(account);

        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @GetMapping
    public ResponseEntity<List<BankAccount>> getAll() {
        return ResponseEntity.ok(bankAccountService.getAllBankAccounts());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(@PathVariable Long id) {

        bankAccountService.deleteBankAccount(id);

        return ResponseEntity.ok("BankAccount deleted successfully.");
    }
}