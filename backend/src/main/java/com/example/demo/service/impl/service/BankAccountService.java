package com.example.demo.service;

import com.example.demo.entity.BankAccount;

import java.util.List;

public interface BankAccountService {

    BankAccount save(BankAccount account);

    List<BankAccount> getAll();

    BankAccount getById(Long id);

    BankAccount update(Long id, BankAccount account);

    void delete(Long id);

}