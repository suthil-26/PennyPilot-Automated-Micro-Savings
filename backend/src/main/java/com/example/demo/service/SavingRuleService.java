package com.example.demo.service;
import com.example.demo.model.SavingRule;
import java.util.List;
import java.util.Optional;
public interface SavingRuleService {

    SavingRule save(SavingRule savingRule);
    List<SavingRule> getAll();
    Optional<SavingRule>getById(Long id);
    SavingRule update(Long id,SavingRule savingRule);
    void delete(Long id);
    
}
