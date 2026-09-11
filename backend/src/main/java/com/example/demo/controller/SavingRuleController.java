// package com.example.demo.controller;

// import com.example.demo.dto.SavingRuleDTO;
// import com.example.demo.model.SavingRule;
// import com.example.demo.model.User;
// import com.example.demo.repository.UserRepository;
// import com.example.demo.security.JwtUtil;
// import com.example.demo.service.SavingRuleService;

// import jakarta.servlet.http.HttpServletRequest;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.http.HttpStatus;
// import org.springframework.http.ResponseEntity;
// import org.springframework.security.core.Authentication;
// import org.springframework.web.bind.annotation.*;
// import org.springframework.web.context.request.RequestAttributes;
// import org.springframework.web.context.request.RequestContextHolder;
// import org.springframework.web.context.request.ServletRequestAttributes;

// import java.util.List;
// import java.util.Optional;

// @RestController
// @RequestMapping("/api/saving-rules")
// @CrossOrigin(origins = "http://localhost:3000")
// public class SavingRuleController {

//     @Autowired
//     private SavingRuleService savingRuleService;

//     @Autowired(required = false)
//     private UserRepository userRepository;

//     @Autowired(required = false)
//     private JwtUtil jwtUtil;

//     @PostMapping
//     public ResponseEntity<SavingRule> create(
//             @RequestBody SavingRuleDTO dto,
//             Authentication authentication) {

//         SavingRule savingRule = new SavingRule();
//         savingRule.setRuleName(dto.getRuleName());
//         savingRule.setRuleType(dto.getRuleType());
//         savingRule.setMatchPercentage(dto.getMatchPercentage());
//         savingRule.setActive(dto.getActive() == null ? Boolean.TRUE : dto.getActive());
//         savingRule.setUser(resolveUser(authentication, dto));

//         SavingRule saved = savingRuleService.save(savingRule);
//         return ResponseEntity.status(HttpStatus.CREATED).body(saved);
//     }

//     @GetMapping
//     public ResponseEntity<List<SavingRule>> getAll(Authentication authentication) {
//         return ResponseEntity.ok(savingRuleService.getAll());
//     }

//     @GetMapping("/{id}")
//     public ResponseEntity<SavingRule> getById(@PathVariable Long id) {
//         return savingRuleService.getById(id)
//                 .map(ResponseEntity::ok)
//                 .orElse(ResponseEntity.notFound().build());
//     }

//     @PutMapping("/{id}")
//     public ResponseEntity<SavingRule> update(
//             @PathVariable Long id,
//             @RequestBody SavingRule savingRule) {

//         return ResponseEntity.ok(savingRuleService.update(id, savingRule));
//     }

//     @DeleteMapping("/{id}")
//     public ResponseEntity<String> delete(@PathVariable Long id) {
//         savingRuleService.delete(id);
//         return ResponseEntity.ok("SavingRule deleted successfully.");
//     }

//     private User resolveUser(Authentication authentication, SavingRuleDTO dto) {
//         String email = null;

//         if (authentication != null
//                 && authentication.getName() != null
//                 && !authentication.getName().isBlank()) {
//             email = authentication.getName();
//         }

//         if ((email == null || email.isBlank())) {
//             HttpServletRequest request = currentRequest();
//             if (request != null) {
//                 String authHeader = request.getHeader("Authorization");
//                 if (authHeader != null && authHeader.startsWith("Bearer ")) {
//                     String token = authHeader.substring(7);
//                     if (jwtUtil != null) {
//                         try {
//                             email = jwtUtil.extractUsername(token);
//                         } catch (Exception ignored) {
//                         }
//                     }
//                 }
//             }
//         }

//         if ((email == null || email.isBlank()) && dto != null) {
//             if (dto.getUser() != null
//                     && dto.getUser().getEmail() != null
//                     && !dto.getUser().getEmail().isBlank()) {
//                 email = dto.getUser().getEmail();
//             }
//         }

//         if (userRepository != null && email != null && !email.isBlank()) {
//             Optional<User> existing = userRepository.findByEmail(email);
//             if (existing.isPresent()) {
//                 return existing.get();
//             }

