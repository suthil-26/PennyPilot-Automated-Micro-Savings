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

        double rawSavings;

        if ("ROUND_UP".equalsIgnoreCase(dto.getRuleType())) {
            rawSavings = Math.ceil(dto.getPurchaseAmount()) - dto.getPurchaseAmount();
            if (rawSavings == 0) rawSavings = 1.0;
        } else if ("PERCENTAGE".equalsIgnoreCase(dto.getRuleType())) {
            rawSavings = dto.getPurchaseAmount() * dto.getPercentage() / 100.0;
        } else {
            throw new IllegalArgumentException("Invalid rule type");
        }

        // Clean up floating-point precision issues to exactly 2 decimal places (e.g., 0.5999999999999996 -> 0.60)
        double savedAmount = Math.round(rawSavings * 100.0) / 100.0;

        // 1. Update the EXACT selected Bank Account or fallback to first available
        BankAccount account = null;
        if (dto.getBankAccountId() != null) {
            account = bankAccountRepository.findById(dto.getBankAccountId()).orElse(null);
        }
        if (account == null) {
            List<BankAccount> accounts = bankAccountRepository.findAll();
            if (!accounts.isEmpty()) account = accounts.get(0);
        }
        if (account != null) {
            double currentBal = account.getBalance() != null ? account.getBalance() : 0.0;
            double updatedBal = Math.round(Math.max(0.0, currentBal - savedAmount) * 100.0) / 100.0;
            account.setBalance(updatedBal);
            bankAccountRepository.save(account);
        }

        // 2. Update the EXACT selected Saving Goal or fallback to first available
        SavingGoal goal = null;
        if (dto.getSavingGoalId() != null) {
            goal = savingGoalRepository.findById(dto.getSavingGoalId()).orElse(null);
        }
        if (goal == null) {
            List<SavingGoal> goals = savingGoalRepository.findAll();
            if (!goals.isEmpty()) goal = goals.get(0);
        }
        if (goal != null) {
            double currentAmt = (goal.getCurrentAmount() != null) ? goal.getCurrentAmount() : 0.0;
            double updatedAmt = Math.round((currentAmt + savedAmount) * 100.0) / 100.0;
            
            goal.setCurrentAmount(updatedAmt);
            
            if (goal.getTargetAmount() != null && goal.getCurrentAmount() >= goal.getTargetAmount()) {
                goal.setStatus("COMPLETED");
            }
            
            savingGoalRepository.saveAndFlush(goal);
        }

        // 3. Log into Transfer History ledger with proper entity relationships
        Transfer transfer = new Transfer();
        transfer.setAmount(savedAmount);
        transfer.setStatus("COMPLETED");
        transfer.setReferenceNo(generateUpiReferenceNo());
        
        if (account != null) {
            transfer.setBankAccount(account);
            if (account.getUser() != null) {
                transfer.setUser(account.getUser());
            }
        }
        if (goal != null) {
            transfer.setSavingGoal(goal);
        }
        
        transferRepository.save(transfer);

        return "Simulation successful. Saved Amount : " + savedAmount;
    }

    @Transactional
    public SimulationDTO.PurchaseResponse simulatePurchase(
            SimulationDTO.PurchaseRequest request,
            String email) {

        SimulationDTO dto = new SimulationDTO();
        dto.setPurchaseAmount(request.getPurchaseAmount());
        dto.setRuleType(request.getRuleType());
        dto.setPercentage(request.getPercentage());
        dto.setBankAccountId(request.getBankAccountId());
        dto.setSavingGoalId(request.getSavingGoalId());

        String message = simulatePurchase(dto);

        double saved = 0.0;
        try {
            saved = Double.parseDouble(message.substring(message.lastIndexOf(":") + 1).trim());
        } catch (Exception ignored) {}

        SimulationDTO.PurchaseResponse response = new SimulationDTO.PurchaseResponse();
        response.setSavedAmount(saved);
        response.setMessage(message);

        return response;
    }
}