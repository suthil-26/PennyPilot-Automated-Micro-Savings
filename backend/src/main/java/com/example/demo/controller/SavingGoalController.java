package com.example.demo.controller;

import com.example.demo.dto.SavingGoalDTO;
import com.example.demo.model.SavingGoal;
import com.example.demo.service.SavingGoalService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/saving-goals")
public class SavingGoalController {

    @Autowired
    private SavingGoalService savingGoalService;

    @GetMapping
    public ResponseEntity<List<SavingGoal>> getAll(Authentication authentication) {
        return ResponseEntity.ok(savingGoalService.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<SavingGoal> getById(@PathVariable Long id) {
        return ResponseEntity.ok(savingGoalService.getById(id));
    }

    @PostMapping
    public ResponseEntity<SavingGoal> create(
            @RequestBody SavingGoalDTO dto,
            Authentication authentication) {

        SavingGoal savingGoal = new SavingGoal();

        savingGoal.setTitle(dto.getTitle());
        savingGoal.setTargetAmount(dto.getTargetAmount());

        // Prevent NullPointerException
        if (dto.getCurrentAmount() == null) {
            savingGoal.setCurrentAmount(0.0);
        } else {
            savingGoal.setCurrentAmount(dto.getCurrentAmount());
        }

        if (dto.getStatus() == null || dto.getStatus().isBlank()) {
            savingGoal.setStatus("ACTIVE");
        } else {
            savingGoal.setStatus(dto.getStatus());
        }

        savingGoal.setUser(dto.getUser());

        if (savingGoal.getTitle() == null || savingGoal.getTitle().trim().isEmpty()) {
            throw new IllegalArgumentException("Title cannot be empty");
        }

        if (savingGoal.getTargetAmount() == null || savingGoal.getTargetAmount() <= 0) {
            throw new IllegalArgumentException("Target amount must be greater than zero");
        }

        if (savingGoal.getUser() == null) {
            throw new IllegalArgumentException("User cannot be null");
        }

        SavingGoal saved = savingGoalService.create(savingGoal);

        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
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

        return ResponseEntity.ok("Saving goal deleted successfully.");
    }
}