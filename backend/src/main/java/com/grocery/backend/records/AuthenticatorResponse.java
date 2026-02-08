package com.grocery.backend.records;

public record AuthenticatorResponse(String cookie, AuthenticatedContextHolder info) {
}
