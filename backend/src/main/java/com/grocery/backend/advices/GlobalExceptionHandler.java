package com.grocery.backend.advices;

import java.io.IOException;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.AuthenticationException;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;


import jakarta.servlet.http.HttpServletResponse;

@ControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<?> handleRuntimeException(RuntimeException ex) {
        return ResponseEntity.badRequest().body(ex.getLocalizedMessage());
    }

    @ExceptionHandler(AccessDeniedException.class)
    public void handleAccessDenied(HttpServletResponse response) throws IOException {
        System.out.println("AccessDenied after response committed (SSE) — Ignoring");
    }

    @ExceptionHandler(AuthenticationException.class)
    public void handleAuthException(HttpServletResponse response) throws IOException {
        System.out.println("AuthenticationException after response committed (SSE) — Ignoring");
    }

    @ExceptionHandler(IOException.class)
    public void handleIO(HttpServletResponse response, IOException ex) {
        System.out.println("[SSE] Client disconnected or stream Closed");
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<?> handleException(Exception ex) {
        ex.printStackTrace();
        return ResponseEntity.internalServerError().body(ex.getMessage());
    }

}
