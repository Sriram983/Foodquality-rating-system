from docx import Document
from docx.shared import Pt, Inches, Cm, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn
import datetime

doc = Document()

# ============================================
# Page Setup - 1 inch margins all around
# ============================================
for section in doc.sections:
    section.top_margin = Inches(1)
    section.bottom_margin = Inches(1)
    section.left_margin = Inches(1)
    section.right_margin = Inches(1)

# ============================================
# Helper Functions
# ============================================
FONT_NAME = 'Times New Roman'
HEADING_SIZE = Pt(16)  # 203200 EMU = 16pt
BODY_SIZE = Pt(14)     # 177800 EMU = 14pt

def add_heading_text(text, bold=True, size=HEADING_SIZE, alignment=WD_ALIGN_PARAGRAPH.CENTER):
    para = doc.add_paragraph()
    para.alignment = alignment
    run = para.add_run(text)
    run.font.name = FONT_NAME
    run.font.size = size
    run.font.bold = bold
    run._element.rPr.rFonts.set(qn('w:eastAsia'), FONT_NAME)
    return para

def add_body_text(text, bold=False, alignment=WD_ALIGN_PARAGRAPH.JUSTIFY):
    para = doc.add_paragraph()
    para.alignment = alignment
    para.paragraph_format.line_spacing = 1.5
    run = para.add_run(text)
    run.font.name = FONT_NAME
    run.font.size = BODY_SIZE
    run.font.bold = bold
    run._element.rPr.rFonts.set(qn('w:eastAsia'), FONT_NAME)
    return para

def add_bold_body(text, alignment=WD_ALIGN_PARAGRAPH.LEFT):
    return add_body_text(text, bold=True, alignment=alignment)

def add_bullet(text):
    para = doc.add_paragraph()
    para.paragraph_format.line_spacing = 1.5
    run = para.add_run(text)
    run.font.name = FONT_NAME
    run.font.size = BODY_SIZE
    run._element.rPr.rFonts.set(qn('w:eastAsia'), FONT_NAME)
    return para

def add_empty_lines(count=1):
    for _ in range(count):
        para = doc.add_paragraph()
        run = para.add_run('')
        run.font.size = BODY_SIZE

def add_page_break():
    doc.add_page_break()

# ============================================
# PAGE 1: TITLE PAGE
# ============================================
add_empty_lines(3)
add_heading_text('PROJECT BUILDING TRAINING REPORT')
add_empty_lines(2)
add_heading_text('FOOD QUALITY RATING SYSTEM')
add_bold_body('FoodRate - Food Quality Rating & Comparison Platform', alignment=WD_ALIGN_PARAGRAPH.CENTER)
add_empty_lines(2)
add_heading_text('Submitted By')
add_bold_body('                                        NAME: RATHAN RAJ M', alignment=WD_ALIGN_PARAGRAPH.LEFT)
add_bold_body('Register Number: 2303737710421040', alignment=WD_ALIGN_PARAGRAPH.LEFT)
add_bold_body('                      Department: Computer Science and Engineering', alignment=WD_ALIGN_PARAGRAPH.LEFT)
add_bold_body('                                 College Name: K.S.Rangasamy College Of Technology', alignment=WD_ALIGN_PARAGRAPH.LEFT)
add_empty_lines(2)
add_heading_text('Training Details')
add_bold_body('Organization: R SEQUENCE', alignment=WD_ALIGN_PARAGRAPH.LEFT)
add_bold_body('                                              Training Duration: 10 Days', alignment=WD_ALIGN_PARAGRAPH.LEFT)
add_bold_body('                                              Start Date: 06-07-2026', alignment=WD_ALIGN_PARAGRAPH.LEFT)
add_bold_body('                                              End Date: 16-07-2026', alignment=WD_ALIGN_PARAGRAPH.LEFT)
add_bold_body('                                              Mentor Name: Nitisri S', alignment=WD_ALIGN_PARAGRAPH.LEFT)

