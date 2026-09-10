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
import com.example.demo.service.SavingGoalService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/saving-goals")
@CrossOrigin(origins = "http://localhost:3000")
public class SavingGoalController {

    @Autowired
    private SavingGoalService savingGoalService;

    @Autowired
    private UserRepository userRepository;

    @PostMapping
    public ResponseEntity<SavingGoal> create(
            @RequestBody SavingGoalDTO dto,
            Authentication authentication) {

        SavingGoal savingGoal = new SavingGoal();

        savingGoal.setTitle(dto.getTitle());
        savingGoal.setTargetAmount(dto.getTargetAmount());
        savingGoal.setCurrentAmount(dto.getCurrentAmount() == null ? 0.0 : dto.getCurrentAmount());
        savingGoal.setStatus(dto.getStatus() == null ? "ACTIVE" : dto.getStatus());

        // Securely fetch and attach the User based on the logged-in token
        if (authentication != null && authentication.getName() != null) {
            String email = authentication.getName();
            User user = userRepository.findByEmail(email).orElseThrow(() -> 
                new RuntimeException("User not found for email: " + email)
            );
            savingGoal.setUser(user);
        } else {
            throw new RuntimeException("Unauthorized: No authentication principal found");
        }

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
}