//             User newUser = new User();
//             newUser.setEmail(email);
//             newUser.setPassword("N/A");
//             newUser.setRole("USER");
//             return userRepository.save(newUser);
//         }

//         User fallback = new User();
//         fallback.setEmail(email != null && !email.isBlank() ? email : "unknown@example.com");
//         fallback.setPassword("N/A");
//         fallback.setRole("USER");
//         return fallback;
//     }

//     private HttpServletRequest currentRequest() {
//         RequestAttributes attributes = RequestContextHolder.getRequestAttributes();
//         if (attributes instanceof ServletRequestAttributes servletRequestAttributes) {
//             return servletRequestAttributes.getRequest();
//         }
//         return null;
//     }
// }
package com.example.demo.controller;

import com.example.demo.dto.SavingRuleDTO;
import com.example.demo.model.SavingRule;
import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import com.example.demo.security.JwtUtil;
import com.example.demo.service.SavingRuleService;

import jakarta.servlet.http.HttpServletRequest;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.context.request.RequestAttributes;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/saving-rules")
@CrossOrigin(origins = "http://localhost:3000")
public class SavingRuleController {

    @Autowired
    private SavingRuleService savingRuleService;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping
    public ResponseEntity<SavingRule> create(
            @RequestBody SavingRuleDTO dto,
            Authentication authentication) {

        User user = resolveUser(authentication, dto);

        SavingRule savingRule = new SavingRule();
        savingRule.setRuleName(dto.getRuleName());
        savingRule.setRuleType(dto.getRuleType());
        savingRule.setMatchPercentage(dto.getMatchPercentage() == null ? 0.0 : dto.getMatchPercentage());
        savingRule.setActive(dto.getActive() == null ? Boolean.TRUE : dto.getActive());
        savingRule.setUser(user);

        SavingRule saved = savingRuleService.save(savingRule);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @GetMapping
    public ResponseEntity<List<SavingRule>> getAll(Authentication authentication) {
        return ResponseEntity.ok(savingRuleService.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<SavingRule> getById(@PathVariable Long id) {
        return savingRuleService.getById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<SavingRule> update(
            @PathVariable Long id,
            @RequestBody SavingRule savingRule) {
        return ResponseEntity.ok(savingRuleService.update(id, savingRule));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(@PathVariable Long id) {
        savingRuleService.delete(id);
        return ResponseEntity.ok("SavingRule deleted successfully.");
    }

    private User resolveUser(Authentication authentication, SavingRuleDTO dto) {
        String email = null;

        if (authentication != null && authentication.getName() != null && !authentication.getName().isBlank()) {
            email = authentication.getName();
        }

        if (email == null || email.isBlank()) {
            HttpServletRequest request = currentRequest();
            if (request != null) {
                String authHeader = request.getHeader("Authorization");
                if (authHeader != null && authHeader.startsWith("Bearer ")) {
                    String token = authHeader.substring(7);
                    try {
                        email = jwtUtil.extractUsername(token);
                    } catch (Exception ignored) {
                    }
                }
            }
        }

        if ((email == null || email.isBlank()) && dto != null) {
            if (dto.getEmail() != null && !dto.getEmail().isBlank()) {
                email = dto.getEmail();
            } else if (dto.getUser() != null
                    && dto.getUser().getEmail() != null
                    && !dto.getUser().getEmail().isBlank()) {
                email = dto.getUser().getEmail();
            }
        }

        if (email == null || email.isBlank()) {
            email = "unknown@example.com";
        }

        Optional<User> existing = userRepository.findByEmail(email);
        if (existing.isPresent()) {
            return existing.get();
        }

        User newUser = new User();
        newUser.setEmail(email);
        newUser.setPassword("N/A");
        newUser.setRole("USER");
        return userRepository.save(newUser);
    }

    private HttpServletRequest currentRequest() {
        RequestAttributes attributes = RequestContextHolder.getRequestAttributes();
        if (attributes instanceof ServletRequestAttributes servletRequestAttributes) {
            return servletRequestAttributes.getRequest();
        }
        return null;
    }
}