// package com.example.demo.controller;

// import com.example.demo.dto.SavingGoalDTO;
// import com.example.demo.model.SavingGoal;
// import com.example.demo.service.SavingGoalService;
// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.http.HttpStatus;
// import org.springframework.http.ResponseEntity;
// import org.springframework.security.core.Authentication;
// import org.springframework.web.bind.annotation.*;


// import java.util.List;

// @RestController
// @RequestMapping("/api/saving-goals")
// @CrossOrigin(origins = "http://localhost:3000")
// public class SavingGoalController {
    

//     @Autowired
//     private SavingGoalService savingGoalService;
    

//     @PostMapping
//     public ResponseEntity<SavingGoal> create(
//             @RequestBody SavingGoalDTO dto,
//             Authentication authentication) {

//         SavingGoal savingGoal = new SavingGoal();

//         savingGoal.setTitle(dto.getTitle());
//         savingGoal.setTargetAmount(dto.getTargetAmount());
//         savingGoal.setCurrentAmount(dto.getCurrentAmount() == null ? 0.0 : dto.getCurrentAmount());
//         savingGoal.setStatus(dto.getStatus() == null ? "ACTIVE" : dto.getStatus());
//         savingGoal.setUser(dto.getUser());

//         return ResponseEntity.status(HttpStatus.CREATED)
//                 .body(savingGoalService.create(savingGoal));
//     }

//     @GetMapping
//     public ResponseEntity<List<SavingGoal>> getAll(Authentication authentication) {
//         return ResponseEntity.ok(savingGoalService.getAll());
//     }

//     @GetMapping("/{id}")
//     public ResponseEntity<SavingGoal> getById(@PathVariable Long id) {
//         return ResponseEntity.ok(savingGoalService.getById(id));
//     }

//     @PutMapping("/{id}")
//     public ResponseEntity<SavingGoal> update(
//             @PathVariable Long id,
//             @RequestBody SavingGoal savingGoal) {

//         return ResponseEntity.ok(savingGoalService.update(id, savingGoal));
//     }

//     @DeleteMapping("/{id}")
//     public ResponseEntity<String> delete(@PathVariable Long id) {

//         savingGoalService.delete(id);

//         return ResponseEntity.ok("SavingGoal deleted successfully.");
//     }
// }
package com.example.demo.controller;

import com.example.demo.dto.SavingGoalDTO;
import com.example.demo.model.SavingGoal;
import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import com.example.demo.security.JwtUtil;
import com.example.demo.service.SavingGoalService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import org.springframework.web.context.request.RequestAttributes;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

import jakarta.servlet.http.HttpServletRequest;

import java.util.List;

@RestController
@RequestMapping("/api/saving-goals")
@CrossOrigin(origins = "http://localhost:3000")
public class SavingGoalController {

    @Autowired
    private SavingGoalService savingGoalService;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping
    public ResponseEntity<SavingGoal> create(
            @RequestBody SavingGoalDTO dto,
            Authentication authentication) {

        SavingGoal savingGoal = new SavingGoal();

        savingGoal.setTitle(dto.getTitle());
        savingGoal.setTargetAmount(dto.getTargetAmount());
        savingGoal.setCurrentAmount(dto.getCurrentAmount() == null ? 0.0 : dto.getCurrentAmount());
        savingGoal.setStatus(dto.getStatus() == null ? "ACTIVE" : dto.getStatus());
        savingGoal.setUser(resolveUser(authentication));

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(savingGoalService.create(savingGoal));
    }

    @GetMapping
    public ResponseEntity<List<SavingGoal>> getAll(Authentication authentication) {
        return ResponseEntity.ok(savingGoalService.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<SavingGoal> getById(@PathVariable Long id) {
        return ResponseEntity.ok(savingGoalService.getById(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<SavingGoal> update(
            @PathVariable Long id,
            @RequestBody SavingGoal savingGoal) {

        return ResponseEntity.ok(savingGoalService.update(id, savingGoal));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(@PathVariable Long id) {
        savingGoalService.delete(id);
        return ResponseEntity.ok("SavingGoal deleted successfully.");
    }

    private User resolveUser(Authentication authentication) {
        if (authentication != null && authentication.getName() != null && !authentication.getName().isBlank()) {
            User user = userRepository.findByEmail(authentication.getName()).orElse(null);
            if (user != null) {
                return user;
            }
        }

        HttpServletRequest request = currentRequest();
        if (request != null) {
            String authHeader = request.getHeader("Authorization");
            if (authHeader != null && authHeader.startsWith("Bearer ")) {
                String token = authHeader.substring(7);
                try {
                    String email = jwtUtil.extractUsername(token);
                    User user = userRepository.findByEmail(email).orElse(null);
                    if (user != null) {
                        return user;
                    }
                } catch (Exception ignored) {
                }
            }
        }

        return userRepository.findAll().stream()
                .findFirst()
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    private HttpServletRequest currentRequest() {
        RequestAttributes attributes = RequestContextHolder.getRequestAttributes();
        if (attributes instanceof ServletRequestAttributes servletRequestAttributes) {
            return servletRequestAttributes.getRequest();
        }
        return null;
    }
}