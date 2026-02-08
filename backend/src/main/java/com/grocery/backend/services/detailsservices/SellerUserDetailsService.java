package com.grocery.backend.services.detailsservices;

import java.util.Optional;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.grocery.backend.models.Seller;
import com.grocery.backend.repositories.SellerRepository;

import lombok.RequiredArgsConstructor;

@Service("sellerDetailsService")
@RequiredArgsConstructor
public class SellerUserDetailsService implements UserDetailsService {

        private final SellerRepository sellerRepository;

        @Override
        public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {

                Optional<Seller> seller = this.sellerRepository.findByEmail(username);
                if (seller.isPresent()) {
                        Seller foundSeller = seller.get();
                        return new SellerDetailsImpl(foundSeller.getEmail(), foundSeller.getPassword(),
                                        foundSeller.getRole());
                }
                throw new UsernameNotFoundException("Seller Not Found : " + username);

        }

}
