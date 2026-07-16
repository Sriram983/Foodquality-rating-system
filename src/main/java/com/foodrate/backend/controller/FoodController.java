package com.foodrate.backend.controller;

import com.foodrate.backend.domain.FoodItem;
import com.foodrate.backend.repository.FoodItemRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/foods")
public class FoodController {

    private final FoodItemRepository repository;

    public FoodController(FoodItemRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<FoodItem> getAllFoods() {
        return repository.findAll();
    }
}
