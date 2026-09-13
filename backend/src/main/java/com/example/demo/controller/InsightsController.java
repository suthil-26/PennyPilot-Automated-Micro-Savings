package com.example.demo.controller;

import com.example.demo.model.BankAccount;
import com.example.demo.service.BankAccountService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/insights")
@CrossOrigin(origins = "http://localhost:3000")
public class InsightsController {

    @Autowired
    private BankAccountService bankAccountService;

    @GetMapping("/dashboard")
    public ResponseEntity<Map<String, Object>> getDashboard() {
        final String currentUserEmail;
        String tempEmail = "";
        try {
            if (SecurityContextHolder.getContext().getAuthentication() != null) {
                tempEmail = SecurityContextHolder.getContext().getAuthentication().getName();
            }
        } catch (Exception ignored) {
        }
        currentUserEmail = tempEmail;

        List<BankAccount> allAccounts = bankAccountService.getAllBankAccounts();

        // Filter accounts strictly by the logged-in user's email
        List<BankAccount> userAccounts = allAccounts.stream()
                .filter(acc -> acc.getUser() != null && 
                        currentUserEmail.equalsIgnoreCase(acc.getUser().getEmail()))
                .collect(Collectors.toList());

        double totalLiquidity = userAccounts.stream()
                .mapToDouble(acc -> acc.getBalance() != null ? acc.getBalance() : 0.0)
                .sum();

        Map<String, Object> response = new HashMap<>();
        response.put("totalLiquidity", totalLiquidity);
        response.put("dailySavingsVelocity", totalLiquidity > 0 ? 12.50 : 0.0);
        response.put("totalBalance", totalLiquidity);
        response.put("totalSavings", totalLiquidity);
        response.put("totalGoals", userAccounts.isEmpty() ? 0 : 3);
        response.put("totalTransfers", userAccounts.size() * 2);

        return ResponseEntity.ok(response);
    }
}