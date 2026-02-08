package com.grocery.backend.services.newletterservice;

import java.util.Optional;

import org.springframework.stereotype.Service;

import com.grocery.backend.models.NewLetterAddress;

@Service
public interface NewsLetterService {

    public NewLetterAddress saveAddress(NewLetterAddress newLetterAddress);

    public Optional<NewLetterAddress> getNewsLetterEmailByEmail(String email);
}
