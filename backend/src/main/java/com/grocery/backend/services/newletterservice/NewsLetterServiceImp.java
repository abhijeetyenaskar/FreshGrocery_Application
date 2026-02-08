package com.grocery.backend.services.newletterservice;

import java.util.Optional;

import org.springframework.stereotype.Service;

import com.grocery.backend.models.NewLetterAddress;
import com.grocery.backend.repositories.NewLetterRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class NewsLetterServiceImp implements NewsLetterService {

    private final NewLetterRepository newLetterRepository;

    @SuppressWarnings("null")
    @Override
    public NewLetterAddress saveAddress(NewLetterAddress newLetterAddress) {
        return this.newLetterRepository.save(newLetterAddress);
    }

    @Override
    public Optional<NewLetterAddress> getNewsLetterEmailByEmail(String email) {
        return this.newLetterRepository.findByEmail(email);
    }

}
