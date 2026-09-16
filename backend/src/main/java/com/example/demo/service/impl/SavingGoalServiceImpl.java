package com.example.demo.service.impl;

import com.example.demo.model.SavingGoal;
import com.example.demo.repository.SavingGoalRepository;
import com.example.demo.repository.TransferRepository;
import com.example.demo.service.SavingGoalService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Optional;

@Service
public class SavingGoalServiceImpl implements SavingGoalService {

    @Autowired
    private SavingGoalRepository repository;

    @Autowired(required = false)
    private TransferRepository transferRepository;

    @Override
    @Transactional
    public SavingGoal create(SavingGoal savingGoal) {
        return repository.save(savingGoal);
    }

    @Override
    public List<SavingGoal> getAll() {
        return repository.findAll();
    }

    @Override
    public SavingGoal getById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Saving Goal not found with id: " + id));
    }

    @Override
    @Transactional
    public SavingGoal update(Long id, SavingGoal savingGoal) {
        SavingGoal existing = repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Saving Goal not found with id: " + id));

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
    @Transactional
    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Saving Goal not found with id: " + id);
        }

        // Clean up linked transfer references if transferRepository exists
        if (transferRepository != null) {
            try {
                transferRepository.findAll().forEach(transfer -> {
                    try {
                        var goalField = transfer.getClass().getDeclaredField("savingGoal");
                        goalField.setAccessible(true);
                        SavingGoal goal = (SavingGoal) goalField.get(transfer);
                        if (goal != null && goal.getId() != null && goal.getId().equals(id)) {
                            transferRepository.delete(transfer);
                        }
                    } catch (Exception ignored) {
                    }
                });
            } catch (Exception ignored) {
            }
        }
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
    @Transactional
    public SavingGoal saveSavingGoal(SavingGoal savingGoal) {
        return create(savingGoal);
    }

    @Override
    @Transactional
    public SavingGoal updateSavingGoal(Long id, SavingGoal savingGoal) {
        return update(id, savingGoal);
    }

    @Override
    @Transactional
    public void deleteSavingGoal(Long id) {
        delete(id);
    }
}