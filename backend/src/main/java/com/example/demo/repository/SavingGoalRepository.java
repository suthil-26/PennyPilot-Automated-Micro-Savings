package com.example.demo.repository;

import com.example.demo.model.SavingGoal;
import com.example.demo.model.User;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SavingGoalRepository extends JpaRepository<SavingGoal, Long> {

    List<SavingGoal> findByUser(User user);

    List<SavingGoal> findByStatus(String status);

}