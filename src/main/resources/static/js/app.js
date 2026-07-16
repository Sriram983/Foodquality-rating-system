// ========================================
// Food Quality Rating System - Main Application (JavaScript)
// Fullstack version (Java Spring Boot API)
// ========================================

(function () {
    'use strict';

    // ========================================
    // Rating Engine (API Client)
    // ========================================
    class RatingEngine {
        async getAllRatings() {
            try {
                const res = await fetch('/api/ratings');
                return await res.json();
            } catch (e) {
                console.error('Failed to fetch ratings', e);
                return [];
            }
        }

        async getAllFoodItems() {
            try {
                const res = await fetch('/api/foods');
                return await res.json();
            } catch (e) {
                console.error('Failed to fetch food items', e);
                return [];
            }
        }

        async addRating(ratingData) {
            try {
                const res = await fetch('/api/ratings', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(ratingData)
                });
                return await res.json();
            } catch (e) {
                console.error('Failed to add rating', e);
                throw e;
            }
        }

        calculateOverallRating(categories) {
            const w = { taste: 0.3, freshness: 0.25, presentation: 0.15, value: 0.15, hygiene: 0.15 };
            const score = (categories.taste * w.taste) + (categories.freshness * w.freshness) +
                (categories.presentation * w.presentation) + (categories.value * w.value) +
                (categories.hygiene * w.hygiene);
            return Math.round(score * 10) / 10;
        }

        async getTopRated(limit = 5) {
            const ratings = await this.getAllRatings();
            const map = {};
            ratings.forEach(r => {
                const k = r.foodItem.id;
                if (!map[k]) map[k] = { food: r.foodItem, total: 0, count: 0 };
                map[k].total += r.overallRating;
                map[k].count += 1;
            });
            return Object.values(map)
                .map(e => ({ food: e.food, avgRating: Math.round((e.total / e.count) * 10) / 10, ratingCount: e.count }))
                .sort((a, b) => b.avgRating - a.avgRating)
                .slice(0, limit);
        }

        async searchRatings(filters) {
            let ratings = await this.getAllRatings();
            if (filters.query) {
                const q = filters.query.toLowerCase();
                ratings = ratings.filter(r =>
                    r.foodItem.name.toLowerCase().includes(q) ||
                    r.foodItem.restaurant.toLowerCase().includes(q) ||
                    r.review.toLowerCase().includes(q)
                );
            }
            if (filters.category && filters.category !== 'all') {
                ratings = ratings.filter(r => r.foodItem.category === filters.category);
            }
            if (filters.minRating > 0) {
                ratings = ratings.filter(r => r.overallRating >= filters.minRating);
            }
            if (filters.sortBy === 'rating') {
                ratings.sort((a, b) => b.overallRating - a.overallRating);
            } else if (filters.sortBy === 'date') {
                ratings.sort((a, b) => new Date(b.date) - new Date(a.date));
            } else if (filters.sortBy === 'name') {
                ratings.sort((a, b) => a.foodItem.name.localeCompare(b.foodItem.name));
            }
            return ratings;
        }

        async getAnalytics() {
            const ratings = await this.getAllRatings();
            const foods = await this.getAllFoodItems();
            const totalRatings = ratings.length;
            const averageRating = totalRatings > 0
                ? Math.round((ratings.reduce((s, r) => s + r.overallRating, 0) / totalRatings) * 10) / 10 : 0;

            const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
            ratings.forEach(r => {
                const star = Math.min(5, Math.max(1, Math.round(r.overallRating)));
                distribution[star]++;
            });

            const catAvg = { taste: 0, freshness: 0, presentation: 0, value: 0, hygiene: 0 };
            if (totalRatings > 0) {
                ratings.forEach(r => {
                    catAvg.taste += r.categoryRatings.taste;
                    catAvg.freshness += r.categoryRatings.freshness;
                    catAvg.presentation += r.categoryRatings.presentation;
                    catAvg.value += r.categoryRatings.value;
                    catAvg.hygiene += r.categoryRatings.hygiene;
                });
                Object.keys(catAvg).forEach(k => {
                    catAvg[k] = Math.round((catAvg[k] / totalRatings) * 10) / 10;
                });
            }

            // Category distribution for pie chart
            const catCount = {};
            ratings.forEach(r => {
                const cat = r.foodItem.category;
                catCount[cat] = (catCount[cat] || 0) + 1;
            });

            return { totalRatings, totalFoodItems: foods.length, averageRating, distribution, categoryAverages: catAvg, categoryCount: catCount };
        }
    }

    // ========================================
    // Utility Functions
    // ========================================
    function formatDate(isoString) {
        const date = new Date(isoString);
        const now = new Date();
        const diff = now.getTime() - date.getTime();
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);
        if (minutes < 1) return 'Just now';
        if (minutes < 60) return minutes + 'm ago';
        if (hours < 24) return hours + 'h ago';
        if (days < 7) return days + 'd ago';
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }

    function generateStars(rating) {
        let html = '';
        for (let i = 1; i <= 5; i++) {
            html += i <= Math.round(rating) ? '<span class="star">★</span>' : '<span class="star star-empty">☆</span>';
        }
        return html;
    }

    function showToast(message, type = 'success') {
        const container = document.getElementById('toast-container');
        if (!container) return;
        const toast = document.createElement('div');
        toast.className = 'toast toast--' + type;
        toast.innerHTML = `
            <span class="toast-icon">${type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'}</span>
            <span class="toast-message">${message}</span>
            <button class="toast-close" onclick="this.parentElement.remove()">×</button>
        `;
        container.appendChild(toast);
        setTimeout(() => toast.remove(), 4000);
    }

    // ========================================
    // Navigation & Animations
    // ========================================
    function initNavigation() {
        const toggle = document.getElementById('nav-toggle');
        const links = document.getElementById('nav-links');
        if (toggle && links) {
            toggle.addEventListener('click', () => links.classList.toggle('open'));
        }

        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        document.querySelectorAll('.nav-links a').forEach(link => {
            const href = link.getAttribute('href');
            if (href === currentPage || (currentPage === '' && href === 'index.html')) {
                link.classList.add('active');
            }
        });

        window.addEventListener('scroll', () => {
            const navbar = document.querySelector('.navbar');
            if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
        });
    }

    function initScrollAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1 });
        document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
    }

    function animateCounters() {
        document.querySelectorAll('[data-count]').forEach(el => {
            const target = parseInt(el.getAttribute('data-count'));
            const duration = 2000;
            const start = performance.now();
            function update(now) {
                const elapsed = now - start;
                const progress = Math.min(elapsed / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                el.textContent = Math.floor(eased * target).toLocaleString();
                if (progress < 1) requestAnimationFrame(update);
            }
            requestAnimationFrame(update);
        });
    }

    // ========================================
    // Rate Page
    // ========================================
    function initStarRatings() {
        document.querySelectorAll('.star-rating').forEach(container => {
            const inputs = container.querySelectorAll('input[type="radio"]');
            inputs.forEach(input => {
                input.addEventListener('change', () => {
                    const display = document.getElementById(input.name + '-value');
                    if (display) display.textContent = input.value + '/5';
                });
            });
        });
    }

    async function initRateForm() {
        const form = document.getElementById('rate-form');
        if (!form) return;

        const engine = new RatingEngine();
        
        // Populate food select
        const foodSelect = document.getElementById('food-select');
        let foods = [];
        if (foodSelect) {
            foods = await engine.getAllFoodItems();
            foods.forEach(food => {
                const opt = document.createElement('option');
                opt.value = food.id;
                opt.textContent = food.emoji + ' ' + food.name + ' — ' + food.restaurant;
                foodSelect.appendChild(opt);
            });
        }

        renderRecentRatings(engine);

        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            const selectedFoodId = foodSelect ? foodSelect.value : '';
            const food = foods.find(f => f.id === selectedFoodId);
            if (!food) {
                showToast('Please select a food item', 'error');
                return;
            }

            const getRadioValue = (name) => {
                const el = document.querySelector(`input[name="${name}"]:checked`);
                return el ? el.value : null;
            };

            const taste = getRadioValue('taste');
            const freshness = getRadioValue('freshness');
            const presentation = getRadioValue('presentation');
            const value = getRadioValue('value');
            const hygiene = getRadioValue('hygiene');

            if (!taste || !freshness || !presentation || !value || !hygiene) {
                showToast('Please rate all categories', 'error');
                return;
            }

            const categoryRatings = {
                taste: parseInt(taste),
                freshness: parseInt(freshness),
                presentation: parseInt(presentation),
                value: parseInt(value),
                hygiene: parseInt(hygiene)
            };

            const reviewerName = document.getElementById('reviewer-name')?.value || 'Anonymous';
            const review = document.getElementById('review-text')?.value || '';

            if (!review.trim()) {
                showToast('Please write a review', 'error');
                return;
            }

            const overallRating = engine.calculateOverallRating(categoryRatings);

            const btn = form.querySelector('button[type="submit"]');
            btn.disabled = true;
            btn.textContent = 'Submitting...';

            try {
                await engine.addRating({
                    foodItem: food,
                    categoryRatings,
                    overallRating,
                    review,
                    reviewerName
                });
                showToast('Rating submitted successfully! 🎉', 'success');
                form.reset();
                document.querySelectorAll('.star-rating').forEach(c => {
                    const display = document.getElementById(c.querySelector('input').name + '-value');
                    if(display) display.textContent = '—';
                });
                renderRecentRatings(engine);
                document.getElementById('recent-ratings')?.scrollIntoView({ behavior: 'smooth' });
            } catch (err) {
                showToast('Error submitting rating', 'error');
            } finally {
                btn.disabled = false;
                btn.textContent = 'Submit Rating ⭐';
            }
        });
    }

    async function renderRecentRatings(engine) {
        const container = document.getElementById('recent-ratings-list');
        if (!container) return;
        const ratings = await engine.getAllRatings();
        const recent = ratings.slice(0, 5);
        
        container.innerHTML = recent.map(r => `
            <div class="recent-rating-item">
                <span style="font-size:1.4rem">${r.foodItem.emoji}</span>
                <div style="flex:1">
                    <div style="font-weight:600;font-size:0.9rem">${r.foodItem.name}</div>
                    <div class="stars-display" style="font-size:0.8rem">${generateStars(r.overallRating)}</div>
                </div>
                <span style="font-size:0.75rem;color:var(--text-muted)">${formatDate(r.date)}</span>
            </div>
        `).join('');
    }

    // ========================================
    // Ratings Page
    // ========================================
    async function initRatingsPage() {
        const grid = document.getElementById('ratings-grid');
        if (!grid) return;

        const engine = new RatingEngine();
        let currentFilters = { query: '', category: 'all', sortBy: 'date', minRating: 0 };

        async function render() {
            grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--text-muted)">Loading...</div>';
            
            const ratings = await engine.searchRatings(currentFilters);
            const totalEl = document.getElementById('results-count');
            if (totalEl) totalEl.textContent = ratings.length + ' results';

            if (ratings.length === 0) {
                grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:var(--text-muted)"><p style="font-size:2rem;margin-bottom:12px">🔍</p><p>No ratings found matching your criteria</p></div>';
                return;
            }

            grid.innerHTML = ratings.map(r => `
                <div class="rating-card">
                    <div class="rating-card-header">
                        <div class="rating-food-info">
                            <div class="rating-food-emoji">${r.foodItem.emoji}</div>
                            <div>
                                <div class="rating-food-name">${r.foodItem.name}</div>
                                <div class="rating-food-category">${r.foodItem.restaurant} · ${r.foodItem.category}</div>
                            </div>
                        </div>
                        <div class="rating-score">
                            <span class="rating-score-number">${r.overallRating}</span>
                            <span style="color:var(--accent-amber)">★</span>
                        </div>
                    </div>
                    <div class="rating-categories">
                        <div class="rating-cat-item"><div class="rating-cat-label">Taste</div><div class="rating-cat-score">${r.categoryRatings.taste}</div></div>
                        <div class="rating-cat-item"><div class="rating-cat-label">Fresh</div><div class="rating-cat-score">${r.categoryRatings.freshness}</div></div>
                        <div class="rating-cat-item"><div class="rating-cat-label">Look</div><div class="rating-cat-score">${r.categoryRatings.presentation}</div></div>
                        <div class="rating-cat-item"><div class="rating-cat-label">Value</div><div class="rating-cat-score">${r.categoryRatings.value}</div></div>
                        <div class="rating-cat-item"><div class="rating-cat-label">Clean</div><div class="rating-cat-score">${r.categoryRatings.hygiene}</div></div>
                    </div>
                    <div class="rating-review">${r.review}</div>
                    <div class="rating-meta">
                        <span>By <strong>${r.reviewerName}</strong></span>
                        <span>${formatDate(r.date)}</span>
                    </div>
                </div>
            `).join('');
        }

        const searchInput = document.getElementById('search-input');
        if (searchInput) {
            let timeout;
            searchInput.addEventListener('input', (e) => {
                clearTimeout(timeout);
                timeout = setTimeout(() => {
                    currentFilters.query = e.target.value;
                    render();
                }, 300);
            });
        }

        document.querySelectorAll('.filter-chip[data-category]').forEach(chip => {
            chip.addEventListener('click', () => {
                document.querySelectorAll('.filter-chip[data-category]').forEach(c => c.classList.remove('active'));
                chip.classList.add('active');
                currentFilters.category = chip.getAttribute('data-category');
                render();
            });
        });

        const sortSelect = document.getElementById('sort-select');
        if (sortSelect) {
            sortSelect.addEventListener('change', (e) => {
                currentFilters.sortBy = e.target.value;
                render();
            });
        }

        await render();
    }

    // ========================================
    // Dashboard Page
    // ========================================
    async function initDashboard() {
        const dashGrid = document.getElementById('dashboard-stats');
        if (!dashGrid) return;

        const engine = new RatingEngine();
        const analytics = await engine.getAnalytics();

        const totalRatingsEl = document.getElementById('stat-total-ratings');
        const avgRatingEl = document.getElementById('stat-avg-rating');
        const totalFoodsEl = document.getElementById('stat-total-foods');
        const topScoreEl = document.getElementById('stat-top-score');

        if (totalRatingsEl) totalRatingsEl.textContent = analytics.totalRatings;
        if (avgRatingEl) avgRatingEl.textContent = analytics.averageRating;
        if (totalFoodsEl) totalFoodsEl.textContent = analytics.totalFoodItems;
        if (topScoreEl) {
            const top = await engine.getTopRated(1);
            topScoreEl.textContent = top.length > 0 ? top[0].avgRating : '-';
        }

        renderBarChart('bar-chart', analytics.distribution);
        renderPieChart('pie-chart', analytics.categoryCount);
        renderTopRated(engine);
        renderActivityFeed(engine);
        renderCategoryChart('category-chart', analytics.categoryAverages);
    }

    function renderBarChart(canvasId, distribution) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.parentElement.getBoundingClientRect();
        canvas.width = rect.width * dpr;
        canvas.height = 280 * dpr;
        canvas.style.width = rect.width + 'px';
        canvas.style.height = '280px';
        ctx.scale(dpr, dpr);

        const w = rect.width;
        const h = 280;
        const padding = { top: 20, right: 30, bottom: 40, left: 40 };
        const chartW = w - padding.left - padding.right;
        const chartH = h - padding.top - padding.bottom;

        const data = [distribution[1], distribution[2], distribution[3], distribution[4], distribution[5]];
        const max = Math.max(...data, 1);
        const labels = ['1★', '2★', '3★', '4★', '5★'];
        const colors = ['#ef4444', '#f97316', '#eab308', '#84cc16', '#10b981'];

        ctx.clearRect(0, 0, w, h);

        ctx.strokeStyle = 'rgba(255,255,255,0.05)';
        ctx.lineWidth = 1;
        for (let i = 0; i <= 4; i++) {
            const y = padding.top + (chartH / 4) * i;
            ctx.beginPath();
            ctx.moveTo(padding.left, y);
            ctx.lineTo(w - padding.right, y);
            ctx.stroke();
        }

        const barWidth = chartW / data.length * 0.6;
        const gap = chartW / data.length;

        data.forEach((val, i) => {
            const x = padding.left + gap * i + (gap - barWidth) / 2;
            const barH = (val / max) * chartH;
            const y = padding.top + chartH - barH;

            const gradient = ctx.createLinearGradient(x, y, x, y + barH);
            gradient.addColorStop(0, colors[i]);
            gradient.addColorStop(1, colors[i] + '66');

            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.roundRect(x, y, barWidth, barH, [6, 6, 0, 0]);
            ctx.fill();

            ctx.fillStyle = '#f0f0f5';
            ctx.font = '600 12px Inter';
            ctx.textAlign = 'center';
            ctx.fillText(val.toString(), x + barWidth / 2, y - 8);

            ctx.fillStyle = '#a0a0b0';
            ctx.font = '500 12px Inter';
            ctx.fillText(labels[i], x + barWidth / 2, h - padding.bottom + 20);
        });
    }

    function renderPieChart(canvasId, categoryCount) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const dpr = window.devicePixelRatio || 1;
        const size = 280;
        canvas.width = size * dpr;
        canvas.height = size * dpr;
        canvas.style.width = size + 'px';
        canvas.style.height = size + 'px';
        ctx.scale(dpr, dpr);

        const entries = Object.entries(categoryCount);
        const total = entries.reduce((s, [, v]) => s + v, 0);
        if (total === 0) return;

        const cx = size / 2;
        const cy = size / 2;
        const radius = 100;
        const innerRadius = 55;
        const colors = ['#f59e0b', '#f97316', '#ef4444', '#8b5cf6', '#10b981', '#06b6d4', '#ec4899', '#84cc16', '#6366f1', '#14b8a6', '#f43f5e', '#a855f7'];

        let startAngle = -Math.PI / 2;

        entries.forEach(([label, value], i) => {
            const sliceAngle = (value / total) * 2 * Math.PI;
            const endAngle = startAngle + sliceAngle;

            ctx.beginPath();
            ctx.arc(cx, cy, radius, startAngle, endAngle);
            ctx.arc(cx, cy, innerRadius, endAngle, startAngle, true);
            ctx.closePath();
            ctx.fillStyle = colors[i % colors.length];
            ctx.fill();

            startAngle = endAngle;
        });

        ctx.fillStyle = '#f0f0f5';
        ctx.font = '800 24px Outfit';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(total.toString(), cx, cy - 6);
        ctx.fillStyle = '#a0a0b0';
        ctx.font = '500 11px Inter';
        ctx.fillText('Total', cx, cy + 14);

        const legendContainer = document.getElementById('pie-legend');
        if (legendContainer) {
            legendContainer.innerHTML = entries.map(([label, value], i) => `
                <div style="display:flex;align-items:center;gap:8px;font-size:0.8rem;color:var(--text-secondary)">
                    <span style="width:10px;height:10px;border-radius:3px;background:${colors[i % colors.length]};flex-shrink:0"></span>
                    ${label} (${value})
                </div>
            `).join('');
        }
    }

    function renderCategoryChart(canvasId, catAvg) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.parentElement.getBoundingClientRect();
        canvas.width = rect.width * dpr;
        canvas.height = 280 * dpr;
        canvas.style.width = rect.width + 'px';
        canvas.style.height = '280px';
        ctx.scale(dpr, dpr);

        const w = rect.width;
        const h = 280;
        const padding = { top: 20, right: 30, bottom: 40, left: 80 };
        const chartW = w - padding.left - padding.right;
        const chartH = h - padding.top - padding.bottom;

        const categories = ['Taste', 'Freshness', 'Presentation', 'Value', 'Hygiene'];
        const values = [catAvg.taste, catAvg.freshness, catAvg.presentation, catAvg.value, catAvg.hygiene];
        const barH = chartH / categories.length * 0.6;
        const gap = chartH / categories.length;

        ctx.clearRect(0, 0, w, h);

        categories.forEach((cat, i) => {
            const y = padding.top + gap * i + (gap - barH) / 2;
            const barW = (values[i] / 5) * chartW;

            ctx.fillStyle = 'rgba(255,255,255,0.03)';
            ctx.beginPath();
            ctx.roundRect(padding.left, y, chartW, barH, 6);
            ctx.fill();

            const gradient = ctx.createLinearGradient(padding.left, y, padding.left + barW, y);
            gradient.addColorStop(0, '#f59e0b');
            gradient.addColorStop(1, '#f97316');
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.roundRect(padding.left, y, barW, barH, 6);
            ctx.fill();

            ctx.fillStyle = '#a0a0b0';
            ctx.font = '500 12px Inter';
            ctx.textAlign = 'right';
            ctx.textBaseline = 'middle';
            ctx.fillText(cat, padding.left - 10, y + barH / 2);

            ctx.fillStyle = '#f0f0f5';
            ctx.font = '700 12px Inter';
            ctx.textAlign = 'left';
            ctx.fillText(values[i].toString(), padding.left + barW + 10, y + barH / 2);
        });
    }

    async function renderTopRated(engine) {
        const container = document.getElementById('top-rated-list');
        if (!container) return;

        const topRated = await engine.getTopRated(5);
        const rankClasses = ['rank-1', 'rank-2', 'rank-3', '', ''];

        container.innerHTML = topRated.map((item, i) => `
            <div class="top-rated-item">
                <div class="top-rated-rank ${rankClasses[i]}">${i + 1}</div>
                <span style="font-size:1.3rem">${item.food.emoji}</span>
                <div class="top-rated-info">
                    <div class="top-rated-name">${item.food.name}</div>
                    <div class="top-rated-meta">${item.food.restaurant} · ${item.ratingCount} reviews</div>
                </div>
                <div class="top-rated-score">${item.avgRating}</div>
            </div>
        `).join('');
    }

    async function renderActivityFeed(engine) {
        const container = document.getElementById('activity-feed');
        if (!container) return;

        const ratings = await engine.getAllRatings();
        const recent = ratings.slice(0, 6);
        
        container.innerHTML = recent.map(r => `
            <div class="activity-item">
                <div class="activity-icon activity-icon--rate">⭐</div>
                <div>
                    <div class="activity-text"><strong>${r.reviewerName}</strong> rated <strong>${r.foodItem.name}</strong> ${r.overallRating}/5</div>
                    <div class="activity-time">${formatDate(r.date)}</div>
                </div>
            </div>
        `).join('');
    }

    // ========================================
    // Leaderboard Page
    // ========================================
    async function initLeaderboard() {
        const engine = new RatingEngine();
        const ratings = await engine.getAllRatings();
        const foods = await engine.getAllFoodItems();

        // Build per-food stats from ratings
        const statsMap = {};
        ratings.forEach(r => {
            const id = r.foodItem.id;
            if (!statsMap[id]) {
                statsMap[id] = {
                    food: r.foodItem,
                    totalOverall: 0,
                    count: 0,
                    cats: { taste: 0, freshness: 0, presentation: 0, value: 0, hygiene: 0 }
                };
            }
            statsMap[id].totalOverall += r.overallRating;
            statsMap[id].count++;
            statsMap[id].cats.taste += r.categoryRatings.taste;
            statsMap[id].cats.freshness += r.categoryRatings.freshness;
            statsMap[id].cats.presentation += r.categoryRatings.presentation;
            statsMap[id].cats.value += r.categoryRatings.value;
            statsMap[id].cats.hygiene += r.categoryRatings.hygiene;
        });

        // Also include foods with 0 ratings
        foods.forEach(f => {
            if (!statsMap[f.id]) {
                statsMap[f.id] = { food: f, totalOverall: 0, count: 0, cats: { taste: 0, freshness: 0, presentation: 0, value: 0, hygiene: 0 } };
            }
        });

        const ranked = Object.values(statsMap)
            .map(s => ({
                food: s.food,
                avgRating: s.count > 0 ? Math.round((s.totalOverall / s.count) * 10) / 10 : 0,
                reviews: s.count,
                catAvgs: s.count > 0 ? {
                    taste: Math.round((s.cats.taste / s.count) * 10) / 10,
                    freshness: Math.round((s.cats.freshness / s.count) * 10) / 10,
                    presentation: Math.round((s.cats.presentation / s.count) * 10) / 10,
                    value: Math.round((s.cats.value / s.count) * 10) / 10,
                    hygiene: Math.round((s.cats.hygiene / s.count) * 10) / 10
                } : null
            }))
            .sort((a, b) => b.avgRating - a.avgRating || b.reviews - a.reviews);

        // Podium
        const podium = document.getElementById('podium');
        if (podium && ranked.length >= 3) {
            const medals = ['🥇', '🥈', '🥉'];
            const top3 = ranked.slice(0, 3);
            podium.innerHTML = top3.map((item, i) => `
                <div class="podium-item podium-item--${i + 1}">
                    <div class="podium-medal">${medals[i]}</div>
                    <div class="podium-emoji">${item.food.emoji || '🍽️'}</div>
                    <div class="podium-name">${item.food.name}</div>
                    <div class="podium-restaurant">${item.food.restaurant}</div>
                    <div class="podium-score">${item.avgRating}</div>
                    <div class="podium-reviews">${item.reviews} reviews</div>
                </div>
            `).join('');
        }

        // Category Champions
        const catLeaders = document.getElementById('category-leaders');
        if (catLeaders) {
            const categories = {};
            ranked.forEach(item => {
                const cat = item.food.category;
                if (!categories[cat] || item.avgRating > categories[cat].avgRating) {
                    categories[cat] = item;
                }
            });
            catLeaders.innerHTML = Object.entries(categories).map(([cat, item]) => `
                <div class="cat-leader-card">
                    <div class="cat-leader-label">${cat}</div>
                    <div class="cat-leader-emoji">${item.food.emoji || '🍽️'}</div>
                    <div class="cat-leader-name">${item.food.name}</div>
                    <div class="cat-leader-score">${item.avgRating} ★</div>
                </div>
            `).join('');
        }

        // Full Rankings Table
        const tbody = document.getElementById('rankings-body');
        if (tbody) {
            tbody.innerHTML = ranked.map((item, i) => `
                <tr>
                    <td class="rank-num ${i < 3 ? 'top-3' : ''}">${i + 1}</td>
                    <td>
                        <div class="rank-food-cell">
                            <span class="rank-food-emoji">${item.food.emoji || '🍽️'}</span>
                            <div>
                                <div class="rank-food-name">${item.food.name}</div>
                                <div class="rank-food-rest">${item.food.restaurant}</div>
                            </div>
                        </div>
                    </td>
                    <td><span class="rank-cat-badge">${item.food.category}</span></td>
                    <td class="rank-score">${item.avgRating}</td>
                    <td><div class="rank-bar"><div class="rank-bar-fill" style="width:${(item.avgRating / 5) * 100}%"></div></div></td>
                    <td>${item.reviews}</td>
                </tr>
            `).join('');
        }
    }

    // ========================================
    // Compare Page
    // ========================================
    async function initCompare() {
        const engine = new RatingEngine();
        const ratings = await engine.getAllRatings();
        const foods = await engine.getAllFoodItems();

        // Build per-food stats
        const statsMap = {};
        ratings.forEach(r => {
            const id = r.foodItem.id;
            if (!statsMap[id]) {
                statsMap[id] = {
                    food: r.foodItem,
                    totalOverall: 0,
                    count: 0,
                    cats: { taste: 0, freshness: 0, presentation: 0, value: 0, hygiene: 0 }
                };
            }
            statsMap[id].totalOverall += r.overallRating;
            statsMap[id].count++;
            statsMap[id].cats.taste += r.categoryRatings.taste;
            statsMap[id].cats.freshness += r.categoryRatings.freshness;
            statsMap[id].cats.presentation += r.categoryRatings.presentation;
            statsMap[id].cats.value += r.categoryRatings.value;
            statsMap[id].cats.hygiene += r.categoryRatings.hygiene;
        });
        foods.forEach(f => {
            if (!statsMap[f.id]) {
                statsMap[f.id] = { food: f, totalOverall: 0, count: 0, cats: { taste: 0, freshness: 0, presentation: 0, value: 0, hygiene: 0 } };
            }
        });

        function getStats(foodId) {
            const s = statsMap[foodId];
            if (!s || s.count === 0) return { food: s ? s.food : null, avg: 0, reviews: 0, cats: { taste: 0, freshness: 0, presentation: 0, value: 0, hygiene: 0 } };
            return {
                food: s.food,
                avg: Math.round((s.totalOverall / s.count) * 10) / 10,
                reviews: s.count,
                cats: {
                    taste: Math.round((s.cats.taste / s.count) * 10) / 10,
                    freshness: Math.round((s.cats.freshness / s.count) * 10) / 10,
                    presentation: Math.round((s.cats.presentation / s.count) * 10) / 10,
                    value: Math.round((s.cats.value / s.count) * 10) / 10,
                    hygiene: Math.round((s.cats.hygiene / s.count) * 10) / 10
                }
            };
        }

        // Populate selectors
        const selectA = document.getElementById('compare-food-a');
        const selectB = document.getElementById('compare-food-b');
        if (!selectA || !selectB) return;

        foods.forEach(f => {
            const optA = document.createElement('option');
            optA.value = f.id;
            optA.textContent = (f.emoji || '') + ' ' + f.name + ' — ' + f.restaurant;
            selectA.appendChild(optA);

            const optB = optA.cloneNode(true);
            selectB.appendChild(optB);
        });

        const compareBtn = document.getElementById('compare-btn');
        compareBtn.addEventListener('click', () => {
            const idA = selectA.value;
            const idB = selectB.value;
            if (!idA || !idB) { showToast('Please select two foods to compare.', 'error'); return; }
            if (idA === idB) { showToast('Pick two different foods!', 'error'); return; }

            const a = getStats(idA);
            const b = getStats(idB);
            if (a.reviews === 0 && b.reviews === 0) { showToast('Neither food has been rated yet.', 'info'); return; }

            renderComparison(a, b);
        });

        function renderComparison(a, b) {
            const result = document.getElementById('compare-result');
            result.classList.add('visible');

            const aWins = a.avg > b.avg;
            const bWins = b.avg > a.avg;
            const tie = a.avg === b.avg;

            // Cards
            const cards = document.getElementById('compare-cards');
            cards.innerHTML = `
                <div class="compare-food-card ${aWins ? 'winner' : ''}">
                    <div class="winner-badge">👑 WINNER</div>
                    <div class="compare-food-emoji">${a.food.emoji || '🍽️'}</div>
                    <div class="compare-food-name">${a.food.name}</div>
                    <div class="compare-food-rest">${a.food.restaurant}</div>
                    <div class="compare-food-cat">${a.food.category}</div>
                    <div class="compare-overall amber">${a.avg}</div>
                    <div class="compare-overall-label">${a.reviews} reviews</div>
                </div>
                <div class="compare-food-card ${bWins ? 'winner' : ''}">
                    <div class="winner-badge">👑 WINNER</div>
                    <div class="compare-food-emoji">${b.food.emoji || '🍽️'}</div>
                    <div class="compare-food-name">${b.food.name}</div>
                    <div class="compare-food-rest">${b.food.restaurant}</div>
                    <div class="compare-food-cat">${b.food.category}</div>
                    <div class="compare-overall amber">${b.avg}</div>
                    <div class="compare-overall-label">${b.reviews} reviews</div>
                </div>
            `;

            // Category Bars
            const bars = document.getElementById('compare-bars');
            const categories = ['Taste', 'Freshness', 'Presentation', 'Value', 'Hygiene'];
            const keys = ['taste', 'freshness', 'presentation', 'value', 'hygiene'];

            bars.innerHTML = categories.map((cat, i) => {
                const va = a.cats[keys[i]];
                const vb = b.cats[keys[i]];
                return `
                    <div class="compare-bar-row">
                        <div class="compare-bar-score left ${va > vb ? 'higher' : ''}">${va}</div>
                        <div class="compare-bar-track"><div class="compare-bar-fill left" style="width:${(va / 5) * 100}%"></div></div>
                        <div class="compare-bar-label">${cat}</div>
                        <div class="compare-bar-track"><div class="compare-bar-fill right" style="width:${(vb / 5) * 100}%"></div></div>
                        <div class="compare-bar-score right ${vb > va ? 'higher' : ''}">${vb}</div>
                    </div>
                `;
            }).join('');

            // Verdict
            const verdict = document.getElementById('compare-verdict');
            const diff = Math.abs(a.avg - b.avg);
            let verdictText = '';
            if (tie) {
                verdictText = `<div class="verdict-title">🤝 It's a Tie!</div><div class="verdict-text">Both <strong>${a.food.name}</strong> and <strong>${b.food.name}</strong> scored equally at <strong>${a.avg}/5</strong>. You can't go wrong with either!</div>`;
            } else {
                const winner = aWins ? a : b;
                const loser = aWins ? b : a;
                const margin = diff <= 0.5 ? 'by a slim margin' : diff <= 1.5 ? 'with a solid lead' : 'by a landslide';
                verdictText = `<div class="verdict-title">🏆 ${winner.food.name} Wins!</div><div class="verdict-text"><strong>${winner.food.name}</strong> (${winner.avg}/5) beats <strong>${loser.food.name}</strong> (${loser.avg}/5) ${margin}. With ${winner.reviews} reviews, it's a community favourite.</div>`;
            }
            verdict.innerHTML = verdictText;

            // Scroll to results
            result.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    // ========================================
    // Initialization
    // ========================================
    document.addEventListener('DOMContentLoaded', () => {
        initNavigation();
        initScrollAnimations();

        const page = window.location.pathname.split('/').pop() || 'index.html';

        switch (page) {
            case 'index.html':
            case '':
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            animateCounters();
                            observer.disconnect();
                        }
                    });
                }, { threshold: 0.3 });
                const statsSection = document.getElementById('stats-section');
                if (statsSection) observer.observe(statsSection);
                break;
            case 'rate.html':
                initStarRatings();
                initRateForm();
                break;
            case 'ratings.html':
                initRatingsPage();
                break;
            case 'leaderboard.html':
                initLeaderboard();
                break;
            case 'compare.html':
                initCompare();
                break;
        }
    });

})();