# ============================================
# PAGE 2: ACKNOWLEDGEMENT
# ============================================
add_page_break()
add_heading_text('Acknowledgement')
add_empty_lines(1)
add_body_text('I would like to express my sincere gratitude to my mentor, Nitisri S, for their invaluable guidance, patience, and encouragement throughout the duration of this training. Their expertise and insights were instrumental in shaping the development of this project.')
add_body_text('I am equally thankful to R SEQUENCE for providing this opportunity and the resources necessary to undertake hands-on, industry-oriented training. This experience has been vital in bridging the gap between academic knowledge and real-world application.')
add_bold_body('I extend my heartfelt thanks to the faculty members of the Computer Science and Engineering department at K.S.Rangasamy College of Technology for their continuous support, academic guidance, and encouragement.')
add_body_text('Finally, I would like to thank my teammates, peers, and family for their constant motivation and support, without which this project would not have been possible.')

# ============================================
# PAGE 3: TABLE OF CONTENTS
# ============================================
add_page_break()
add_heading_text('Table of Contents')
add_empty_lines(1)

toc_items = [
    ('1.', 'Introduction'),
    ('2.', 'Project Overview'),
    ('3.', 'Objectives'),
    ('4.', 'Technology Stack'),
    ('5.', 'System Architecture'),
    ('6.', 'Modules and Features'),
    ('7.', 'Database Design'),
    ('8.', 'Screenshots'),
    ('9.', 'Challenges Faced'),
    ('10.', 'Learning Outcomes'),
    ('11.', 'Future Enhancements'),
    ('12.', 'Conclusion'),
    ('', 'References'),
    ('', 'Appendix'),
]

for num, title in toc_items:
    text = f'{num} {title}' if num else title
    add_body_text(text, bold=True, alignment=WD_ALIGN_PARAGRAPH.LEFT)

# ============================================
# 1. INTRODUCTION
# ============================================
add_page_break()
add_heading_text('1. Introduction', alignment=WD_ALIGN_PARAGRAPH.LEFT)
add_empty_lines(1)
add_body_text('The Food Quality Rating System (FoodRate) is a full-stack web application designed to help users rate, review, and compare food items from various restaurants. In today\'s digital world, consumers increasingly rely on online reviews and ratings to make dining decisions. This project addresses that need by providing a comprehensive platform where food enthusiasts can share their experiences and make informed choices.')
add_body_text('This project was developed as part of a 10-day project-building training program at R SEQUENCE. The application demonstrates the integration of modern web technologies including Java Spring Boot for the backend, SQLite for the database, and HTML/CSS/JavaScript for a responsive frontend interface.')
add_body_text('The system implements a weighted rating algorithm that evaluates food items across five quality dimensions: Taste, Freshness, Presentation, Value for Money, and Hygiene. This multi-dimensional approach provides a more accurate and nuanced assessment compared to simple star ratings.')

# ============================================
# 2. PROJECT OVERVIEW
# ============================================
add_page_break()
add_heading_text('2. Project Overview', alignment=WD_ALIGN_PARAGRAPH.LEFT)
add_empty_lines(1)
add_body_text('The Food Quality Rating System is a monolithic full-stack web application built using the Spring Boot framework. The project follows the Model-View-Controller (MVC) architectural pattern and serves both the REST API backend and the static frontend from a single deployable unit.')
add_bold_body('Project Name: Food Quality Rating System (FoodRate)')
add_bold_body('Project Type: Full-Stack Web Application')
add_bold_body('Architecture: Monolithic (Spring Boot + Static Frontend)')
add_bold_body('Backend: Java 25, Spring Boot 4.1.0, Spring Data JPA')
add_bold_body('Frontend: HTML5, CSS3, Vanilla JavaScript')
add_bold_body('Database: SQLite (file-based, zero-configuration)')
add_bold_body('Build Tool: Apache Maven')
add_body_text('The application features 50 pre-seeded food items across 12 cuisine categories, each with sample ratings to demonstrate the system\'s analytical capabilities. Users can rate food items, browse all ratings, view a leaderboard of top-rated foods, and compare any two food items side by side.')

