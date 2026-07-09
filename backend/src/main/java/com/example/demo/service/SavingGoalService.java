package com.example.demo.service;

import com.example.demo.model.SavingGoal;

import java.util.List;
import java.util.Optional;

public interface SavingGoalService {

    SavingGoal create(SavingGoal savingGoal);

    List<SavingGoal> getAll();

    SavingGoal getById(Long id);

    SavingGoal update(Long id, SavingGoal savingGoal);

    void delete(Long id);

    List<SavingGoal> getAllSavingGoals();

    Optional<SavingGoal> getSavingGoalById(Long id);

    SavingGoal saveSavingGoal(SavingGoal savingGoal);

    SavingGoal updateSavingGoal(Long id, SavingGoal savingGoal);

    void deleteSavingGoal(Long id);
}