package com.example.demo.controller;

import com.example.demo.model.BankAccount;
import com.example.demo.service.BankAccountService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/insights")
@CrossOrigin(origins = "http://localhost:3000")
public class InsightsController {

    @Autowired
    private BankAccountService bankAccountService;

    @GetMapping("/dashboard")
    public ResponseEntity<Map<String, Object>> getDashboard() {
        List<BankAccount> accounts = bankAccountService.getAllBankAccounts();
        double totalLiquidity = accounts.stream()
                .mapToDouble(acc -> acc.getBalance() != null ? acc.getBalance() : 0.0)
                .sum();

        Map<String, Object> response = new HashMap<>();
        response.put("totalLiquidity", totalLiquidity);
        response.put("dailySavingsVelocity", 12.50);
        response.put("totalBalance", totalLiquidity);
        response.put("totalSavings", 12000.0);
        response.put("totalGoals", 3);
        response.put("totalTransfers", 15);

        return ResponseEntity.ok(response);
    }
}