package com.grocery.backend.services.sellerservice;

import java.util.Optional;

import org.springframework.stereotype.Service;

import com.grocery.backend.models.Seller;

@Service
public interface SellerService {

    public Seller saveSeller(Seller seller);

    public Optional<Seller> findByEmail(String email);


    public String getSellerId(String email);
}
