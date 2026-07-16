// ========================================
// Food Quality Rating System - Rating Engine (TypeScript)
// ========================================

/**
 * RatingEngine manages all food ratings, storage, analytics,
 * and data retrieval for the Food Quality Rating System.
 */
class RatingEngine {
    private storageKey: string = 'fqrs_ratings';
    private foodKey: string = 'fqrs_foods';

    constructor() {
        this.initializeDefaultData();
    }

    // --- Storage Methods ---

    /**
     * Get all ratings from localStorage
     */
    getAllRatings(): FoodRating[] {
        const data = localStorage.getItem(this.storageKey);
        return data ? JSON.parse(data) : [];
    }

    /**
     * Save ratings to localStorage
     */
    private saveRatings(ratings: FoodRating[]): void {
        localStorage.setItem(this.storageKey, JSON.stringify(ratings));
    }

    /**
     * Get all food items from localStorage
     */
    getAllFoodItems(): FoodItem[] {
        const data = localStorage.getItem(this.foodKey);
        return data ? JSON.parse(data) : [];
    }

    /**
     * Save food items to localStorage
     */
    private saveFoodItems(foods: FoodItem[]): void {
        localStorage.setItem(this.foodKey, JSON.stringify(foods));
    }

    // --- CRUD Operations ---

    /**
     * Add a new food rating
     */
    addRating(rating: Omit<FoodRating, 'id' | 'date' | 'helpful'>): FoodRating {
        const ratings = this.getAllRatings();
        const newRating: FoodRating = {
            ...rating,
            id: this.generateId(),
            date: new Date().toISOString(),
            helpful: 0
        };
        ratings.unshift(newRating);
        this.saveRatings(ratings);
        return newRating;
    }

    /**
     * Delete a rating by ID
     */
    deleteRating(id: string): boolean {
        let ratings = this.getAllRatings();
        const initialLength = ratings.length;
        ratings = ratings.filter(r => r.id !== id);
        if (ratings.length < initialLength) {
            this.saveRatings(ratings);
            return true;
        }
        return false;
    }

    /**
     * Mark a rating as helpful
     */
    markHelpful(id: string): void {
        const ratings = this.getAllRatings();
        const rating = ratings.find(r => r.id === id);
        if (rating) {
            rating.helpful += 1;
            this.saveRatings(ratings);
        }
    }

    // --- Calculation Methods ---

    /**
     * Calculate overall rating from category ratings
     */
    calculateOverallRating(categories: CategoryRating): number {
        const { taste, freshness, presentation, value, hygiene } = categories;
        const weights = { taste: 0.3, freshness: 0.25, presentation: 0.15, value: 0.15, hygiene: 0.15 };
        const weighted = (taste * weights.taste) +
                         (freshness * weights.freshness) +
                         (presentation * weights.presentation) +
                         (value * weights.value) +
                         (hygiene * weights.hygiene);
        return Math.round(weighted * 10) / 10;
    }

    /**
     * Get average rating for a specific food item
     */
    getAverageRatingForFood(foodId: string): number {
        const ratings = this.getAllRatings().filter(r => r.foodItem.id === foodId);
        if (ratings.length === 0) return 0;
        const sum = ratings.reduce((acc, r) => acc + r.overallRating, 0);
        return Math.round((sum / ratings.length) * 10) / 10;
    }

    /**
     * Get top rated food items
     */
    getTopRated(limit: number = 5): { food: FoodItem; avgRating: number; ratingCount: number }[] {
        const ratings = this.getAllRatings();
        const foodMap = new Map<string, { food: FoodItem; total: number; count: number }>();

        ratings.forEach(r => {
            const key = r.foodItem.id;
            if (!foodMap.has(key)) {
                foodMap.set(key, { food: r.foodItem, total: 0, count: 0 });
            }
            const entry = foodMap.get(key)!;
            entry.total += r.overallRating;
            entry.count += 1;
        });

        return Array.from(foodMap.values())
            .map(entry => ({
                food: entry.food,
                avgRating: Math.round((entry.total / entry.count) * 10) / 10,
                ratingCount: entry.count
            }))
            .sort((a, b) => b.avgRating - a.avgRating)
            .slice(0, limit);
    }

    // --- Filtering & Search ---

