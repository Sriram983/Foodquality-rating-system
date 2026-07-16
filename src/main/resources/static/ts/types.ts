// ========================================
// Food Quality Rating System - TypeScript Types
// ========================================

/**
 * Enum for food categories available in the rating system
 */
enum FoodCategory {
    FastFood = "Fast Food",
    FineDining = "Fine Dining",
    StreetFood = "Street Food",
    Desserts = "Desserts",
    Beverages = "Beverages",
    Healthy = "Healthy",
    Bakery = "Bakery",
    SeaFood = "Sea Food",
    Asian = "Asian",
    Italian = "Italian",
    Mexican = "Mexican",
    Indian = "Indian"
}

/**
 * Enum for rating categories used to evaluate food quality
 */
enum RatingCategory {
    Taste = "taste",
    Freshness = "freshness",
    Presentation = "presentation",
    Value = "value",
    Hygiene = "hygiene"
}

/**
 * Interface for individual category ratings
 */
interface CategoryRating {
    taste: number;
    freshness: number;
    presentation: number;
    value: number;
    hygiene: number;
}

/**
 * Interface representing a food item in the system
 */
interface FoodItem {
    id: string;
    name: string;
    category: FoodCategory;
    emoji: string;
    restaurant: string;
    imageUrl?: string;
    dateAdded: string;
}

/**
 * Interface representing a user rating submission
 */
interface FoodRating {
    id: string;
    foodItem: FoodItem;
    categoryRatings: CategoryRating;
    overallRating: number;
    review: string;
    reviewerName: string;
    date: string;
    helpful: number;
}

/**
 * Interface for analytics/dashboard data
 */
interface AnalyticsData {
    totalRatings: number;
    totalFoodItems: number;
    averageRating: number;
    topRatedItems: FoodItem[];
    ratingDistribution: RatingDistribution;
    categoryAverages: CategoryRating;
    recentActivity: ActivityItem[];
    monthlyTrends: MonthlyTrend[];
}

/**
 * Interface for rating distribution (1-5 stars)
 */
interface RatingDistribution {
    oneStar: number;
    twoStar: number;
    threeStar: number;
    fourStar: number;
    fiveStar: number;
}

/**
 * Interface for activity feed items
 */
interface ActivityItem {
    id: string;
    type: "rating" | "new_food" | "update";
    message: string;
    timestamp: string;
    icon: string;
}

/**
 * Interface for monthly trend data
 */
interface MonthlyTrend {
    month: string;
    totalRatings: number;
    averageScore: number;
}

/**
 * Interface for filter/search parameters
 */
interface SearchFilters {
    query: string;
    category: FoodCategory | "all";
    sortBy: "rating" | "date" | "name";
    sortOrder: "asc" | "desc";
    minRating: number;
}

/**
 * Interface for toast notification config
 */
interface ToastConfig {
    message: string;
    type: "success" | "error" | "info";
    duration?: number;
}

/**
 * Interface for chart configuration
 */
interface ChartConfig {
    type: "bar" | "pie" | "line";
    data: ChartDataPoint[];
    colors: string[];
    title: string;
}

/**
 * Interface for chart data points
 */
interface ChartDataPoint {
    label: string;
    value: number;
    color?: string;
}

/**
 * Interface for the contact form
 */
interface ContactFormData {
    name: string;
    email: string;
    subject: string;
    message: string;
}

/**
 * Type for sort options
 */
type SortOption = "rating-high" | "rating-low" | "newest" | "oldest" | "name-az" | "name-za";

/**
 * Type for page names used in navigation
 */
type PageName = "home" | "rate" | "ratings" | "dashboard" | "about";
