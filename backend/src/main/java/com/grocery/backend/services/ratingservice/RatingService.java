package com.grocery.backend.services.ratingservice;

import java.util.List;

import org.springframework.stereotype.Service;

import com.grocery.backend.dtos.requests.RatingRequest;
import com.grocery.backend.models.Rating;
import com.grocery.backend.records.AuthenticatedContextHolder;

@Service
public interface RatingService {
    public Rating addRating(RatingRequest ratingRequest, AuthenticatedContextHolder findUser);

    public List<Rating> getAllRating(String productId);
}
