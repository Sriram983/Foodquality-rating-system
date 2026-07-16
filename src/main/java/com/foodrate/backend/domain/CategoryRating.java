package com.foodrate.backend.domain;

import jakarta.persistence.Embeddable;

@Embeddable
public class CategoryRating {
    private int taste;
    private int freshness;
    private int presentation;
    private int value;
    private int hygiene;

    public CategoryRating() {}

    public CategoryRating(int taste, int freshness, int presentation, int value, int hygiene) {
        this.taste = taste;
        this.freshness = freshness;
        this.presentation = presentation;
        this.value = value;
        this.hygiene = hygiene;
    }

    public int getTaste() { return taste; }
    public void setTaste(int taste) { this.taste = taste; }
    public int getFreshness() { return freshness; }
    public void setFreshness(int freshness) { this.freshness = freshness; }
    public int getPresentation() { return presentation; }
    public void setPresentation(int presentation) { this.presentation = presentation; }
    public int getValue() { return value; }
    public void setValue(int value) { this.value = value; }
    public int getHygiene() { return hygiene; }
    public void setHygiene(int hygiene) { this.hygiene = hygiene; }
}