# ============================================
# 3. OBJECTIVES
# ============================================
add_page_break()
add_heading_text('3. Objectives', alignment=WD_ALIGN_PARAGRAPH.LEFT)
add_empty_lines(1)
add_body_text('The primary objectives of the Food Quality Rating System are as follows:')
objectives = [
    'Develop a responsive and visually appealing food quality rating platform.',
    'Implement a multi-dimensional rating system covering Taste, Freshness, Presentation, Value, and Hygiene.',
    'Build a RESTful API backend using Java Spring Boot for managing food items and ratings.',
    'Design and implement a lightweight SQLite database for persistent data storage.',
    'Create an interactive leaderboard that ranks food items based on community ratings.',
    'Develop a side-by-side food comparison feature with visual category breakdowns.',
    'Implement search, filter, and sort functionality for browsing ratings.',
    'Ensure the application runs from a single folder with a single command for ease of deployment.',
    'Follow best practices in full-stack web development including separation of concerns and clean code.',
    'Gain practical experience in building production-ready web applications.'
]
for obj in objectives:
    add_bullet(f'    \u2022  {obj}')

# ============================================
# 4. TECHNOLOGY STACK
# ============================================
add_page_break()
add_heading_text('4. Technology Stack', alignment=WD_ALIGN_PARAGRAPH.LEFT)
add_empty_lines(1)
add_body_text('The following technologies and tools were used in the development of this project:')
add_empty_lines(1)
add_bold_body('Frontend Technologies')
add_bullet('    \u2022  HTML5 - Page structure and semantic markup')
add_bullet('    \u2022  CSS3 - Styling with glassmorphism, gradients, and animations')
add_bullet('    \u2022  Vanilla JavaScript (ES6+) - Application logic, API communication, DOM manipulation')
add_bullet('    \u2022  Google Fonts (Inter, Outfit) - Modern typography')
add_empty_lines(1)
add_bold_body('Backend Technologies')
add_bullet('    \u2022  Java 25 - Primary programming language')
add_bullet('    \u2022  Spring Boot 4.1.0 - Application framework')
add_bullet('    \u2022  Spring Data JPA - Object-Relational Mapping (ORM)')
add_bullet('    \u2022  Hibernate 7.4.1 - JPA implementation')
add_bullet('    \u2022  Apache Tomcat 11 - Embedded web server')
add_empty_lines(1)
add_bold_body('Database')
add_bullet('    \u2022  SQLite 3.53 - Lightweight file-based relational database')
add_bullet('    \u2022  SQLite JDBC Driver - Java database connectivity')
add_bullet('    \u2022  Hibernate Community Dialects - SQLite dialect for Hibernate')
add_empty_lines(1)
add_bold_body('Development Tools')
add_bullet('    \u2022  Visual Studio Code - Code editor')
add_bullet('    \u2022  Apache Maven - Build automation and dependency management')
add_bullet('    \u2022  Maven Wrapper - Portable Maven execution without installation')
add_bullet('    \u2022  Git - Version control')

