package com.example.demo.controller;

import com.example.demo.model.SavingGoal;
import com.example.demo.service.SavingGoalService;
import java.util.List;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/savinggoals")
public class SavingGoalController {

    @Autowired
    private SavingGoalService service;

    @GetMapping
    public ResponseEntity<List<SavingGoal>> getAllSavingGoals() {
        return ResponseEntity.ok(service.getAllSavingGoals());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Optional<SavingGoal>> getSavingGoalById(@PathVariable Long id) {
        return ResponseEntity.ok(service.getSavingGoalById(id));
    }

    @PostMapping
    public ResponseEntity<SavingGoal> addSavingGoal(@RequestBody SavingGoal savingGoal) {
        SavingGoal savedGoal = service.saveSavingGoal(savingGoal);
        return new ResponseEntity<>(savedGoal, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<SavingGoal> updateSavingGoal(
            @PathVariable Long id,
            @RequestBody SavingGoal savingGoal) {

        SavingGoal updatedGoal = service.updateSavingGoal(id, savingGoal);
        return ResponseEntity.ok(updatedGoal);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSavingGoal(@PathVariable Long id) {
        service.deleteSavingGoal(id);
        return ResponseEntity.noContent().build();
    }
}