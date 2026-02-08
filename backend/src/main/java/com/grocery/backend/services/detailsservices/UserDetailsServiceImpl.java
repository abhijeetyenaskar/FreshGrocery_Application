package com.grocery.backend.services.detailsservices;

import java.util.Optional;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.grocery.backend.models.User;
import com.grocery.backend.repositories.UserRepository;

import lombok.RequiredArgsConstructor;

@Service("userDetailsService")
@RequiredArgsConstructor
public class UserDetailsServiceImpl implements UserDetailsService {

        private final UserRepository userRepository;

        @Override
        public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
                Optional<User> user = this.userRepository.findByEmail(username);
                if (user.isPresent()) {
                        User foundUser = user.get();
                        return new UserDetailsImpl(foundUser.getEmail(), foundUser.getPassword(), foundUser.getRole());
                }
                throw new UsernameNotFoundException("User Not Found : " + username);

        }

}