# ============================================
# 5. SYSTEM ARCHITECTURE
# ============================================
add_page_break()
add_heading_text('5. System Architecture', alignment=WD_ALIGN_PARAGRAPH.LEFT)
add_empty_lines(1)
add_body_text('The Food Quality Rating System follows a layered architecture pattern with clear separation of concerns. The entire application runs as a single Spring Boot process that serves both the API endpoints and the static frontend files.')
add_empty_lines(1)
add_bold_body('Architecture Layers:')
add_empty_lines(1)
add_bold_body('1. Presentation Layer (Frontend)')
add_body_text('The frontend consists of HTML pages, CSS stylesheets, and JavaScript files located in the src/main/resources/static directory. These files are automatically served by Spring Boot\'s embedded Tomcat server. The JavaScript application communicates with the backend through RESTful API calls using the Fetch API.')
add_empty_lines(1)
add_bold_body('2. Controller Layer (REST API)')
add_body_text('The controller layer contains FoodController and RatingController classes that handle HTTP requests. FoodController manages food item endpoints (/api/foods) while RatingController handles rating operations (/api/ratings). Both controllers use constructor-based dependency injection.')
add_empty_lines(1)
add_bold_body('3. Service/Repository Layer (Data Access)')
add_body_text('Spring Data JPA repositories (FoodItemRepository and FoodRatingRepository) provide CRUD operations for the domain entities. These interfaces extend JpaRepository and automatically generate database queries.')
add_empty_lines(1)
add_bold_body('4. Domain Layer (Entities)')
add_body_text('The domain layer contains JPA entities - FoodItem, FoodRating, and CategoryRating (embedded). These entities map directly to SQLite database tables using Hibernate ORM annotations.')
add_empty_lines(1)
add_bold_body('5. Database Layer')
add_body_text('SQLite serves as the database, storing data in a single file (foodrate.db) in the project root directory. Hibernate\'s auto DDL feature manages table creation and schema updates automatically.')

# ============================================
# 6. MODULES AND FEATURES
# ============================================
add_page_break()
add_heading_text('6. Modules and Features', alignment=WD_ALIGN_PARAGRAPH.LEFT)
add_empty_lines(1)

add_bold_body('Module 1: Home Page')
add_body_text('The home page serves as the landing page for the application, featuring an animated hero section, key statistics (total ratings, food items, average rating), category showcases, and navigation to all other pages. It includes smooth scroll animations and counter animations for an engaging user experience.')
add_empty_lines(1)

add_bold_body('Module 2: Rate Food')
add_body_text('This module allows users to submit ratings for food items. Users select a food item from a dropdown populated via the API, provide star ratings for five quality categories (Taste, Freshness, Presentation, Value, Hygiene), write a text review, and enter their name. The system automatically calculates a weighted overall rating and submits it to the backend via a POST request.')
add_empty_lines(1)

add_bold_body('Module 3: Browse Ratings')
add_body_text('The ratings page displays all submitted reviews in a card-based layout. Users can search by food name, restaurant, or review text. Filter options include category selection and minimum rating threshold. Sort options include by rating (highest first), by date (newest first), and alphabetically by name.')
add_empty_lines(1)

add_bold_body('Module 4: Leaderboard')
add_body_text('The leaderboard page provides a comprehensive ranking of all food items based on community ratings. It features a podium display for the top 3 items with medals (gold, silver, bronze), a category champions section showing the best food in each cuisine category, and a full rankings table with rank numbers, rating bars, and review counts.')
add_empty_lines(1)

add_bold_body('Module 5: Compare Foods')
add_body_text('The compare module enables users to select any two food items and view a detailed side-by-side comparison. It displays overall scores, individual category breakdowns with visual bars (amber for Food A, purple for Food B), highlights the winner in each category, and provides a verdict section explaining the result with context.')
add_empty_lines(1)

add_bold_body('Module 6: Data Initialization')
add_body_text('The DataInitializer component runs on application startup and seeds the database with 50 food items across 12 categories (Italian, Asian, Mexican, Indian, American, Mediterranean, Desserts, Sea Food, Healthy, Bakery, Beverages, Fine Dining, Street Food) along with sample ratings for demonstration purposes.')
add_empty_lines(1)

add_bold_body('Module 7: REST API')
add_body_text('The backend exposes RESTful endpoints for all data operations. GET /api/foods returns all food items, GET /api/ratings returns all ratings with embedded food item data, and POST /api/ratings accepts new rating submissions. All responses use JSON format with proper HTTP status codes.')

