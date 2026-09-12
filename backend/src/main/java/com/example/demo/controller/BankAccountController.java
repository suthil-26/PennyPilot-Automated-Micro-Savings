package com.example.demo.controller;

import com.example.demo.dto.BankAccountDTO;
import com.example.demo.model.BankAccount;
import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import com.example.demo.security.JwtUtil;
import com.example.demo.service.BankAccountService;

import jakarta.servlet.http.HttpServletRequest;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.context.request.RequestAttributes;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/bank-accounts")
@CrossOrigin(origins = "http://localhost:3000")
public class BankAccountController {

    @Autowired
    private BankAccountService bankAccountService;

    @Autowired(required = false)
    private UserRepository userRepository;

    @Autowired(required = false)
    private JwtUtil jwtUtil;

    @PostMapping
    public ResponseEntity<BankAccount> create(
            @RequestBody BankAccountDTO dto,
            Authentication authentication) {

        BankAccount account = new BankAccount();
        account.setBankName(dto.getBankName());

        String holder = dto.getAccountHolder();
        if (holder == null || holder.isBlank()) {
            holder = dto.getAccountHolderName();
        }
        account.setAccountHolder(holder);

        account.setAccountNumber(dto.getAccountNumber());
        account.setAccountType(dto.getAccountType());
        account.setBalance(dto.getBalance() == null ? 0.0 : dto.getBalance());
        account.setUser(resolveUser(authentication, dto));

        BankAccount saved = bankAccountService.createBankAccount(account);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @PutMapping("/{id}")
    public ResponseEntity<BankAccount> update(
            @PathVariable Long id,
            @RequestBody BankAccountDTO dto,
            Authentication authentication) {

        List<BankAccount> allAccounts = bankAccountService.getAllBankAccounts();
        BankAccount existingAccount = allAccounts.stream()
                .filter(acc -> acc.getId().equals(id))
                .findFirst()
                .orElseThrow(() -> new RuntimeException("Bank Account not found with id: " + id));

        existingAccount.setBankName(dto.getBankName());

        String holder = dto.getAccountHolder();
        if (holder == null || holder.isBlank()) {
            holder = dto.getAccountHolderName();
        }
        if (holder != null && !holder.isBlank()) {
            existingAccount.setAccountHolder(holder);
        }

        existingAccount.setAccountNumber(dto.getAccountNumber());
        existingAccount.setAccountType(dto.getAccountType());
        if (dto.getBalance() != null) {
            existingAccount.setBalance(dto.getBalance());
        }

        if (dto.getUserId() != null && userRepository != null) {
            userRepository.findById(dto.getUserId()).ifPresent(existingAccount::setUser);
        }

        BankAccount updated = bankAccountService.createBankAccount(existingAccount);
        return ResponseEntity.ok(updated);
    }

    @GetMapping
    public ResponseEntity<List<Map<String, Object>>> getAll(Authentication authentication) {
        User currentUser = resolveUser(authentication, null);
        
        boolean isAdmin = false;
        if (authentication != null && authentication.getAuthorities() != null) {
            isAdmin = authentication.getAuthorities().stream()
                    .anyMatch(a -> a.getAuthority().toUpperCase().contains("ADMIN"));
        }
        if (!isAdmin && currentUser != null && "ADMIN".equalsIgnoreCase(currentUser.getRole())) {
            isAdmin = true;
        }
        if (!isAdmin && currentUser != null && currentUser.getEmail() != null && currentUser.getEmail().toLowerCase().contains("admin")) {
            isAdmin = true;
        }

        List<BankAccount> allAccounts = bankAccountService.getAllBankAccounts();
        List<BankAccount> targetAccounts;

        if (isAdmin) {
            targetAccounts = allAccounts;
        } else if (currentUser != null && currentUser.getEmail() != null) {
            targetAccounts = allAccounts.stream()
                .filter(acc -> acc.getUser() != null 
                    && acc.getUser().getEmail() != null 
                    && acc.getUser().getEmail().equalsIgnoreCase(currentUser.getEmail()))
                .toList();
        } else {
            targetAccounts = List.of();
        }

        // Map safely to Maps to avoid any Jackson circular entity recursion errors
        List<Map<String, Object>> safeResponse = targetAccounts.stream().map(acc -> {
            Map<String, Object> map = new HashMap<>();
            map.put("id", acc.getId());
            map.put("bankName", acc.getBankName());
            map.put("accountHolder", acc.getAccountHolder());
            map.put("accountNumber", acc.getAccountNumber());
            map.put("accountType", acc.getAccountType());
            map.put("balance", acc.getBalance());
            if (acc.getUser() != null) {
                map.put("userId", acc.getUser().getId());
                map.put("userEmail", acc.getUser().getEmail());
            }
            return map;
        }).collect(Collectors.toList());

        return ResponseEntity.ok(safeResponse);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(@PathVariable Long id) {
        bankAccountService.deleteBankAccount(id);
        return ResponseEntity.ok("BankAccount deleted successfully.");
    }

    private User resolveUser(Authentication authentication, BankAccountDTO dto) {
        String email = null;

        if (authentication != null
                && authentication.getName() != null
                && !authentication.getName().isBlank()) {
            email = authentication.getName();
        }

        if ((email == null || email.isBlank())) {
            HttpServletRequest request = currentRequest();
            if (request != null) {
                String authHeader = request.getHeader("Authorization");
                if (authHeader != null && authHeader.startsWith("Bearer ")) {
                    String token = authHeader.substring(7);
                    if (jwtUtil != null) {
                        try {
                            email = jwtUtil.extractUsername(token);
                        } catch (Exception ignored) {
                        }
                    }
                }
            }
        }

        if ((email == null || email.isBlank())
                && dto != null
                && dto.getUserId() != null
                && userRepository != null) {
            Optional<User> byId = userRepository.findById(dto.getUserId());
            if (byId.isPresent()) {
                return byId.get();
            }
        }

        if (email == null || email.isBlank()) {
            email = "unknown@example.com";
        }

        if (userRepository != null) {
            Optional<User> existing = userRepository.findByEmail(email);
            if (existing.isEmpty()) {
                for (User u : userRepository.findAll()) {
                    if (u.getEmail() != null && u.getEmail().equalsIgnoreCase(email)) {
                        existing = Optional.of(u);
                        break;
                    }
                }
            }

            if (existing.isPresent()) {
                return existing.get();
            }

            User newUser = new User();
            newUser.setEmail(email);
            newUser.setPassword("N/A");
            newUser.setRole("USER");
            return userRepository.save(newUser);
        }

        User fallback = new User();
        fallback.setEmail(email);
        fallback.setPassword("N/A");
        fallback.setRole("USER");
        return fallback;
    }

    private HttpServletRequest currentRequest() {
        RequestAttributes attributes = RequestContextHolder.getRequestAttributes();
        if (attributes instanceof ServletRequestAttributes servletRequestAttributes) {
            return servletRequestAttributes.getRequest();
        }
        return null;
    }
}