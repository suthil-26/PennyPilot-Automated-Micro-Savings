package com.example.demo.service;

import com.example.demo.model.SavingGoal;
import com.example.demo.repository.SavingGoalRepository;
import java.util.List;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class SavingGoalService {

    @Autowired
    private SavingGoalRepository repository;

    public List<SavingGoal> getAllSavingGoals() {
        return repository.findAll();
    }

    public Optional<SavingGoal> getSavingGoalById(Long id) {
        return repository.findById(id);
    }

    public SavingGoal saveSavingGoal(SavingGoal savingGoal) {
        return repository.save(savingGoal);
    }

    public SavingGoal updateSavingGoal(Long id, SavingGoal savingGoal) {

    SavingGoal existing = repository.findById(id).orElseThrow();

    existing.setTitle(savingGoal.getTitle());
    existing.setTargetAmount(savingGoal.getTargetAmount());
    existing.setCurrentAmount(savingGoal.getCurrentAmount());
    existing.setStatus(savingGoal.getStatus());
    existing.setUser(savingGoal.getUser());

    return repository.save(existing);
}

    public void deleteSavingGoal(Long id) {
        repository.deleteById(id);
    }
}