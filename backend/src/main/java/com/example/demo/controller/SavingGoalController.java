package com.example.demo.controller;

import com.example.demo.dto.SavingGoalDTO;
import com.example.demo.model.SavingGoal;
import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.SavingGoalService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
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
    public ResponseEntity<SavingGoal> create(@RequestBody SavingGoalDTO dto) {

        User user = userRepository.findByEmail(dto.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        SavingGoal savingGoal = new SavingGoal();

        savingGoal.setTitle(dto.getTitle());
        savingGoal.setTargetAmount(dto.getTargetAmount());
        savingGoal.setCurrentAmount(
                dto.getCurrentAmount() == null ? 0.0 : dto.getCurrentAmount());
        savingGoal.setStatus(
                dto.getStatus() == null ? "ACTIVE" : dto.getStatus());

        savingGoal.setUser(user);

        SavingGoal savedGoal = savingGoalService.create(savingGoal);

        return ResponseEntity.status(HttpStatus.CREATED).body(savedGoal);
    }

    @GetMapping
    public ResponseEntity<List<SavingGoal>> getAll() {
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

        return ResponseEntity.ok(
                savingGoalService.update(id, savingGoal));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(@PathVariable Long id) {

        savingGoalService.delete(id);

        return ResponseEntity.ok("SavingGoal deleted successfully.");
    }
}