    /**
     * Search and filter ratings
     */
    searchRatings(filters: SearchFilters): FoodRating[] {
        let ratings = this.getAllRatings();

        // Search query
        if (filters.query) {
            const q = filters.query.toLowerCase();
            ratings = ratings.filter(r =>
                r.foodItem.name.toLowerCase().includes(q) ||
                r.foodItem.restaurant.toLowerCase().includes(q) ||
                r.review.toLowerCase().includes(q)
            );
        }

        // Category filter
        if (filters.category !== "all") {
            ratings = ratings.filter(r => r.foodItem.category === filters.category);
        }

        // Min rating filter
        if (filters.minRating > 0) {
            ratings = ratings.filter(r => r.overallRating >= filters.minRating);
        }

        // Sorting
        ratings.sort((a, b) => {
            let comparison = 0;
            switch (filters.sortBy) {
                case "rating":
                    comparison = a.overallRating - b.overallRating;
                    break;
                case "date":
                    comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
                    break;
                case "name":
                    comparison = a.foodItem.name.localeCompare(b.foodItem.name);
                    break;
            }
            return filters.sortOrder === "desc" ? -comparison : comparison;
        });

        return ratings;
    }

    /**
     * Get ratings by category
     */
    getRatingsByCategory(category: FoodCategory): FoodRating[] {
        return this.getAllRatings().filter(r => r.foodItem.category === category);
    }

    // --- Analytics ---

    /**
     * Generate analytics data for the dashboard
     */
    getAnalytics(): AnalyticsData {
        const ratings = this.getAllRatings();
        const foods = this.getAllFoodItems();

        const totalRatings = ratings.length;
        const totalFoodItems = foods.length;
        const averageRating = totalRatings > 0
            ? Math.round((ratings.reduce((s, r) => s + r.overallRating, 0) / totalRatings) * 10) / 10
            : 0;

        // Rating Distribution
        const ratingDistribution: RatingDistribution = {
            oneStar: ratings.filter(r => r.overallRating >= 0.5 && r.overallRating < 1.5).length,
            twoStar: ratings.filter(r => r.overallRating >= 1.5 && r.overallRating < 2.5).length,
            threeStar: ratings.filter(r => r.overallRating >= 2.5 && r.overallRating < 3.5).length,
            fourStar: ratings.filter(r => r.overallRating >= 3.5 && r.overallRating < 4.5).length,
            fiveStar: ratings.filter(r => r.overallRating >= 4.5).length
        };

        // Category Averages
        const categoryAverages: CategoryRating = {
            taste: 0, freshness: 0, presentation: 0, value: 0, hygiene: 0
        };
        if (totalRatings > 0) {
            ratings.forEach(r => {
                categoryAverages.taste += r.categoryRatings.taste;
                categoryAverages.freshness += r.categoryRatings.freshness;
                categoryAverages.presentation += r.categoryRatings.presentation;
                categoryAverages.value += r.categoryRatings.value;
                categoryAverages.hygiene += r.categoryRatings.hygiene;
            });
            categoryAverages.taste = Math.round((categoryAverages.taste / totalRatings) * 10) / 10;
            categoryAverages.freshness = Math.round((categoryAverages.freshness / totalRatings) * 10) / 10;
            categoryAverages.presentation = Math.round((categoryAverages.presentation / totalRatings) * 10) / 10;
            categoryAverages.value = Math.round((categoryAverages.value / totalRatings) * 10) / 10;
            categoryAverages.hygiene = Math.round((categoryAverages.hygiene / totalRatings) * 10) / 10;
        }

        // Top rated
        const topRatedItems = this.getTopRated(5).map(t => t.food);

        return {
            totalRatings,
            totalFoodItems,
            averageRating,
            topRatedItems,
            ratingDistribution,
            categoryAverages,
            recentActivity: this.getRecentActivity(),
            monthlyTrends: this.getMonthlyTrends()
        };
    }

    /**
     * Get recent activity feed
     */
    private getRecentActivity(): ActivityItem[] {
        const ratings = this.getAllRatings().slice(0, 8);
        return ratings.map(r => ({
            id: r.id,
            type: "rating" as const,
            message: `<strong>${r.reviewerName}</strong> rated <strong>${r.foodItem.name}</strong> ${r.overallRating}/5`,
            timestamp: r.date,
            icon: "⭐"
        }));
    }

    /**
     * Get monthly trends for charts
     */
    private getMonthlyTrends(): MonthlyTrend[] {
        const ratings = this.getAllRatings();
        const monthMap = new Map<string, { total: number; sum: number }>();
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

        ratings.forEach(r => {
            const d = new Date(r.date);
            const key = `${months[d.getMonth()]} ${d.getFullYear()}`;
            if (!monthMap.has(key)) {
                monthMap.set(key, { total: 0, sum: 0 });
            }
            const entry = monthMap.get(key)!;
            entry.total += 1;
            entry.sum += r.overallRating;
        });

        return Array.from(monthMap.entries()).map(([month, data]) => ({
            month,
            totalRatings: data.total,
            averageScore: Math.round((data.sum / data.total) * 10) / 10
        })).slice(-6);
    }

