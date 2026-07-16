package com.foodrate.backend.config;

import com.foodrate.backend.domain.CategoryRating;
import com.foodrate.backend.domain.FoodItem;
import com.foodrate.backend.domain.FoodRating;
import com.foodrate.backend.repository.FoodItemRepository;
import com.foodrate.backend.repository.FoodRatingRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initDatabase(FoodItemRepository foodItemRepository, FoodRatingRepository foodRatingRepository) {
        return args -> {
            if (foodItemRepository.count() == 0) {
                List<FoodItem> foods = new ArrayList<>();

                // Italian (5)
                foods.add(new FoodItem("f1",  "Margherita Pizza",       "Italian",     "🍕", "La Bella Italia",       "", "2026-06-01"));
                foods.add(new FoodItem("f2",  "Fettuccine Alfredo",     "Italian",     "🍝", "Trattoria Roma",        "", "2026-06-02"));
                foods.add(new FoodItem("f3",  "Bruschetta",             "Italian",     "🥖", "Olive Garden Bistro",   "", "2026-06-03"));
                foods.add(new FoodItem("f4",  "Risotto al Funghi",      "Italian",     "🍚", "Cucina Toscana",        "", "2026-06-04"));
                foods.add(new FoodItem("f5",  "Lasagna Bolognese",      "Italian",     "🧀", "Nonna's Kitchen",       "", "2026-06-05"));

                // Asian (5)
                foods.add(new FoodItem("f6",  "Sushi Platter",          "Asian",       "🍣", "Tokyo Garden",          "", "2026-06-06"));
                foods.add(new FoodItem("f7",  "Pad Thai",               "Asian",       "🍜", "Thai Orchid",           "", "2026-06-07"));
                foods.add(new FoodItem("f8",  "Ramen Tonkotsu",         "Asian",       "🍜", "Ichiraku Ramen",        "", "2026-06-08"));
                foods.add(new FoodItem("f9",  "Dim Sum Basket",         "Asian",       "🥟", "Dragon Palace",         "", "2026-06-09"));
                foods.add(new FoodItem("f10", "Korean Bibimbap",        "Asian",       "🍲", "Seoul Kitchen",         "", "2026-06-10"));

                // Fast Food (4)
                foods.add(new FoodItem("f11", "Gourmet Burger",         "Fast Food",   "🍔", "Burger Craft",          "", "2026-06-11"));
                foods.add(new FoodItem("f12", "Crispy Fried Chicken",   "Fast Food",   "🍗", "Golden Crust",          "", "2026-06-12"));
                foods.add(new FoodItem("f13", "Loaded Nachos",          "Fast Food",   "🧀", "Nacho Libre",           "", "2026-06-13"));
                foods.add(new FoodItem("f14", "Hot Dog Deluxe",         "Fast Food",   "🌭", "Frank's Stand",         "", "2026-06-14"));

                // Mexican (4)
                foods.add(new FoodItem("f15", "Tacos Al Pastor",        "Mexican",     "🌮", "Casa de Tacos",         "", "2026-06-15"));
                foods.add(new FoodItem("f16", "Chicken Burrito Bowl",   "Mexican",     "🌯", "Chipotle Fresh",        "", "2026-06-16"));
                foods.add(new FoodItem("f17", "Churros con Chocolate",  "Mexican",     "🍫", "El Mexicano",           "", "2026-06-17"));
                foods.add(new FoodItem("f18", "Guacamole & Chips",      "Mexican",     "🥑", "Avocado Fiesta",        "", "2026-06-18"));

                // Indian (5)
                foods.add(new FoodItem("f19", "Chicken Biryani",        "Indian",      "🍛", "Spice Route",           "", "2026-06-19"));
                foods.add(new FoodItem("f20", "Butter Chicken",         "Indian",      "🍗", "Tandoori Palace",       "", "2026-06-20"));
                foods.add(new FoodItem("f21", "Masala Dosa",            "Indian",      "🫓", "South Spice",           "", "2026-06-21"));
                foods.add(new FoodItem("f22", "Paneer Tikka",           "Indian",      "🧀", "Saffron Grill",         "", "2026-06-22"));
                foods.add(new FoodItem("f23", "Chole Bhature",         "Indian",      "🫘", "Delhi Darbar",          "", "2026-06-23"));

                // Desserts (5)
                foods.add(new FoodItem("f24", "Tiramisu",               "Desserts",    "🍰", "Sweet Haven",           "", "2026-06-24"));
                foods.add(new FoodItem("f25", "Chocolate Lava Cake",    "Desserts",    "🍫", "Cocoa Dreams",          "", "2026-06-25"));
                foods.add(new FoodItem("f26", "Crème Brûlée",          "Desserts",    "🍮", "Patisserie Luxe",       "", "2026-06-26"));
                foods.add(new FoodItem("f27", "New York Cheesecake",    "Desserts",    "🍰", "Baker's Dozen",         "", "2026-06-27"));
                foods.add(new FoodItem("f28", "Mango Sticky Rice",      "Desserts",    "🥭", "Bangkok Sweet",         "", "2026-06-28"));

                // Sea Food (4)
                foods.add(new FoodItem("f29", "Grilled Salmon",         "Sea Food",    "🐟", "Ocean Blue",            "", "2026-06-29"));
                foods.add(new FoodItem("f30", "Lobster Thermidor",      "Sea Food",    "🦞", "The Grand Table",       "", "2026-06-30"));
                foods.add(new FoodItem("f31", "Shrimp Scampi",          "Sea Food",    "🦐", "Coral Reef Grill",      "", "2026-07-01"));
                foods.add(new FoodItem("f32", "Fish & Chips",           "Sea Food",    "🐠", "The Dockyard",          "", "2026-07-02"));

                // Healthy (4)
                foods.add(new FoodItem("f33", "Caesar Salad",           "Healthy",     "🥗", "Green Bowl",            "", "2026-07-03"));
                foods.add(new FoodItem("f34", "Acai Bowl",              "Healthy",     "🫐", "Vitality Café",         "", "2026-07-04"));
                foods.add(new FoodItem("f35", "Quinoa Buddha Bowl",     "Healthy",     "🥬", "Nourish Kitchen",       "", "2026-07-05"));
                foods.add(new FoodItem("f36", "Avocado Toast",          "Healthy",     "🥑", "Brunch & Co.",          "", "2026-07-06"));

                // Bakery (4)
                foods.add(new FoodItem("f37", "Croissant",              "Bakery",      "🥐", "Le Petit Boulangerie",  "", "2026-07-07"));
                foods.add(new FoodItem("f38", "Cinnamon Roll",          "Bakery",      "🍩", "Dough & Co.",           "", "2026-07-08"));
                foods.add(new FoodItem("f39", "Sourdough Bread",        "Bakery",      "🍞", "Artisan Bakes",         "", "2026-07-09"));
                foods.add(new FoodItem("f40", "Blueberry Muffin",       "Bakery",      "🧁", "Morning Glory",         "", "2026-07-10"));

                // Beverages (4)
                foods.add(new FoodItem("f41", "Matcha Latte",           "Beverages",   "🍵", "Zen Café",              "", "2026-07-11"));
                foods.add(new FoodItem("f42", "Mango Smoothie",         "Beverages",   "🥤", "Tropical Bliss",        "", "2026-07-12"));
                foods.add(new FoodItem("f43", "Espresso Macchiato",     "Beverages",   "☕", "Café Nero",             "", "2026-07-13"));
                foods.add(new FoodItem("f44", "Fresh Watermelon Juice", "Beverages",   "🍉", "Juicy Spot",            "", "2026-07-14"));

                // Fine Dining (4)
                foods.add(new FoodItem("f45", "Wagyu Steak",            "Fine Dining", "🥩", "Prime Cut House",       "", "2026-07-15"));
                foods.add(new FoodItem("f46", "Truffle Risotto",        "Fine Dining", "🍄", "Château Blanc",         "", "2026-07-16"));
                foods.add(new FoodItem("f47", "Duck Confit",            "Fine Dining", "🦆", "Le Jardin",             "", "2026-07-17"));
                foods.add(new FoodItem("f48", "Foie Gras Terrine",      "Fine Dining", "🍷", "Maison Dorée",          "", "2026-07-18"));

                // Street Food (3)
                foods.add(new FoodItem("f49", "Pani Puri",              "Street Food", "🫕", "Chaat Corner",           "", "2026-07-19"));
                foods.add(new FoodItem("f50", "Falafel Wrap",           "Street Food", "🧆", "Mediterranean Bites",    "", "2026-07-20"));

                foodItemRepository.saveAll(foods);

                // --- Sample Ratings (one per food) ---
                if (foodRatingRepository.count() == 0) {
                    Instant now = Instant.now();
                    List<FoodRating> ratings = new ArrayList<>();

                    Object[][] ratingData = {
                        {"f1",  5,4,5,4,5, 4.7, "Absolutely divine pizza! Crispy crust, fresh mozzarella, vibrant tomato sauce.", "Alex Chen"},
                        {"f2",  4,4,5,4,5, 4.3, "Creamy and rich alfredo sauce that coats each strand of pasta perfectly.", "Maria Lopez"},
                        {"f3",  4,5,4,5,5, 4.5, "Fresh tomatoes and basil on perfectly toasted bread. Simple yet delicious.", "Giovanni Rossi"},
                        {"f4",  5,5,5,3,5, 4.5, "Earthy mushroom risotto cooked to creamy perfection. Worth every bite.", "Emma Watson"},
                        {"f5",  5,4,4,4,5, 4.4, "Layers of rich meat sauce and pasta with golden cheese on top.", "James Brown"},
                        {"f6",  5,5,5,3,5, 4.6, "The freshest sushi I have ever had. Each piece crafted with precision.", "Sarah Kim"},
                        {"f7",  4,4,4,5,4, 4.2, "Authentic flavors with perfect balance of sweet, sour, and savory.", "Emily Wang"},
                        {"f8",  5,5,4,4,5, 4.6, "Rich pork bone broth with perfectly chewy noodles. Heavenly comfort food.", "Kenji Yamamoto"},
                        {"f9",  4,5,5,4,5, 4.5, "Delicate dumplings bursting with flavor. The har gow was outstanding.", "Lily Chen"},
                        {"f10", 5,4,5,5,4, 4.6, "Colorful, nutritious, and absolutely delicious. The gochujang sauce is fire!", "Min-Jun Park"},
                        {"f11", 4,4,3,5,4, 4.1, "Juicy patty cooked to perfection. The brioche bun adds a nice touch.", "Mark Johnson"},
                        {"f12", 5,4,4,5,4, 4.5, "Extra crispy golden coating with juicy tender meat inside. Addictive!", "David Lee"},
                        {"f13", 4,3,4,5,4, 4.0, "Loaded with cheese, jalapeños, and sour cream. Great for sharing.", "Jake Turner"},
                        {"f14", 3,4,3,5,4, 3.7, "Classic street-style hot dog with all the fixings. Solid comfort food.", "Tom Wilson"},
                        {"f15", 5,4,4,5,4, 4.5, "Incredible smoky marinated pork with sweet pineapple twist.", "Carlos Mendez"},
                        {"f16", 4,5,4,5,5, 4.5, "Fresh ingredients, perfectly seasoned rice, and generous portions.", "Sofia Martinez"},
                        {"f17", 5,4,5,4,5, 4.5, "Hot crispy churros dipped in rich dark chocolate. Pure indulgence.", "Isabella Garcia"},
                        {"f18", 4,5,4,5,5, 4.5, "The creamiest guacamole with perfectly salted tortilla chips.", "Diego Hernandez"},
                        {"f19", 5,5,4,5,5, 4.8, "Aromatic, flavorful, and perfectly spiced. Every grain infused with masala.", "Priya Sharma"},
                        {"f20", 5,4,5,4,5, 4.6, "Velvety tomato-butter gravy with tender chicken. Restaurant quality!", "Rahul Patel"},
                        {"f21", 4,5,4,5,5, 4.5, "Crispy dosa with spicy potato filling and coconut chutney. Perfect breakfast.", "Ananya Iyer"},
                        {"f22", 5,5,5,4,5, 4.8, "Smoky chargrilled paneer cubes with mint chutney. Vegetarian perfection!", "Vikram Singh"},
                        {"f23", 4,4,3,5,4, 4.1, "Spicy chickpea curry with fluffy fried bread. A hearty North Indian classic.", "Neha Gupta"},
                        {"f24", 5,5,5,4,5, 4.8, "Best tiramisu in town! Espresso-soaked ladyfingers with creamiest mascarpone.", "Isabella Romano"},
                        {"f25", 5,5,5,3,5, 4.5, "Molten chocolate center that flows like lava. A chocolate lover's dream.", "Pierre Dubois"},
                        {"f26", 5,5,5,3,5, 4.5, "Perfectly caramelized sugar crust over silky custard. French elegance.", "Claire Fontaine"},
                        {"f27", 4,4,4,4,5, 4.2, "Dense, creamy, and tangy. The graham cracker crust is perfection.", "Rachel Green"},
                        {"f28", 5,5,5,5,5, 5.0, "Sweet coconut sticky rice with ripe mango. Tropical paradise on a plate!", "Somchai Rattana"},
                        {"f29", 5,5,4,3,5, 4.4, "Perfectly grilled with beautiful crust and flaky inside. Exquisite!", "David Lee"},
                        {"f30", 5,5,5,2,5, 4.3, "Opulent dish showcasing lobster beautifully. Cream sauce is perfection.", "James Whitfield"},
                        {"f31", 4,5,4,4,5, 4.3, "Garlic butter shrimp that melts in your mouth. Elegant simplicity.", "Anna Schmidt"},
                        {"f32", 4,4,3,5,4, 4.1, "Crispy battered fish with chunky chips and mushy peas. British classic!", "Oliver Banks"},
                        {"f33", 3,5,4,4,5, 3.9, "Fresh crisp romaine with tangy dressing and homemade croutons.", "Rachel Green"},
                        {"f34", 5,5,5,4,5, 4.8, "Vibrant purple bowl topped with fresh fruits and granola. Instagram-worthy!", "Luna Rivera"},
                        {"f35", 4,5,4,5,5, 4.5, "Perfectly balanced bowl with roasted vegetables and tahini dressing.", "Maya Patel"},
                        {"f36", 4,5,5,4,5, 4.5, "Perfectly ripe avocado on sourdough with poached egg. Brunch goals!", "Sophie Adams"},
                        {"f37", 5,5,5,4,5, 4.8, "Flaky, buttery, golden perfection. French baking at its finest.", "Pierre Dubois"},
                        {"f38", 5,4,5,4,5, 4.5, "Warm gooey cinnamon roll with cream cheese frosting. Heaven!", "Amy Johnson"},
                        {"f39", 4,5,4,4,5, 4.3, "Perfect tangy sourdough with crispy crust and airy interior.", "Lars Eriksson"},
                        {"f40", 4,5,4,5,5, 4.5, "Bursting with juicy blueberries and topped with crunchy streusel.", "Hannah Baker"},
                        {"f41", 4,5,5,4,5, 4.5, "Smooth, earthy, and beautifully presented with latte art.", "Yuki Tanaka"},
                        {"f42", 5,5,4,5,5, 4.8, "Thick, creamy mango smoothie that tastes like tropical sunshine.", "Amara Osei"},
                        {"f43", 5,4,4,4,5, 4.4, "Bold espresso with just the right amount of foam. Perfect pick-me-up.", "Marco Bellini"},
                        {"f44", 4,5,4,5,5, 4.5, "Refreshing, sweet, and perfectly chilled. Best summer drink ever.", "Noah Davis"},
                        {"f45", 5,5,5,2,5, 4.3, "Melt-in-your-mouth Wagyu with incredible marbling. Worth the splurge.", "Alexander Volkov"},
                        {"f46", 5,5,5,3,5, 4.5, "Luxurious truffle aroma with perfectly cooked arborio rice.", "Julien Moreau"},
                        {"f47", 5,5,5,3,5, 4.5, "Tender duck leg with crispy skin. French bistro perfection.", "Charlotte Dupont"},
                        {"f48", 5,5,5,2,5, 4.3, "Delicate and rich with beautiful presentation. A gourmet masterpiece.", "Victoria Sterling"},
                        {"f49", 5,4,3,5,3, 4.2, "Crispy shells filled with spicy tangy water. Explosion of flavors!", "Arjun Verma"},
                        {"f50", 4,5,4,5,5, 4.5, "Crispy falafel with creamy tahini and fresh veggies in warm pita.", "Omar Hassan"},
                    };

                    for (int i = 0; i < ratingData.length; i++) {
                        Object[] d = ratingData[i];
                        String foodId = (String) d[0];
                        FoodItem food = foods.stream().filter(f -> f.getId().equals(foodId)).findFirst().orElse(null);
                        if (food == null) continue;

                        CategoryRating cr = new CategoryRating((int)d[1], (int)d[2], (int)d[3], (int)d[4], (int)d[5]);
                        FoodRating r = new FoodRating(
                            UUID.randomUUID().toString(),
                            food, cr,
                            (double) d[6],
                            (String) d[7],
                            (String) d[8],
                            now.minus(i, ChronoUnit.HOURS).toString(),
                            (int)(Math.random() * 20)
                        );
                        ratings.add(r);
                    }

                    foodRatingRepository.saveAll(ratings);
                }
            }
        };
    }
}
