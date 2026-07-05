package com.example.demo.exception;

public class DomainConflictException extends RuntimeException {

    public DomainConflictException(String message) {
        super(message);
    }

}