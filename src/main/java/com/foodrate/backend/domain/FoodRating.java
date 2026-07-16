package com.foodrate.backend.domain;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Embedded;
import jakarta.persistence.Column;

@Entity
public class FoodRating {
    @Id
    private String id;

    @ManyToOne
    private FoodItem foodItem;

    @Embedded
    private CategoryRating categoryRatings;

    private double overallRating;

    @Column(length = 2000)
    private String review;

    private String reviewerName;
    private String date;
    private int helpful;

    public FoodRating() {}

    public FoodRating(String id, FoodItem foodItem, CategoryRating categoryRatings, double overallRating, String review, String reviewerName, String date, int helpful) {
        this.id = id;
        this.foodItem = foodItem;
        this.categoryRatings = categoryRatings;
        this.overallRating = overallRating;
        this.review = review;
        this.reviewerName = reviewerName;
        this.date = date;
        this.helpful = helpful;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public FoodItem getFoodItem() { return foodItem; }
    public void setFoodItem(FoodItem foodItem) { this.foodItem = foodItem; }
    public CategoryRating getCategoryRatings() { return categoryRatings; }
    public void setCategoryRatings(CategoryRating categoryRatings) { this.categoryRatings = categoryRatings; }
    public double getOverallRating() { return overallRating; }
    public void setOverallRating(double overallRating) { this.overallRating = overallRating; }
    public String getReview() { return review; }
    public void setReview(String review) { this.review = review; }
    public String getReviewerName() { return reviewerName; }
    public void setReviewerName(String reviewerName) { this.reviewerName = reviewerName; }
    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }
    public int getHelpful() { return helpful; }
    public void setHelpful(int helpful) { this.helpful = helpful; }
}
