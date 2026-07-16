package com.foodrate.backend.controller;

import com.foodrate.backend.domain.FoodRating;
import com.foodrate.backend.repository.FoodRatingRepository;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/ratings")
public class RatingController {

    private final FoodRatingRepository repository;

    public RatingController(FoodRatingRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<FoodRating> getAllRatings() {
        return repository.findAllByOrderByDateDesc();
    }

    @PostMapping
    public FoodRating submitRating(@RequestBody FoodRating rating) {
        rating.setId(UUID.randomUUID().toString());
        rating.setDate(Instant.now().toString());
        rating.setHelpful(0);
        return repository.save(rating);
    }
}
