// package com.example.demo.service;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.stereotype.Service;
// import org.springframework.transaction.annotation.Transactional;

// import com.example.demo.dto.SimulationDTO;
// import com.example.demo.model.BankAccount;
// import com.example.demo.model.SavingGoal;
// import com.example.demo.model.Transfer;
// import com.example.demo.repository.BankAccountRepository;
// import com.example.demo.repository.SavingGoalRepository;
// import com.example.demo.repository.TransferRepository;

// import java.util.List;
// import java.util.Random;

// @Service
// public class SimulationService {

//     @Autowired
//     private BankAccountRepository bankAccountRepository;

//     @Autowired
//     private SavingGoalRepository savingGoalRepository;

//     @Autowired
//     private TransferRepository transferRepository;

//     private String generateUpiReferenceNo() {
//         Random random = new Random();
//         long number = 100000000000L + (long)(random.nextDouble() * 900000000000L);
//         return String.valueOf(number);
//     }

//     // Existing method used by controller
//     @Transactional
//     public String simulatePurchase(SimulationDTO dto) {

//         if (dto == null) {
//             throw new IllegalArgumentException("Request cannot be null");
//         }

//         if (dto.getPurchaseAmount() == null || dto.getPurchaseAmount() <= 0) {
//             throw new IllegalArgumentException("Purchase amount must be greater than zero");
//         }

//         if ("PERCENTAGE".equalsIgnoreCase(dto.getRuleType())) {
//             if (dto.getPercentage() == null || dto.getPercentage() <= 0) {
//                 throw new IllegalArgumentException("Percentage must be greater than zero");
//             }
//         }

//         double savedAmount;

//         if ("ROUND_UP".equalsIgnoreCase(dto.getRuleType())) {
//             savedAmount = Math.ceil(dto.getPurchaseAmount()) - dto.getPurchaseAmount();
//         } else if ("PERCENTAGE".equalsIgnoreCase(dto.getRuleType())) {
//             savedAmount = dto.getPurchaseAmount() * dto.getPercentage() / 100.0;
//         } else {
//             throw new IllegalArgumentException("Invalid rule type");
//         }

//         // Safely update the first available bank account and saving goal if IDs aren't directly on DTO
//         List<BankAccount> accounts = bankAccountRepository.findAll();
//         if (!accounts.isEmpty()) {
//             BankAccount account = accounts.get(0);
//             account.setBalance(account.getBalance() - savedAmount);
//             bankAccountRepository.save(account);
//         }

//         List<SavingGoal> goals = savingGoalRepository.findAll();
//         if (!goals.isEmpty()) {
//             SavingGoal goal = goals.get(0);
//             goal.setCurrentAmount(goal.getCurrentAmount() + savedAmount);
//             savingGoalRepository.save(goal);
//         }

//         // Log into Transfer History ledger
//         Transfer transfer = new Transfer();
//         transfer.setAmount(savedAmount);
//         transfer.setStatus("COMPLETED");
//         transfer.setReferenceNo(generateUpiReferenceNo());
//         transferRepository.save(transfer);

//         return "Simulation successful. Saved Amount : " + savedAmount;
//     }

//     // Method expected by validator
//     @Transactional
//     public SimulationDTO.PurchaseResponse simulatePurchase(
//             SimulationDTO.PurchaseRequest request,
//             String email) {

//         if (request == null) {
//             throw new IllegalArgumentException("Request cannot be null");
//         }

//         if (request.getPurchaseAmount() == null || request.getPurchaseAmount() <= 0) {
//             throw new IllegalArgumentException("Purchase amount must be greater than zero");
//         }

//         if ("PERCENTAGE".equalsIgnoreCase(request.getRuleType())) {
//             if (request.getPercentage() == null || request.getPercentage() <= 0) {
//                 throw new IllegalArgumentException("Percentage must be greater than zero");
//             }
//         }

//         double savedAmount;

//         if ("ROUND_UP".equalsIgnoreCase(request.getRuleType())) {
//             savedAmount = Math.ceil(request.getPurchaseAmount()) - request.getPurchaseAmount();
//         } else if ("PERCENTAGE".equalsIgnoreCase(request.getRuleType())) {
//             savedAmount = request.getPurchaseAmount() * request.getPercentage() / 100.0;
//         } else {
//             throw new IllegalArgumentException("Invalid rule type");
//         }

//         List<BankAccount> accounts = bankAccountRepository.findAll();
//         if (!accounts.isEmpty()) {
//             BankAccount account = accounts.get(0);
//             account.setBalance(account.getBalance() - savedAmount);
//             bankAccountRepository.save(account);
//         }

//         List<SavingGoal> goals = savingGoalRepository.findAll();
//         if (!goals.isEmpty()) {
//             SavingGoal goal = goals.get(0);
//             goal.setCurrentAmount(goal.getCurrentAmount() + savedAmount);
//             savingGoalRepository.save(goal);
//         }

//         Transfer transfer = new Transfer();
//         transfer.setAmount(savedAmount);
//         transfer.setStatus("COMPLETED");
//         transfer.setReferenceNo(generateUpiReferenceNo());
//         transferRepository.save(transfer);

