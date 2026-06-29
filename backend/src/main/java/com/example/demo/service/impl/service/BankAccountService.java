package com.example.demo.service;

import com.example.demo.entity.BankAccount;

import java.util.List;

public interface BankAccountService {

    BankAccountController save(BankAccountController account);

    List<BankAccountController> getAll();

    BankAccountController getById(Long id);

    BankAccountController update(Long id, BankAccountController account);

    void delete(Long id);

}