# ============================================
# 7. DATABASE DESIGN
# ============================================
add_page_break()
add_heading_text('7. Database Design', alignment=WD_ALIGN_PARAGRAPH.LEFT)
add_empty_lines(1)
add_body_text('The application uses SQLite as the database with Hibernate ORM managing the schema. The database consists of the following tables:')
add_empty_lines(1)

add_bold_body('Table 1: food_item')
add_body_text('Stores all food items in the system.')
add_bullet('    \u2022  id (VARCHAR) - Primary key, format: f1, f2, etc.')
add_bullet('    \u2022  name (VARCHAR) - Name of the food item')
add_bullet('    \u2022  category (VARCHAR) - Cuisine category')
add_bullet('    \u2022  emoji (VARCHAR) - Unicode emoji for visual representation')
add_bullet('    \u2022  restaurant (VARCHAR) - Restaurant or source name')
add_bullet('    \u2022  image_url (VARCHAR) - Optional image URL')
add_bullet('    \u2022  date_added (DATE) - Date when the item was added')
add_empty_lines(1)

add_bold_body('Table 2: food_rating')
add_body_text('Stores all user-submitted ratings.')
add_bullet('    \u2022  id (VARCHAR) - Primary key, UUID format')
add_bullet('    \u2022  food_item_id (VARCHAR) - Foreign key referencing food_item')
add_bullet('    \u2022  taste (INTEGER) - Taste rating (1-5)')
add_bullet('    \u2022  freshness (INTEGER) - Freshness rating (1-5)')
add_bullet('    \u2022  presentation (INTEGER) - Presentation rating (1-5)')
add_bullet('    \u2022  value (INTEGER) - Value for money rating (1-5)')
add_bullet('    \u2022  hygiene (INTEGER) - Hygiene rating (1-5)')
add_bullet('    \u2022  overall_rating (DOUBLE) - Weighted average rating')
add_bullet('    \u2022  review (TEXT) - Text review')
add_bullet('    \u2022  reviewer_name (VARCHAR) - Name of the reviewer')
add_bullet('    \u2022  date (TIMESTAMP) - Submission timestamp')
add_bullet('    \u2022  helpful (INTEGER) - Helpfulness count')

# ============================================
# 8. SCREENSHOTS
# ============================================
add_page_break()
add_heading_text('8. Screenshots', alignment=WD_ALIGN_PARAGRAPH.LEFT)
add_empty_lines(1)
add_body_text('The following screenshots were captured directly from the running application, demonstrating the completed user interface and features of the Food Quality Rating System.')
add_empty_lines(1)
add_body_text('[Screenshot 1: Home Page - Hero section with animated counters and category showcases]', alignment=WD_ALIGN_PARAGRAPH.CENTER)
add_empty_lines(1)
add_body_text('[Screenshot 2: Rate Food Page - Star rating interface with category selectors]', alignment=WD_ALIGN_PARAGRAPH.CENTER)
add_empty_lines(1)
add_body_text('[Screenshot 3: Ratings Page - Browse all ratings with search and filter options]', alignment=WD_ALIGN_PARAGRAPH.CENTER)
add_empty_lines(1)
add_body_text('[Screenshot 4: Leaderboard Page - Top 3 podium and full rankings table]', alignment=WD_ALIGN_PARAGRAPH.CENTER)
add_empty_lines(1)
add_body_text('[Screenshot 5: Compare Page - Side-by-side food comparison with category bars]', alignment=WD_ALIGN_PARAGRAPH.CENTER)
add_empty_lines(1)
add_body_text('Note: Please insert actual screenshots from the running application at http://localhost:8080', bold=True, alignment=WD_ALIGN_PARAGRAPH.CENTER)

