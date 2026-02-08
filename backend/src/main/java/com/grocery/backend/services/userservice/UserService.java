package com.grocery.backend.services.userservice;

import java.util.Optional;

import org.springframework.stereotype.Service;

import com.grocery.backend.models.User;

@Service
public interface UserService {
    public User saveUser(User user);

    public Optional<User> findByEmail(String email);

    public Optional<User> findUserById(String userId);

    public Boolean isExistsUserByEmail(String email);

}
