package com.example.demo.controller;

import com.example.demo.model.SavingGoal;
import com.example.demo.service.SavingGoalService;
import java.util.List;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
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
    public List<SavingGoal> getAllSavingGoals() {
        return service.getAllSavingGoals();
    }

    @GetMapping("/{id}")
    public Optional<SavingGoal> getSavingGoalById(@PathVariable Long id) {
        return service.getSavingGoalById(id);
    }

    @PostMapping
    public SavingGoal addSavingGoal(@RequestBody SavingGoal savingGoal) {
        return service.saveSavingGoal(savingGoal);
    }

    @PutMapping("/{id}")
    public SavingGoal updateSavingGoal(@PathVariable Long id,
                                       @RequestBody SavingGoal savingGoal) {
        return service.updateSavingGoal(id, savingGoal);
    }

    @DeleteMapping("/{id}")
    public void deleteSavingGoal(@PathVariable Long id) {
        service.deleteSavingGoal(id);
    }
}