    // --- Utility Methods ---

    /**
     * Generate unique ID
     */
    private generateId(): string {
        return `fqrs_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    }

    /**
     * Format date to readable string
     */
    static formatDate(isoString: string): string {
        const date = new Date(isoString);
        const now = new Date();
        const diff = now.getTime() - date.getTime();
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);

        if (minutes < 1) return 'Just now';
        if (minutes < 60) return `${minutes}m ago`;
        if (hours < 24) return `${hours}h ago`;
        if (days < 7) return `${days}d ago`;
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }

    /**
     * Generate star HTML string
     */
    static generateStars(rating: number): string {
        let html = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= Math.floor(rating)) {
                html += '<span class="star">★</span>';
            } else if (i - 0.5 <= rating) {
                html += '<span class="star">★</span>';
            } else {
                html += '<span class="star star-empty">☆</span>';
            }
        }
        return html;
    }

    /**
     * Initialize default sample data if none exists
     */
    private initializeDefaultData(): void {
        if (this.getAllRatings().length > 0) return;

        const sampleFoods: FoodItem[] = [
            { id: 'f1', name: 'Margherita Pizza', category: FoodCategory.Italian, emoji: '🍕', restaurant: 'La Bella Italia', dateAdded: '2026-06-01' },
            { id: 'f2', name: 'Sushi Platter', category: FoodCategory.Asian, emoji: '🍣', restaurant: 'Tokyo Garden', dateAdded: '2026-06-05' },
            { id: 'f3', name: 'Gourmet Burger', category: FoodCategory.FastFood, emoji: '🍔', restaurant: 'Burger Craft', dateAdded: '2026-06-10' },
            { id: 'f4', name: 'Pad Thai', category: FoodCategory.Asian, emoji: '🍜', restaurant: 'Thai Orchid', dateAdded: '2026-06-12' },
            { id: 'f5', name: 'Tiramisu', category: FoodCategory.Desserts, emoji: '🍰', restaurant: 'Sweet Haven', dateAdded: '2026-06-15' },
            { id: 'f6', name: 'Grilled Salmon', category: FoodCategory.SeaFood, emoji: '🐟', restaurant: 'Ocean Blue', dateAdded: '2026-06-18' },
            { id: 'f7', name: 'Tacos Al Pastor', category: FoodCategory.Mexican, emoji: '🌮', restaurant: 'Casa de Tacos', dateAdded: '2026-06-20' },
            { id: 'f8', name: 'Chicken Biryani', category: FoodCategory.Indian, emoji: '🍛', restaurant: 'Spice Route', dateAdded: '2026-06-22' },
            { id: 'f9', name: 'Caesar Salad', category: FoodCategory.Healthy, emoji: '🥗', restaurant: 'Green Bowl', dateAdded: '2026-06-25' },
            { id: 'f10', name: 'Croissant', category: FoodCategory.Bakery, emoji: '🥐', restaurant: 'Le Petit Boulangerie', dateAdded: '2026-06-28' },
            { id: 'f11', name: 'Matcha Latte', category: FoodCategory.Beverages, emoji: '🍵', restaurant: 'Zen Café', dateAdded: '2026-07-01' },
            { id: 'f12', name: 'Lobster Thermidor', category: FoodCategory.FineDining, emoji: '🦞', restaurant: 'The Grand Table', dateAdded: '2026-07-03' }
        ];

        this.saveFoodItems(sampleFoods);

        const sampleRatings: FoodRating[] = [
            {
                id: 'r1', foodItem: sampleFoods[0],
                categoryRatings: { taste: 5, freshness: 4, presentation: 5, value: 4, hygiene: 5 },
                overallRating: 4.7, review: 'Absolutely divine pizza! The crust was perfectly crispy with a beautiful char. Fresh mozzarella melted beautifully over the vibrant tomato sauce. A must-try!',
                reviewerName: 'Alex Chen', date: '2026-07-10T10:30:00Z', helpful: 12
            },
            {
                id: 'r2', foodItem: sampleFoods[1],
                categoryRatings: { taste: 5, freshness: 5, presentation: 5, value: 3, hygiene: 5 },
                overallRating: 4.6, review: 'The freshest sushi I have ever had. Each piece was crafted with precision. The fish melted on my tongue. Slightly expensive but worth every penny.',
                reviewerName: 'Sarah Kim', date: '2026-07-09T14:00:00Z', helpful: 8
            },
            {
                id: 'r3', foodItem: sampleFoods[2],
                categoryRatings: { taste: 4, freshness: 4, presentation: 3, value: 5, hygiene: 4 },
                overallRating: 4.1, review: 'Juicy, flavorful, and great value. The patty was cooked to perfection. The brioche bun added a nice touch. Could improve on the presentation side.',
                reviewerName: 'Mark Johnson', date: '2026-07-08T18:45:00Z', helpful: 5
            },
            {
                id: 'r4', foodItem: sampleFoods[3],
                categoryRatings: { taste: 4, freshness: 4, presentation: 4, value: 5, hygiene: 4 },
                overallRating: 4.2, review: 'Authentic flavors with the perfect balance of sweet, sour, and savory. The noodles had a great texture and the peanut topping was crunchy.',
                reviewerName: 'Emily Wang', date: '2026-07-07T12:15:00Z', helpful: 6
            },
            {
                id: 'r5', foodItem: sampleFoods[4],
                categoryRatings: { taste: 5, freshness: 5, presentation: 5, value: 4, hygiene: 5 },
                overallRating: 4.8, review: 'The best tiramisu in town! Layers of espresso-soaked ladyfingers with the creamiest mascarpone. Presentation was Instagram-worthy.',
                reviewerName: 'Isabella Romano', date: '2026-07-06T20:00:00Z', helpful: 15
            },
            {
                id: 'r6', foodItem: sampleFoods[5],
                categoryRatings: { taste: 5, freshness: 5, presentation: 4, value: 3, hygiene: 5 },
                overallRating: 4.4, review: 'Perfectly grilled with a beautiful crust outside and flaky inside. The lemon butter sauce was exquisite. A fine dining experience.',
                reviewerName: 'David Lee', date: '2026-07-05T19:30:00Z', helpful: 9
            },
            {
                id: 'r7', foodItem: sampleFoods[6],
                categoryRatings: { taste: 5, freshness: 4, presentation: 4, value: 5, hygiene: 4 },
                overallRating: 4.5, review: 'Incredible street food! The marinated pork was smoky and tender, the pineapple added a sweet twist. The salsa verde was fire!',
                reviewerName: 'Carlos Mendez', date: '2026-07-04T13:00:00Z', helpful: 11
            },
            {
                id: 'r8', foodItem: sampleFoods[7],
                categoryRatings: { taste: 5, freshness: 5, presentation: 4, value: 5, hygiene: 5 },
                overallRating: 4.8, review: 'Aromatic, flavorful, and perfectly spiced. Each grain of rice was separate and infused with the rich masala. The raita complemented perfectly.',
                reviewerName: 'Priya Sharma', date: '2026-07-03T11:00:00Z', helpful: 14
            },
            {
                id: 'r9', foodItem: sampleFoods[8],
                categoryRatings: { taste: 3, freshness: 5, presentation: 4, value: 4, hygiene: 5 },
                overallRating: 3.9, review: 'Fresh and healthy with crisp romaine lettuce and a tangy dressing. The croutons were homemade. Wish the portion was bigger.',
                reviewerName: 'Rachel Green', date: '2026-07-02T15:30:00Z', helpful: 3
            },
            {
                id: 'r10', foodItem: sampleFoods[9],
                categoryRatings: { taste: 5, freshness: 5, presentation: 5, value: 4, hygiene: 5 },
                overallRating: 4.8, review: 'Flaky, buttery, and golden perfection. The layers were impossibly thin and the interior was soft as a cloud. French baking at its finest.',
                reviewerName: 'Pierre Dubois', date: '2026-07-01T08:00:00Z', helpful: 10
            },
            {
                id: 'r11', foodItem: sampleFoods[10],
                categoryRatings: { taste: 4, freshness: 5, presentation: 5, value: 4, hygiene: 5 },
                overallRating: 4.5, review: 'Smooth, earthy, and beautifully presented with latte art. The matcha was ceremonial grade - you could tell. Zen atmosphere too.',
                reviewerName: 'Yuki Tanaka', date: '2026-06-30T09:45:00Z', helpful: 7
            },
            {
                id: 'r12', foodItem: sampleFoods[11],
                categoryRatings: { taste: 5, freshness: 5, presentation: 5, value: 2, hygiene: 5 },
                overallRating: 4.3, review: 'An opulent dish that showcased the lobster beautifully. The cream sauce was rich without being heavy. Price was steep but it is fine dining after all.',
                reviewerName: 'James Whitfield', date: '2026-06-29T20:15:00Z', helpful: 4
            }
        ];

        this.saveRatings(sampleRatings);
    }
}
