/**
 * =========================================
 * KAARUPUSHPO - CORE APP LOGIC (app.js)
 * Handcrafted Everlasting Flower Curation Store
 * =========================================
 */

// --- 1. Authentic Product Database Configuration ---
const PRODUCT_CATALOG = [
    {
        id: "lavender-dream",
        title: "The Lavender Dream",
        category: "Bouquets",
        price: 54,
        description: "An elegant, fragrant-inspired cluster combining hand-twisted sage stems with deep, rich velvet lavender sprigs.",
        image: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&q=80&w=600&h=750",
        bullets: ["9 Plush Lavender Twines", "Sage Green Linen Wraps", "Copper-plated Moldable Core"]
    },
    {
        id: "potted-lavender-mini",
        title: "Potted Lavender Mini",
        category: "Potted Plants",
        price: 32,
        description: "A compact, cute tabletop visual display. Features handcrafted lavender buds nestled in an earthen ceramic cup.",
        image: "https://images.unsplash.com/photo-1597843798183-e324f514100f?auto=format&fit=crop&q=80&w=600&h=750",
        bullets: ["Earthen Clay Mini Pot", "5 Velvet Bud Clusters", "Weighted Base for sideboards"]
    },
    {
        id: "classic-tulip-trio",
        title: "Classic Tulip Trio",
        category: "Bouquets",
        price: 45,
        description: "A gorgeous, sweet set of three soft pink and sunny cream tulips. Beautifully stylized with organic craft sheets.",
        image: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&q=80&w=600&h=750",
        bullets: ["3 Multi-ply Tulip Cups", "Fibre Ribbons Ties", "Excellent for anniversary gifts"]
    },
    {
        id: "everlasting-crimson-rose",
        title: "Everlasting Crimson Rose",
        category: "Single Stems",
        price: 18,
        description: "The ultimate single rose. Bold, saturated deep crimson velvet flower with dual lifelike chenille leaves.",
        image: "https://images.unsplash.com/photo-1550950158-d0d960dff51b?auto=format&fit=crop&q=80&w=600&h=750",
        bullets: ["Single Deep Red Blossom", "Fully poseable stem", "Beautiful single-stem gift wrap"]
    }
];

// --- 2. State Management ---
let cartState = [];
let likedProducts = {};

// --- Customer Reviews Preseeded Array ---
let reviewsCatalog = [
    {
        name: "Alia Rahman",
        location: "Dhaka",
        rating: 5,
        comment: "Absolutely breathtaking! The Lavender Dream is beautifully weighted. The sage green wrap matches my ceramic planter elegantly.",
        product: "Lavender Dream"
    },
    {
        name: "Samira Chowdhury",
        location: "Chittagong",
        rating: 5,
        comment: "I bought the Classic Tulip Trio as an anniversary surprise. My partner loved that they will literally last forever!",
        product: "Classic Tulip Trio"
    },
    {
        name: "Zayn Malik",
        location: "Sylhet",
        rating: 5,
        comment: "Stunning craftsmanship. You can tell they put active, skilled work into each stem. Will definitely buy more potted minis.",
        product: "Potted Lavender Mini"
    },
    {
        name: "Sarah Khan",
        location: "Dhaka",
        rating: 5,
        comment: "The single velvet crimson rose is stunning. The dual plush leaves feel so sturdy and the stem is fully shapeable!",
        product: "Crimson Rose"
    },
    {
        name: "Farhan Karim",
        location: "Barishal",
        rating: 5,
        comment: "Free gift wrapping was wonderfully structured in thick archival kraft folds. Extremely high-quality presentation.",
        product: "Custom Bouquet"
    }
];

// --- 3. DOM Elements Selector ---
const productGrid = document.getElementById("product-grid");
const filterButtons = document.querySelectorAll(".filter-btn");

