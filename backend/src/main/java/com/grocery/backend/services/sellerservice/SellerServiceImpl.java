package com.grocery.backend.services.sellerservice;

import java.util.Optional;

import org.springframework.stereotype.Service;

import com.grocery.backend.models.Seller;
import com.grocery.backend.repositories.SellerRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class SellerServiceImpl implements SellerService {

    private final SellerRepository sellerRepository;

    @SuppressWarnings("null")
    @Override
    public Seller saveSeller(Seller seller) {
        return this.sellerRepository.save(seller);
    }

    @Override
    public Optional<Seller> findByEmail(String email) {
        return this.sellerRepository.findByEmail(email);

    }

    @Override
    public String getSellerId(String email) {
        return this.findByEmail(email).orElse(null).getSellerId();
    }

}
