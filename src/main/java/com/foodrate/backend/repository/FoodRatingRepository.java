package com.foodrate.backend.repository;

import com.foodrate.backend.domain.FoodRating;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface FoodRatingRepository extends JpaRepository<FoodRating, String> {
    List<FoodRating> findAllByOrderByDateDesc();
}
