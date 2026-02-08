package com.grocery.backend.services.ratingservice;

import java.util.List;

import org.springframework.stereotype.Service;

import com.grocery.backend.dtos.requests.RatingRequest;
import com.grocery.backend.models.Rating;
import com.grocery.backend.records.AuthenticatedContextHolder;
import com.grocery.backend.repositories.RatingRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class RatingServiceImpl implements RatingService {

    private final RatingRepository ratingRepository;

    @SuppressWarnings("null")
    @Override
    public Rating addRating(RatingRequest rating, AuthenticatedContextHolder user) {
        return this.ratingRepository
                .save(Rating.builder().productId(rating.getProductId()).name(user.name()).email(user.email())
                        .rating(rating.getRating()).review(rating.getReview()).userId(user.id()).build());
    }
    @Override
    public List<Rating> getAllRating(String productId) {
        return this.ratingRepository.findAllByProductId(productId);
    }

}
