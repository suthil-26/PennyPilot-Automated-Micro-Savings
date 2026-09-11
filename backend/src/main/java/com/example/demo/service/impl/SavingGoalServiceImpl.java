package com.example.demo.service.impl;

import com.example.demo.model.SavingGoal;
import com.example.demo.repository.SavingGoalRepository;
import com.example.demo.service.SavingGoalService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class SavingGoalServiceImpl implements SavingGoalService {

    @Autowired
    private SavingGoalRepository repository;

    @Override
    public SavingGoal create(SavingGoal savingGoal) {
        return repository.save(savingGoal);
    }

    @Override
    public List<SavingGoal> getAll() {
        return repository.findAll();
    }

    @Override
    public SavingGoal getById(Long id) {
        return repository.findById(id).orElseThrow();
    }

    @Override
    public SavingGoal update(Long id, SavingGoal savingGoal) {
        SavingGoal existing = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Saving Goal not found"));

        existing.setTitle(savingGoal.getTitle());
        existing.setTargetAmount(savingGoal.getTargetAmount());
        existing.setCurrentAmount(savingGoal.getCurrentAmount() == null ? 0.0 : savingGoal.getCurrentAmount());

        if (savingGoal.getStatus() != null) {
            existing.setStatus(savingGoal.getStatus());
        }

        if (savingGoal.getUser() != null) {
            existing.setUser(savingGoal.getUser());
        }

        return repository.save(existing);
    }

    @Override
    public void delete(Long id) {
        repository.deleteById(id);
    }

    @Override
    public List<SavingGoal> getAllSavingGoals() {
        return getAll();
    }

    @Override
    public Optional<SavingGoal> getSavingGoalById(Long id) {
        return repository.findById(id);
    }

    @Override
    public SavingGoal saveSavingGoal(SavingGoal savingGoal) {
        return create(savingGoal);
    }

    @Override
    public SavingGoal updateSavingGoal(Long id, SavingGoal savingGoal) {
        return update(id, savingGoal);
    }

    @Override
    public void deleteSavingGoal(Long id) {
        delete(id);
    }
}