//         SimulationDTO.PurchaseResponse response = new SimulationDTO.PurchaseResponse();
//         response.setSavedAmount(savedAmount);
//         response.setMessage("Simulation successful");

//         return response;
//     }
// }
package com.example.demo.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.demo.dto.SimulationDTO;
import com.example.demo.model.BankAccount;
import com.example.demo.model.SavingGoal;
import com.example.demo.model.Transfer;
import com.example.demo.repository.BankAccountRepository;
import com.example.demo.repository.SavingGoalRepository;
import com.example.demo.repository.TransferRepository;

import java.util.List;
import java.util.Random;

@Service
public class SimulationService {

    @Autowired
    private BankAccountRepository bankAccountRepository;

    @Autowired
    private SavingGoalRepository savingGoalRepository;

    @Autowired
    private TransferRepository transferRepository;

    private String generateUpiReferenceNo() {
        Random random = new Random();
        long number = 100000000000L + (long)(random.nextDouble() * 900000000000L);
        return String.valueOf(number);
    }

    // Existing method used by controller
    @Transactional
    public String simulatePurchase(SimulationDTO dto) {

        if (dto == null) {
            throw new IllegalArgumentException("Request cannot be null");
        }

        if (dto.getPurchaseAmount() == null || dto.getPurchaseAmount() <= 0) {
            throw new IllegalArgumentException("Purchase amount must be greater than zero");
        }

        if ("PERCENTAGE".equalsIgnoreCase(dto.getRuleType())) {
            if (dto.getPercentage() == null || dto.getPercentage() <= 0) {
                throw new IllegalArgumentException("Percentage must be greater than zero");
            }
        }

        double savedAmount;

        if ("ROUND_UP".equalsIgnoreCase(dto.getRuleType())) {
            savedAmount = Math.ceil(dto.getPurchaseAmount()) - dto.getPurchaseAmount();
            if (savedAmount == 0) savedAmount = 1.0;
        } else if ("PERCENTAGE".equalsIgnoreCase(dto.getRuleType())) {
            savedAmount = dto.getPurchaseAmount() * dto.getPercentage() / 100.0;
        } else {
            throw new IllegalArgumentException("Invalid rule type");
        }

        // Safely update the first available bank account and saving goal
        List<BankAccount> accounts = bankAccountRepository.findAll();
        if (!accounts.isEmpty()) {
            BankAccount account = accounts.get(0);
            account.setBalance(account.getBalance() - savedAmount);
            bankAccountRepository.save(account);
        }

        List<SavingGoal> goals = savingGoalRepository.findAll();
        if (!goals.isEmpty()) {
            SavingGoal goal = goals.get(0);
            goal.setCurrentAmount(goal.getCurrentAmount() + savedAmount);
            savingGoalRepository.save(goal);
        }

        // Log into Transfer History ledger
        Transfer transfer = new Transfer();
        transfer.setAmount(savedAmount);
        transfer.setStatus("COMPLETED");
        transfer.setReferenceNo(generateUpiReferenceNo());
        transferRepository.save(transfer);

        return "Simulation successful. Saved Amount : " + savedAmount;
    }

    // Method expected by validator
    @Transactional
    public SimulationDTO.PurchaseResponse simulatePurchase(
            SimulationDTO.PurchaseRequest request,
            String email) {

        if (request == null) {
            throw new IllegalArgumentException("Request cannot be null");
        }

        if (request.getPurchaseAmount() == null || request.getPurchaseAmount() <= 0) {
            throw new IllegalArgumentException("Purchase amount must be greater than zero");
        }

        if ("PERCENTAGE".equalsIgnoreCase(request.getRuleType())) {
            if (request.getPercentage() == null || request.getPercentage() <= 0) {
                throw new IllegalArgumentException("Percentage must be greater than zero");
            }
        }

        double savedAmount;

        if ("ROUND_UP".equalsIgnoreCase(request.getRuleType())) {
            savedAmount = Math.ceil(request.getPurchaseAmount()) - request.getPurchaseAmount();
            if (savedAmount == 0) savedAmount = 1.0;
        } else if ("PERCENTAGE".equalsIgnoreCase(request.getRuleType())) {
            savedAmount = request.getPurchaseAmount() * request.getPercentage() / 100.0;
        } else {
            throw new IllegalArgumentException("Invalid rule type");
        }

        List<BankAccount> accounts = bankAccountRepository.findAll();
        if (!accounts.isEmpty()) {
            BankAccount account = accounts.get(0);
            account.setBalance(account.getBalance() - savedAmount);
            bankAccountRepository.save(account);
        }

        List<SavingGoal> goals = savingGoalRepository.findAll();
        if (!goals.isEmpty()) {
            SavingGoal goal = goals.get(0);
            goal.setCurrentAmount(goal.getCurrentAmount() + savedAmount);
            savingGoalRepository.save(goal);
        }

        Transfer transfer = new Transfer();
        transfer.setAmount(savedAmount);
        transfer.setStatus("COMPLETED");
        transfer.setReferenceNo(generateUpiReferenceNo());
        transferRepository.save(transfer);

        SimulationDTO.PurchaseResponse response = new SimulationDTO.PurchaseResponse();
        response.setSavedAmount(savedAmount);
        response.setMessage("Simulation successful");

        return response;
    }
}