// Cart UI selectors
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-backdrop");
const cartToggleBtn = document.getElementById("cart-toggle");
const cartCloseBtn = document.getElementById("cart-close");
const shopNowBtn = document.getElementById("shop-now-btn");
const cartBadge = document.getElementById("cart-badge");
const emptyState = document.getElementById("cart-empty-state");
const filledState = document.getElementById("cart-filled-state");
const cartItemsContainer = document.getElementById("cart-items-container");
const subtotalAmount = document.getElementById("subtotal-amount");
const totalAmount = document.getElementById("total-amount");
const shippingRateText = document.getElementById("shipping-rate-text");
const checkoutBtn = document.getElementById("checkout-btn");

// Header navigation / Success Modal / Toast selectors
const mobileMenuBtn = document.getElementById("mobile-menu-toggle");
const mobileNavPanel = document.getElementById("mobile-nav-panel");
const mobileNavCloseBtn = document.getElementById("mobile-nav-close");
const successModal = document.getElementById("success-modal");
const closeModalBtn = document.getElementById("close-modal");
const subscribeForm = document.getElementById("subscribe-form");
const subscribeSuccess = document.getElementById("subscribe-success");
const subscriberEmailInput = document.getElementById("subscriber-email");
const toast = document.getElementById("toast");
const toastText = document.getElementById("toast-text");

// --- 4. Main Initialization Lifecycle ---
document.addEventListener("DOMContentLoaded", () => {
    // Render all elements initially
    renderProducts("All");
    renderReviews();
    setupEventListeners();
});

// --- Custom Drifting Reviews Renderer ---
function renderReviews() {
    const marquee = document.getElementById("html-reviews-marquee");
    if (!marquee) return;
    marquee.innerHTML = "";

    // Double up catalog array for infinite marquee illusion
    const items = [...reviewsCatalog, ...reviewsCatalog];

    items.forEach(rev => {
        let starsStr = "";
        for (let i = 1; i <= 5; i++) {
            starsStr += `<span style="color: ${i <= rev.rating ? "#D470A2" : "#e0e0e0"}; font-size: 1rem; margin-right: 2px;">★</span>`;
        }

        const card = document.createElement("div");
        card.className = "review-card-html";
        card.innerHTML = `
            <div style="margin-bottom: 1rem;">
                <div style="margin-bottom: 0.5rem; display: flex; align-items: center;">
                    ${starsStr}
                </div>
                <p style="font-size: 0.85rem; font-style: italic; color: #4A4A4A; line-height: 1.5; margin: 0;">
                    "${rev.comment}"
                </p>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #F2EBEF; padding-top: 0.75rem; margin-top: 0.5rem;">
                <div>
                    <h5 style="font-family: var(--font-serif); font-size: 0.8rem; margin: 0; color: var(--neutral-dark);">${rev.name}</h5>
                    <span style="font-size: 0.7rem; color: #999; display: block;">${rev.location}</span>
                </div>
                <span style="font-size: 0.65rem; background-color: var(--secondary-bg); color: var(--primary-brand); font-weight: 600; padding: 2px 8px; border-radius: 20px; text-transform: uppercase; letter-spacing: 0.5px;">
                    ${rev.product}
                </span>
            </div>
        `;
        marquee.appendChild(card);
    });
}


// --- 5. Custom Showcase Exhibition Rendering ---
function renderProducts(categoryFilter = "All") {
    if (!productGrid) return;
    productGrid.innerHTML = "";

    const filtered = categoryFilter === "All" 
        ? PRODUCT_CATALOG 
        : PRODUCT_CATALOG.filter(p => p.category === categoryFilter);

    filtered.forEach(item => {
        const isLiked = likedProducts[item.id] ? "liked" : "";
        const bulletHTML = item.bullets.map(b => `
            <div class="bullet-line">
                <span class="bullet-dot"></span>
                <span>${b}</span>
            </div>
        `).join("");

        const card = document.createElement("div");
        card.className = "product-card";
        card.setAttribute("data-category", item.category);

        card.innerHTML = `
            <div class="product-media">
                <!-- PLACEHOLDER_START: Product Portrait for ${item.title} -->
                <img src="${item.image}" alt="${item.title}" class="product-img" referrerPolicy="no-referrer">
                <!-- PLACEHOLDER_END: Product Portrait -->
                
                <button class="wishlist-btn ${isLiked}" data-id="${item.id}" aria-label="Add to wishlist">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                </button>
                <span class="product-category-tag">${item.category}</span>
            </div>
            <div class="product-details">
                <div class="product-header-line">
                    <h3 class="product-title">${item.title}</h3>
                    <span class="product-price">${item.price}</span>
                </div>
                <p class="product-desc">${item.description}</p>
                <div class="product-bullets-list">
                    ${bulletHTML}
                </div>
                <button class="add-bag-btn" data-id="${item.id}">Add to Floral Bag</button>
            </div>
        `;
        productGrid.appendChild(card);
    });

    // Reattach dynamically created event controls
    attachWishlistHandlers();
    attachCartAddHandlers();
}

