package com.grocery.backend.services.userservice;

import java.util.Optional;

import org.springframework.stereotype.Service;

import com.grocery.backend.models.User;
import com.grocery.backend.repositories.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;

    @SuppressWarnings("null")
    @Override
    public User saveUser(User user) {
        return this.userRepository.save(user);
    }

    @Override
    public Optional<User> findByEmail(String email) {
        return userRepository.findByEmail(email);
    }

    @SuppressWarnings("null")
    @Override
    public Optional<User> findUserById(String userId) {
        return this.userRepository.findById(userId);
    }

    @Override
    public Boolean isExistsUserByEmail(String email) {
        return this.userRepository.existsByEmail(email);

    }

}
