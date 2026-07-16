package com.foodrate.backend.domain;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;

@Entity
public class FoodItem {
    @Id
    private String id;
    private String name;
    private String category;
    private String emoji;
    private String restaurant;
    private String imageUrl;
    private String dateAdded;

    public FoodItem() {}

    public FoodItem(String id, String name, String category, String emoji, String restaurant, String imageUrl, String dateAdded) {
        this.id = id;
        this.name = name;
        this.category = category;
        this.emoji = emoji;
        this.restaurant = restaurant;
        this.imageUrl = imageUrl;
        this.dateAdded = dateAdded;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getEmoji() { return emoji; }
    public void setEmoji(String emoji) { this.emoji = emoji; }
    public String getRestaurant() { return restaurant; }
    public void setRestaurant(String restaurant) { this.restaurant = restaurant; }
    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
    public String getDateAdded() { return dateAdded; }
    public void setDateAdded(String dateAdded) { this.dateAdded = dateAdded; }
}