# ============================================
# 9. CHALLENGES FACED
# ============================================
add_page_break()
add_heading_text('9. Challenges Faced', alignment=WD_ALIGN_PARAGRAPH.LEFT)
add_empty_lines(1)
add_body_text('Building and deploying the Food Quality Rating System presented several practical challenges commonly encountered in full-stack web development:')
add_empty_lines(1)
add_bold_body('JDK 25 Compatibility')
add_body_text('Spring Boot 4.1.0 compiled classes required JDK 25, but the system\'s default Java version was different. This required setting the JAVA_HOME environment variable correctly before each build. Additionally, the Lombok library was incompatible with JDK 25, requiring manual replacement of all Lombok annotations with standard Java constructors, getters, and setters.')
add_empty_lines(1)
add_bold_body('SQLite with Hibernate')
add_body_text('SQLite is not natively supported by Hibernate. The hibernate-community-dialects library was required to provide the SQLiteDialect. Configuration required careful setup of the JDBC URL, dialect, and DDL auto-generation properties in application.properties.')
add_empty_lines(1)
add_bold_body('Frontend-Backend Integration')
add_body_text('Ensuring seamless communication between the static JavaScript frontend and the Spring Boot REST API required careful handling of JSON serialization, especially for embedded entities like CategoryRating. The food item IDs being strings (not integers) caused initial issues in the Compare page logic.')
add_empty_lines(1)
add_bold_body('Port Conflicts')
add_body_text('During development, port 8080 conflicts occurred when previous server instances were not properly terminated. This required identifying and killing processes on the port before restarting the application.')

# ============================================
# 10. LEARNING OUTCOMES
# ============================================
add_page_break()
add_heading_text('10. Learning Outcomes', alignment=WD_ALIGN_PARAGRAPH.LEFT)
add_empty_lines(1)
add_body_text('The development of the Food Quality Rating System provided valuable hands-on experience in full-stack web application development. The following are the key learning outcomes:')
add_empty_lines(1)
add_bold_body('Key Learning Outcomes')
outcomes = [
    'Gained practical experience in full-stack web application development.',
    'Developed responsive user interfaces using HTML5, CSS3, and modern JavaScript.',
    'Built RESTful APIs using Java Spring Boot with proper controller-service-repository patterns.',
    'Implemented data persistence using Spring Data JPA with Hibernate ORM.',
    'Configured and used SQLite as a lightweight embedded database.',
    'Designed a weighted rating algorithm for multi-dimensional food quality assessment.',
    'Implemented search, filter, and sort functionality for data-driven pages.',
    'Developed interactive data visualization using Canvas API for charts and graphs.',
    'Built a comparison engine for side-by-side data analysis with visual indicators.',
    'Learned build automation using Apache Maven and Maven Wrapper.',
    'Improved debugging, testing, and deployment skills in a Java-based stack.',
    'Enhanced problem-solving, software design, and project documentation skills.'
]
for outcome in outcomes:
    add_bullet(f'    \u2022  {outcome}')

# ============================================
# 11. FUTURE ENHANCEMENTS
# ============================================
add_page_break()
add_heading_text('11. Future Enhancements', alignment=WD_ALIGN_PARAGRAPH.LEFT)
add_empty_lines(1)
add_body_text('The Food Quality Rating System can be further enhanced by incorporating advanced features that improve user experience, scalability, and functionality:')
add_empty_lines(1)
add_bold_body('Proposed Future Enhancements')
enhancements = [
    'Implement user authentication and authorization using Spring Security and JWT.',
    'Add image upload functionality for food item photos and review images.',
    'Integrate Google Maps API for restaurant location and proximity-based search.',
    'Develop Android and iOS mobile applications using React Native or Flutter.',
    'Add real-time notifications for new ratings and trending food items.',
    'Implement an AI-based food recommendation engine based on user preferences.',
    'Add social features like user profiles, followers, and sharing capabilities.',
    'Integrate cloud deployment on platforms like AWS, Heroku, or Railway.',
    'Add data export functionality for ratings in CSV and PDF formats.',
    'Implement multilingual support and accessibility features for a wider user base.'
]
for enh in enhancements:
    add_bullet(f'    \u2022  {enh}')

