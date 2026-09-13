package com.example.demo.service.impl;

import com.example.demo.model.SavingRule;
import com.example.demo.repository.SavingRuleRepository;
import com.example.demo.service.SavingRuleService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class SavingRuleServiceImpl implements SavingRuleService {

    @Autowired
    private SavingRuleRepository savingRuleRepository;

    @Override
    public SavingRule save(SavingRule savingRule) {
        return savingRuleRepository.save(savingRule);
    }

    @Override
    public List<SavingRule> getAll() {
        return savingRuleRepository.findAll();
    }

    @Override
    public Optional<SavingRule> getById(Long id) {
        return savingRuleRepository.findById(id);
    }

   @Override
public SavingRule update(Long id, SavingRule updatedRule) {
    // 1. Fetch the existing saving rule from the database
    SavingRule existingRule = savingRuleRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("SavingRule not found with id: " + id));

    // 2. Update only the mutable fields
    existingRule.setRuleName(updatedRule.getRuleName());
    existingRule.setRuleType(updatedRule.getRuleType());
    existingRule.setMatchPercentage(updatedRule.getMatchPercentage());
    if (updatedRule.getActive() != null) {
        existingRule.setActive(updatedRule.getActive());
    }

    // 3. CRITICAL: Preserve the original user if the updated object didn't supply one, 
    // preventing user_id from turning null and throwing a database error.
    if (updatedRule.getUser() != null) {
        existingRule.setUser(updatedRule.getUser());
    }

    // 4. Save and return the updated entity
    return savingRuleRepository.save(existingRule);
}

    @Override
    public void delete(Long id) {
        savingRuleRepository.deleteById(id);
    }
}