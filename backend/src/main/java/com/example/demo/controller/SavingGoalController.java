package com.example.demo.controller;

import com.example.demo.dto.SavingGoalDTO;
import com.example.demo.model.SavingGoal;
import com.example.demo.service.SavingGoalService;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/savinggoals")
public class SavingGoalController {

    @Autowired
    private SavingGoalService service;

    @GetMapping
    public ResponseEntity<List<SavingGoal>> getAll(Authentication authentication) {
        return ResponseEntity.ok(service.getAllSavingGoals());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Optional<SavingGoal>> getSavingGoalById(@PathVariable Long id) {
        return ResponseEntity.ok(service.getSavingGoalById(id));
    }

    @PostMapping
    public ResponseEntity<SavingGoal> create(
            @RequestBody SavingGoalDTO dto,
            Authentication authentication) {

        SavingGoal savingGoal = new SavingGoal();

        savingGoal.setTitle(dto.getTitle());
        savingGoal.setTargetAmount(dto.getTargetAmount());
        savingGoal.setCurrentAmount(dto.getCurrentAmount());
        savingGoal.setStatus(dto.getStatus());
        savingGoal.setUser(dto.getUser());

        if (savingGoal.getTitle() == null || savingGoal.getTitle().isBlank()) {
            throw new IllegalArgumentException("Title cannot be null");
        }

        if (savingGoal.getTargetAmount() == null || savingGoal.getTargetAmount() <= 0) {
            throw new IllegalArgumentException("Target amount must be greater than 0");
        }

        if (savingGoal.getUser() == null) {
            throw new IllegalArgumentException("User cannot be null");
        }

        SavingGoal saved = service.saveSavingGoal(savingGoal);

        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @PutMapping("/{id}")
    public ResponseEntity<SavingGoal> updateSavingGoal(
            @PathVariable Long id,
            @RequestBody SavingGoal savingGoal) {

        return ResponseEntity.ok(service.updateSavingGoal(id, savingGoal));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.deleteSavingGoal(id);
        return ResponseEntity.noContent().build();
    }
}