// --- 6. Event Listeners Coordination ---
function setupEventListeners() {
    // Showcase Category Pill Clicks
    filterButtons.forEach(btn => {
        btn.addEventListener("click", (e) => {
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            const filterValue = btn.getAttribute("data-category");
            renderProducts(filterValue);
        });
    });

    // Cart Drawer Toggle controls (Open/Close)
    if (cartToggleBtn) {
        cartToggleBtn.addEventListener("click", () => toggleCartDrawer(true));
    }
    if (cartCloseBtn) {
        cartCloseBtn.addEventListener("click", () => toggleCartDrawer(false));
    }
    if (cartBackdrop) {
        cartBackdrop.addEventListener("click", () => toggleCartDrawer(false));
    }
    if (shopNowBtn) {
        shopNowBtn.addEventListener("click", () => {
            toggleCartDrawer(false);
            document.getElementById("showcase").scrollIntoView({ behavior: "smooth" });
        });
    }

    // Interactive FAQ Accordion toggler logic
    const accordionHeaders = document.querySelectorAll(".accordion-header");
    accordionHeaders.forEach(header => {
        header.addEventListener("click", () => {
            const parentItem = header.parentElement;
            const content = header.nextElementSibling;
            
            // Check if active, toggle accordingly
            if (parentItem.classList.contains("active")) {
                parentItem.classList.remove("active");
                content.style.maxHeight = "0";
            } else {
                // Collapse sibling accordion bars
                document.querySelectorAll(".accordion-item").forEach(item => {
                    item.classList.remove("active");
                    const c = item.querySelector(".accordion-content");
                    if (c) c.style.maxHeight = "0";
                });

                parentItem.classList.add("active");
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });

    // Mobile Navigation burger triggers
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener("click", () => {
            mobileNavPanel.classList.add("open");
        });
    }
    if (mobileNavCloseBtn) {
        mobileNavCloseBtn.addEventListener("click", () => {
            mobileNavPanel.classList.remove("open");
        });
    }

    // Intercept mobile anchors and close menu
    document.querySelectorAll(".mobile-link").forEach(link => {
        link.addEventListener("click", () => {
            mobileNavPanel.classList.remove("open");
        });
    });

    // Submittal Signups
    if (subscribeForm) {
        subscribeForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const email = subscriberEmailInput.value;
            if (email.trim()) {
                subscribeForm.classList.add("hidden");
                subscribeSuccess.classList.remove("hidden");
                triggerToast("🎁 You entered the curated Circle. Check your inbox!");
            }
        });
    }

    // WhatsApp Order Action
    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", () => {
            if (cartState.length === 0) return;
            
            const phoneNumber = "8801700000000"; // Placeholder business number
            const listString = cartState
                .map(item => `• ${item.quantity}x ${item.product.title} ($${item.product.price * item.quantity})`)
                .join("\n");
                
            const rawSubtotal = cartState.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
            const shippingFee = rawSubtotal >= 75 ? 0 : 6.99;
            const totalAmountStr = (rawSubtotal + shippingFee).toFixed(2);
            const shippingString = rawSubtotal >= 75 ? "FREE" : "$6.99";

            const textMessage = `Hi Kaarupushpo! 🌸\n\nI would like to place an order for the following everlasting blossoms from the web boutique:\n\n${listString}\n\n• Subtotal: $${rawSubtotal.toFixed(2)}\n• Shipping: ${shippingString}\n• Total Amount: $${totalAmountStr}\n\nPlease guide me through custom payment & shipping setups! Thank you ✨`;
            
            triggerToast("Redirecting to WhatsApp to place your order...");
            const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(textMessage)}`;
            toggleCartDrawer(false);
            
            setTimeout(() => {
                window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
            }, 1200);
        });
    }

    // HTML Reviews Form interactive hooks
    const addReviewBtn = document.getElementById("add-review-btn-html");
    const closeReviewFormBtn = document.getElementById("close-review-form-html");
    const reviewFormPanel = document.getElementById("html-review-form-panel");
    const submitReviewForm = document.getElementById("submit-review-form-html");

    if (addReviewBtn && reviewFormPanel) {
        addReviewBtn.addEventListener("click", () => {
            reviewFormPanel.classList.remove("hidden");
            addReviewBtn.classList.add("hidden");
        });
    }

    if (closeReviewFormBtn && reviewFormPanel && addReviewBtn) {
        closeReviewFormBtn.addEventListener("click", () => {
            reviewFormPanel.classList.add("hidden");
            addReviewBtn.classList.remove("hidden");
        });
    }

    if (submitReviewForm) {
        submitReviewForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("html-rev-name").value.trim();
            const loc = document.getElementById("html-rev-loc").value.trim();
            const prod = document.getElementById("html-rev-prod").value;
            const rating = parseInt(document.getElementById("html-rev-rating").value);
            const comm = document.getElementById("html-rev-comm").value.trim();

            if (!name || !loc || !comm) {
                triggerToast("⚠️ Please fill in all feedback fields.");
                return;
            }

            const newObj = {
                name: name,
                location: loc,
                rating: rating,
                comment: comm,
                product: prod
            };

            reviewsCatalog.unshift(newObj);
            renderReviews();

            // Clear inputs
            document.getElementById("html-rev-name").value = "";
            document.getElementById("html-rev-loc").value = "";
            document.getElementById("html-rev-comm").value = "";

            reviewFormPanel.classList.add("hidden");
            if (addReviewBtn) addReviewBtn.classList.remove("hidden");

            triggerToast("💖 Thank you! Your review has been added to our drifting showcase.");
        });
    }
}

// --- 7. Cart Core Action Workflows ---
function toggleCartDrawer(open) {
    if (open) {
        cartDrawer.classList.add("open");
        cartBackdrop.classList.add("open");
        renderCartDrawer();
    } else {
        cartDrawer.classList.remove("open");
        cartBackdrop.classList.remove("open");
    }
}

function attachCartAddHandlers() {
    const addBtns = document.querySelectorAll(".add-bag-btn");
    addBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-id");
            const product = PRODUCT_CATALOG.find(p => p.id === id);
            
            if (product) {
                addToBag(product);
            }
        });
    });
}

function addToBag(product) {
    const existingIndex = cartState.findIndex(item => item.product.id === product.id);
    
    if (existingIndex > -1) {
        cartState[existingIndex].quantity += 1;
    } else {
        cartState.push({ product, quantity: 1 });
    }
    
    updateCartBadge();
    triggerToast(`💖 Added "${product.title}" to your curated bag!`);
}

function updateCartBadge() {
    const totalCount = cartState.reduce((sum, item) => sum + item.quantity, 0);
    if (cartBadge) {
        cartBadge.innerText = totalCount;
        if (totalCount > 0) {
            cartBadge.classList.add("animate-pulse");
        } else {
            cartBadge.classList.remove("animate-pulse");
        }
    }
}

function renderCartDrawer() {
    if (cartState.length === 0) {
        emptyState.classList.remove("hidden");
        filledState.classList.add("hidden");
        return;
    }

    emptyState.classList.add("hidden");
    filledState.classList.remove("hidden");
    cartItemsContainer.innerHTML = "";

    cartState.forEach(item => {
        const row = document.createElement("div");
        row.className = "cart-item-row";
        row.innerHTML = `
            <div class="cart-item-image">
                <img src="${item.product.image}" alt="${item.product.title}" referrerPolicy="no-referrer">
            </div>
            <div class="cart-item-info">
                <div>
                    <div class="cart-item-title-row">
                        <h4 class="cart-item-title">${item.product.title}</h4>
                        <span class="cart-item-price">$${item.product.price * item.quantity}</span>
                    </div>
                    <span class="cart-item-category">${item.product.category}</span>
                </div>
                <div class="cart-item-actions">
                    <div class="qty-ctrl">
                        <button class="qty-btn dec-btn" data-id="${item.product.id}">-</button>
                        <span class="qty-number">${item.quantity}</span>
                        <button class="qty-btn inc-btn" data-id="${item.product.id}">+</button>
                    </div>
                    <button class="item-delete-btn" data-id="${item.product.id}">Remove</button>
                </div>
            </div>
        `;
        cartItemsContainer.appendChild(row);
    });

    // Rebind cart quantity and delete elements handlers
    attachCartInlineActions();
    calculateTotalAmount();
}

function attachCartInlineActions() {
    // Increments
    const incBtns = document.querySelectorAll(".inc-btn");
    incBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-id");
            const index = cartState.findIndex(item => item.product.id === id);
            if (index > -1) {
                cartState[index].quantity += 1;
                updateCartBadge();
                renderCartDrawer();
            }
        });
    });

    // Decrements
    const decBtns = document.querySelectorAll(".dec-btn");
    decBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-id");
            const index = cartState.findIndex(item => item.product.id === id);
            if (index > -1) {
                if (cartState[index].quantity > 1) {
                    cartState[index].quantity -= 1;
                } else {
                    cartState.splice(index, 1);
                }
                updateCartBadge();
                renderCartDrawer();
            }
        });
    });

    // Deletes
    const deleteBtns = document.querySelectorAll(".item-delete-btn");
    deleteBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-id");
            const index = cartState.findIndex(item => item.product.id === id);
            if (index > -1) {
                cartState.splice(index, 1);
                updateCartBadge();
                renderCartDrawer();
                triggerToast("Item removed.");
            }
        });
    });
}

function calculateTotalAmount() {
    const rawSubtotal = cartState.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    if (subtotalAmount) {
        subtotalAmount.innerText = `$${rawSubtotal.toFixed(2)}`;
    }

    // Premium logic threshold delivery rates
    let shippingFee = 0;
    if (rawSubtotal < 75) {
        shippingFee = 6.99;
        if (shippingRateText) shippingRateText.innerHTML = `<span class="italic text-gray-500">$6.99 (Add $${(75 - rawSubtotal).toFixed(2)} more for FREE wrapping!)</span>`;
    } else {
        shippingFee = 0;
        if (shippingRateText) shippingRateText.innerHTML = `<span class="text-highlight bold uppercase text-xs">FREE SHIPPING DISPATCH!</span>`;
    }

    const estimatedTotalSub = rawSubtotal + shippingFee;
    if (totalAmount) {
        totalAmount.innerText = `$${estimatedTotalSub.toFixed(2)}`;
    }
}

// --- 8. Wishlist Interaction Handler ---
function attachWishlistHandlers() {
    const wishlistBtns = document.querySelectorAll(".wishlist-btn");
    wishlistBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-id");
            likedProducts[id] = !likedProducts[id];
            
            if (likedProducts[id]) {
                btn.classList.add("liked");
                triggerToast("💖 Added to your boutique wishlist!");
            } else {
                btn.classList.remove("liked");
                triggerToast("Removed from wishlist.");
            }
        });
    });
}

// --- 9. Toast Notification Popup Engine ---
function triggerToast(message) {
    if (!toast || !toastText) return;
    toastText.innerText = message;
    toast.classList.add("show");
    
    // Auto collapse after 3.5s
    setTimeout(() => {
        toast.classList.remove("show");
    }, 3500);
}
