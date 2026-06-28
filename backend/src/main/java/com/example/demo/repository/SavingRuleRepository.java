package com.example.demo.repository;
import com.example.demo.model.SavingRule;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
@Repository
public interface SavingRuleRepository extends JpaRepository<SavingRule, Long>{


}