# ============================================
# 12. CONCLUSION
# ============================================
add_page_break()
add_heading_text('12. Conclusion', alignment=WD_ALIGN_PARAGRAPH.LEFT)
add_empty_lines(1)
add_body_text('This 10-day project-based training provided valuable hands-on experience in developing a complete Food Quality Rating System. The project successfully demonstrates the integration of Java Spring Boot, SQLite, and modern frontend technologies to create a functional, visually appealing, and user-friendly web application.')
add_body_text('During the project, I gained practical knowledge in full-stack web development, database management, RESTful API design, and responsive UI development. The experience of building features like the multi-dimensional rating system, interactive leaderboard, and food comparison tool provided deep insights into real-world application development.')
add_body_text('Overall, this training enhanced my technical skills and confidence in building and deploying real-world full-stack applications, preparing me for future professional challenges in software development.')

# ============================================
# REFERENCES
# ============================================
add_page_break()
add_heading_text('References', alignment=WD_ALIGN_PARAGRAPH.LEFT)
add_empty_lines(1)
references = [
    'Spring Boot Official Documentation \u2013 https://spring.io/projects/spring-boot',
    'Java 25 Official Documentation \u2013 https://docs.oracle.com/en/java',
    'SQLite Official Documentation \u2013 https://www.sqlite.org/docs.html',
    'Hibernate ORM Documentation \u2013 https://hibernate.org/orm/documentation',
    'Spring Data JPA Reference \u2013 https://spring.io/projects/spring-data-jpa',
    'Maven Official Documentation \u2013 https://maven.apache.org/guides',
    'MDN Web Docs (HTML/CSS/JS) \u2013 https://developer.mozilla.org',
    'GitHub Documentation \u2013 https://docs.github.com',
    'Stack Overflow \u2013 https://stackoverflow.com',
    'Visual Studio Code Documentation \u2013 https://code.visualstudio.com/docs'
]
for ref in references:
    add_body_text(ref)

# ============================================
# APPENDIX
# ============================================
add_page_break()
add_heading_text('Appendix', alignment=WD_ALIGN_PARAGRAPH.LEFT)
add_empty_lines(1)
add_bold_body('A. Source Code Structure')
add_body_text('The project follows a modular architecture with a clear separation between the frontend, backend, and database, making the codebase maintainable and scalable.')
add_empty_lines(1)

structure_lines = [
    'food-quality-rating-system/',
    '    pom.xml',
    '    mvnw.cmd',
    '    foodrate.db',
    '    src/main/java/com/foodrate/backend/',
    '        BackendApplication.java',
    '        config/DataInitializer.java',
    '        controller/FoodController.java',
    '        controller/RatingController.java',
    '        domain/FoodItem.java',
    '        domain/FoodRating.java',
    '        domain/CategoryRating.java',
    '        repository/FoodItemRepository.java',
    '        repository/FoodRatingRepository.java',
    '    src/main/resources/',
    '        application.properties',
    '        static/index.html',
    '        static/rate.html',
    '        static/ratings.html',
    '        static/leaderboard.html',
    '        static/compare.html',
    '        static/css/style.css',
    '        static/js/app.js',
]
for line in structure_lines:
    add_body_text(line, alignment=WD_ALIGN_PARAGRAPH.LEFT)

add_empty_lines(1)
add_bold_body('B. How to Run the Project')
add_body_text('1. Open the project folder in Visual Studio Code.')
add_body_text('2. Open the terminal (Terminal > New Terminal).')
add_body_text('3. Set JAVA_HOME: set JAVA_HOME=C:\\Program Files\\Java\\jdk-25')
add_body_text('4. Run the application: mvnw.cmd spring-boot:run')
add_body_text('5. Open browser and navigate to: http://localhost:8080')
add_body_text('6. To stop the server, press Ctrl+C in the terminal.')

# ============================================
# SAVE
# ============================================
output_path = r"C:\Users\rvsri\Desktop\food-quality-rating-system\FoodRate_Training_Report_v2.docx"
doc.save(output_path)
print(f"Document saved to: {output_path}")
