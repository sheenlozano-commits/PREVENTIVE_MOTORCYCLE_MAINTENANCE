// Initialize Firebase with your configuration
const firebaseConfig = {
    apiKey: "AIzaSyCRuucs9vHcYAZGzZyF5exDX6ySCVcLUbM",
    authDomain: "vehicle-b4068.firebaseapp.com",
    projectId: "vehicle-b4068",
    storageBucket: "vehicle-b4068.firebasestorage.app",
    messagingSenderId: "498633293522",
    appId: "1:498633293522:android:8366a247af3ea446d0f70b"
};

// Initialize Firebase
let firebaseApp, db;
try {
    firebaseApp = firebase.initializeApp(firebaseConfig);
    db = firebase.firestore(); // Initialize Firestore
    console.log('Firebase initialized successfully');
} catch (error) {
    console.error('Firebase initialization error:', error);
}

// Expert System Knowledge Base
const maintenanceKnowledgeBase = {
    // Maintenance recommendations based on mileage
    mileageBased: [
        {
            mileage: 1000,
            title: "Initial Break-in Service",
            description: "First major service after break-in period",
            priority: "high",
            steps: [
                "Change engine oil and filter",
                "Check and adjust chain tension",
                "Inspect brake pads and fluid levels",
                "Check all fasteners for proper torque",
                "Inspect tire pressure and condition"
            ],
            conditions: ["all"]
        },
        {
            mileage: 3000,
            title: "Regular Maintenance Service",
            description: "Routine service for optimal performance",
            priority: "medium",
            steps: [
                "Change engine oil and filter",
                "Clean and lubricate chain",
                "Check brake pads and replace if worn",
                "Inspect tire tread depth and pressure",
                "Check fluid levels (coolant, brake fluid)"
            ],
            conditions: ["all"]
        },
        {
            mileage: 6000,
            title: "Intermediate Service",
            description: "Comprehensive maintenance check",
            priority: "high",
            steps: [
                "Change engine oil and filter",
                "Replace air filter",
                "Check valve clearances (if applicable)",
                "Inspect spark plugs",
                "Check battery terminals and charge"
            ],
            conditions: ["all"]
        },
        {
            mileage: 12000,
            title: "Major Service",
            description: "Extensive maintenance for long-term reliability",
            priority: "high",
            steps: [
                "Change engine oil and filter",
                "Replace air filter",
                "Check and adjust valve clearances",
                "Replace spark plugs",
                "Change coolant (liquid-cooled engines)",
                "Inspect clutch plates and cable"
            ],
            conditions: ["all"]
        }
    ],
    
    // Maintenance based on concerns
    concernBased: {
        oil: {
            title: "Oil Change Needed",
            description: "Regular oil changes are critical for engine longevity",
            priority: "high",
            steps: [
                "Warm up engine for 5 minutes",
                "Place oil drain pan under engine",
                "Remove drain plug and drain oil completely",
                "Replace oil filter",
                "Reinstall drain plug with new washer",
                "Add recommended type and amount of oil",
                "Check oil level with dipstick"
            ]
        },
        tire: {
            title: "Tire Inspection & Maintenance",
            description: "Proper tire maintenance ensures safety and handling",
            priority: "high",
            steps: [
                "Check tire pressure (refer to manual for PSI)",
                "Inspect tire tread depth (minimum 1mm)",
                "Look for cracks, cuts, or bulges in sidewalls",
                "Check wheel balance and alignment",
                "Clean wheels and inspect for damage"
            ]
        },
        chain: {
            title: "Chain Maintenance",
            description: "A well-maintained chain improves performance and safety",
            priority: "medium",
            steps: [
                "Clean chain with appropriate cleaner",
                "Check chain tension (refer to manual for specs)",
                "Lubricate chain with motorcycle-specific lubricant",
                "Inspect sprockets for wear (hooked teeth indicate wear)",
                "Adjust chain tension if necessary"
            ]
        },
        brake: {
            title: "Brake System Check",
            description: "Brakes are critical for rider safety",
            priority: "high",
            steps: [
                "Check brake pad thickness (replace if < 2mm)",
                "Inspect brake fluid level and color (should be clear)",
                "Check brake lines for cracks or leaks",
                "Test brake lever and pedal feel",
                "Bleed brakes if fluid is dark or spongy"
            ]
        },
        battery: {
            title: "Battery Maintenance",
            description: "Proper battery care prevents starting issues",
            priority: "medium",
            steps: [
                "Check battery terminals for corrosion",
                "Clean terminals with baking soda solution if corroded",
                "Test battery voltage (should be 12.6V or higher)",
                "Check electrolyte levels if applicable",
                "Ensure battery is securely mounted"
            ]
        },
        engine: {
            title: "Engine Performance Check",
            description: "Regular engine maintenance ensures optimal performance",
            priority: "medium",
            steps: [
                "Check for unusual noises or vibrations",
                "Monitor oil consumption between changes",
                "Check for oil leaks around gaskets and seals",
                "Listen for irregular idle or misfiring",
                "Check air filter and replace if dirty"
            ]
        }
    },
    
    // Additional recommendations based on riding style
    ridingStyleBased: {
        commuting: [
            {
                title: "Frequent Brake Inspection",
                description: "Commuting involves frequent stops, increasing brake wear",
                priority: "medium",
                steps: [
                    "Check brake pads every 500 miles",
                    "Monitor brake fluid more frequently",
                    "Clean brake calipers regularly to prevent sticking"
                ]
            }
        ],
        "long-distance": [
            {
                title: "Pre-Ride Inspection",
                description: "Essential checks before long trips",
                priority: "high",
                steps: [
                    "Check tire pressure and condition",
                    "Test all lights and electrical systems",
                    "Pack emergency tool kit and spare parts",
                    "Check luggage mounting points"
                ]
            }
        ],
        "off-road": [
            {
                title: "Post-Ride Cleaning & Inspection",
                description: "Off-road riding exposes bike to more dirt and impacts",
                priority: "medium",
                steps: [
                    "Thoroughly clean bike after each ride",
                    "Check for loose bolts and fasteners",
                    "Inspect skid plate and crash protection",
                    "Check air filter for dirt ingestion"
                ]
            }
        ],
        racing: [
            {
                title: "Performance Maintenance",
                description: "High-performance riding requires more frequent maintenance",
                priority: "high",
                steps: [
                    "Change oil more frequently (every 2-3 track days)",
                    "Check tire pressure before each session",
                    "Inspect brakes after each track day",
                    "Check suspension settings and components"
                ]
            }
        ]
    },
    
    // Recommendations based on storage conditions
    storageBased: {
        uncovered: [
            {
                title: "Weather Protection",
                description: "Outdoor storage requires additional protection",
                priority: "medium",
                steps: [
                    "Use a breathable, waterproof motorcycle cover",
                    "Apply additional corrosion protection to exposed metal",
                    "Consider using a battery tender",
                    "Check tire pressure more frequently as temperature changes affect it"
                ]
            }
        ]
    }
};

// DOM Elements
const bikeTypeSelect = document.getElementById('bike-type');
const mileageInput = document.getElementById('mileage');
const lastServiceInput = document.getElementById('last-service');
const concernCheckboxes = document.querySelectorAll('input[type="checkbox"]');
const ridingStyleSelect = document.getElementById('riding-style');
const storageSelect = document.getElementById('storage');
const analyzeBtn = document.getElementById('analyze-btn');
const resetBtn = document.getElementById('reset-btn');
const filterButtons = document.querySelectorAll('.filter-btn');
const welcomeMessage = document.getElementById('welcome-message');
const resultsContent = document.getElementById('results-content');
const recommendationsList = document.getElementById('recommendations-list');
const summaryType = document.getElementById('summary-type');
const summaryMileage = document.getElementById('summary-mileage');
const summaryPriority = document.getElementById('summary-priority');
const summaryNextService = document.getElementById('summary-next-service');

// ADDED: Save maintenance report to Firestore
async function saveMaintenanceReport(maintenanceData) {
    try {
        if (!db) {
            console.error('Firestore not initialized');
            return false;
        }
        
        const reportRef = await db.collection('maintenance_reports').add({
            ...maintenanceData,
            timestamp: firebase.firestore.FieldValue.serverTimestamp(),
            createdAt: new Date().toISOString()
        });
        
        console.log('Maintenance report saved with ID:', reportRef.id);
        return true;
    } catch (error) {
        console.error('Error saving to Firestore:', error);
        return false;
    }
}

// ADDED: Load maintenance history from Firestore
async function loadMaintenanceHistory() {
    try {
        if (!db) {
            console.error('Firestore not initialized');
            return [];
        }
        
        const snapshot = await db.collection('maintenance_reports')
            .orderBy('timestamp', 'desc')
            .limit(10)
            .get();
        
        const history = [];
        snapshot.forEach(doc => {
            history.push({
                id: doc.id,
                ...doc.data()
            });
        });
        
        return history;
    } catch (error) {
        console.error('Error loading from Firestore:', error);
        return [];
    }
}

// Initialize the application
function initApp() {
    // Set current year in footer
    document.getElementById('current-year').textContent = new Date().getFullYear();
    
    // Set up event listeners
    analyzeBtn.addEventListener('click', analyzeMaintenance);
    resetBtn.addEventListener('click', resetForm);
    
    // Set up filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            // Filter recommendations
            filterRecommendations(this.getAttribute('data-filter'));
        });
    });
    
    // ADDED: Test Firestore connection
    if (db) {
        try {
            // Test write (optional - for debugging)
            db.collection('connection_test').add({
                test: 'Firestore connection successful',
                timestamp: new Date().toISOString()
            }).then(() => {
                console.log('Firestore connection test successful');
            }).catch(error => {
                console.warn('Firestore test failed (might need security rules setup):', error);
            });
        } catch (error) {
            console.warn('Firestore test error:', error);
        }
    }
}

// Main analysis function
async function analyzeMaintenance() {
    // Validate inputs
    if (!validateInputs()) {
        return;
    }
    
    // Get user inputs
    const bikeType = bikeTypeSelect.value;
    const mileage = parseInt(mileageInput.value);
    const lastService = parseInt(lastServiceInput.value);
    const ridingStyle = ridingStyleSelect.value;
    const storage = storageSelect.value;
    
    // Get selected concerns
    const selectedConcerns = [];
    concernCheckboxes.forEach(checkbox => {
        if (checkbox.checked) {
            selectedConcerns.push(checkbox.value);
        }
    });
    
    // Update summary
    updateSummary(bikeType, mileage);
    
    // Generate recommendations
    const recommendations = generateRecommendations(
        bikeType, mileage, lastService, selectedConcerns, ridingStyle, storage
    );
    
    // Display recommendations
    displayRecommendations(recommendations);
    
    // Show results and hide welcome message
    welcomeMessage.style.display = 'none';
    resultsContent.style.display = 'block';
    
    // ADDED: Save to Firestore
    const maintenanceData = {
        bikeType,
        mileage,
        lastService,
        ridingStyle,
        storage,
        concerns: selectedConcerns,
        recommendations: recommendations.map(rec => ({
            title: rec.title,
            priority: rec.priority,
            reason: rec.reason
        })),
        analysisDate: new Date().toISOString(),
        nextServiceDue: calculateNextService(mileage)
    };
    
    // Save asynchronously (don't wait for it to complete)
    saveMaintenanceReport(maintenanceData).then(success => {
        if (success) {
            console.log('Analysis saved to Firebase');
            // Optional: Show a small notification
            const notification = document.createElement('div');
            notification.textContent = '✓ Analysis saved to cloud';
            notification.style.cssText = `
                position: fixed; bottom: 20px; right: 20px;
                background: #4CAF50; color: white; padding: 10px 20px;
                border-radius: 5px; z-index: 1000; font-size: 14px;
                box-shadow: 0 2px 10px rgba(0,0,0,0.2);
            `;
            document.body.appendChild(notification);
            setTimeout(() => notification.remove(), 3000);
        }
    });
    
    // Scroll to results
    resultsContent.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Validate user inputs
function validateInputs() {
    if (!bikeTypeSelect.value) {
        alert('Please select your motorcycle type.');
        bikeTypeSelect.focus();
        return false;
    }
    
    if (!mileageInput.value || mileageInput.value <= 0) {
        alert('Please enter a valid current mileage.');
        mileageInput.focus();
        return false;
    }
    
    if (!lastServiceInput.value || lastServiceInput.value < 0) {
        alert('Please enter when your last major service was (0 if never).');
        lastServiceInput.focus();
        return false;
    }
    
    return true;
}

// Update summary information
function updateSummary(bikeType, mileage) {
    // Format bike type for display
    const bikeTypeMap = {
        sport: 'Sport Bike',
        cruiser: 'Cruiser',
        touring: 'Touring',
        dirt: 'Dirt Bike',
        scooter: 'Scooter',
        standard: 'Standard'
    };
    
    summaryType.textContent = bikeTypeMap[bikeType] || bikeType;
    summaryMileage.textContent = mileage.toLocaleString() + ' miles';
    
    // Calculate next service due
    const nextService = calculateNextService(mileage);
    summaryNextService.textContent = nextService.toLocaleString() + ' miles';
}

// Calculate next service based on mileage
function calculateNextService(currentMileage) {
    const serviceIntervals = [1000, 3000, 6000, 12000, 18000, 24000];
    
    for (const interval of serviceIntervals) {
        if (currentMileage < interval) {
            return interval;
        }
    }
    
    // If beyond largest interval, recommend next multiple
    return Math.ceil(currentMileage / 6000) * 6000;
}

// Generate recommendations based on inputs
function generateRecommendations(bikeType, mileage, lastService, concerns, ridingStyle, storage) {
    const recommendations = [];
    
    // Add mileage-based recommendations
    maintenanceKnowledgeBase.mileageBased.forEach(item => {
        const milesSinceLastService = mileage - lastService;
        
        // Check if service is due based on mileage intervals
        if (mileage >= item.mileage && milesSinceLastService >= 3000) {
            // Check if this service was already done
            const lastServiceThreshold = item.mileage - 500;
            if (lastService < lastServiceThreshold) {
                recommendations.push({
                    ...item,
                    reason: `Due at ${item.mileage.toLocaleString()} miles`
                });
            }
        }
    });
    
    // Add concern-based recommendations
    concerns.forEach(concern => {
        if (maintenanceKnowledgeBase.concernBased[concern]) {
            recommendations.push({
                ...maintenanceKnowledgeBase.concernBased[concern],
                reason: `Based on your selected concern: ${concern}`
            });
        }
    });
    
    // Add riding style based recommendations
    if (ridingStyle && maintenanceKnowledgeBase.ridingStyleBased[ridingStyle]) {
        maintenanceKnowledgeBase.ridingStyleBased[ridingStyle].forEach(item => {
            recommendations.push({
                ...item,
                reason: `Based on your riding style: ${ridingStyle}`
            });
        });
    }
    
    // Add storage based recommendations
    if (storage && maintenanceKnowledgeBase.storageBased[storage]) {
        maintenanceKnowledgeBase.storageBased[storage].forEach(item => {
            recommendations.push({
                ...item,
                reason: `Based on your storage conditions: ${storage}`
            });
        });
    }
    
    // Add bike-type specific tips
    if (bikeType === 'dirt') {
        recommendations.push({
            title: "Dirt Bike Specific Maintenance",
            description: "Off-road riding requires additional attention",
            priority: "medium",
            steps: [
                "Clean air filter after every ride",
                "Check spoke tension regularly",
                "Inspect wheel bearings for play",
                "Clean and regrease linkage bearings periodically"
            ],
            reason: "Specific to dirt bike maintenance"
        });
    }
    
    // Remove duplicates (based on title)
    const uniqueRecommendations = [];
    const seenTitles = new Set();
    
    recommendations.forEach(rec => {
        if (!seenTitles.has(rec.title)) {
            seenTitles.add(rec.title);
            uniqueRecommendations.push(rec);
        }
    });
    
    // Count high priority items for summary
    const highPriorityCount = uniqueRecommendations.filter(rec => rec.priority === 'high').length;
    summaryPriority.textContent = highPriorityCount;
    
    return uniqueRecommendations;
}

// Display recommendations in the UI
function displayRecommendations(recommendations) {
    // Clear existing recommendations
    recommendationsList.innerHTML = '';
    
    // Sort by priority (high to low)
    const priorityOrder = { high: 1, medium: 2, low: 3 };
    recommendations.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
    
    // Create recommendation elements
    recommendations.forEach(rec => {
        const recommendationElement = document.createElement('div');
        recommendationElement.className = `recommendation-item priority-${rec.priority}`;
        recommendationElement.dataset.priority = rec.priority;
        
        // Priority badge text
        const priorityText = rec.priority === 'high' ? 'High Priority' : 
                            rec.priority === 'medium' ? 'Medium Priority' : 'Low Priority';
        
        // Icon based on priority
        const priorityIcon = rec.priority === 'high' ? 'fa-exclamation-triangle' : 
                            rec.priority === 'medium' ? 'fa-info-circle' : 'fa-check-circle';
        
        recommendationElement.innerHTML = `
            <div class="recommendation-header">
                <div class="recommendation-title">
                    <i class="fas ${priorityIcon}"></i>
                    ${rec.title}
                </div>
                <div class="priority-badge ${rec.priority}">${priorityText}</div>
            </div>
            <div class="recommendation-content">
                <p>${rec.description}</p>
                <p><strong>Reason:</strong> ${rec.reason}</p>
                <div class="recommendation-steps">
                    <strong>Recommended Steps:</strong>
                    <ul>
                        ${rec.steps.map(step => `<li>${step}</li>`).join('')}
                    </ul>
                </div>
            </div>
        `;
        
        recommendationsList.appendChild(recommendationElement);
    });
    
    // If no recommendations, show message
    if (recommendations.length === 0) {
        recommendationsList.innerHTML = `
            <div class="no-recommendations">
                <i class="fas fa-check-circle" style="font-size: 3rem; color: var(--success-color); margin-bottom: 1rem;"></i>
                <h3>No Immediate Maintenance Required</h3>
                <p>Based on your inputs, your motorcycle appears to be well-maintained. Keep up with regular checks and refer to your owner's manual for scheduled maintenance.</p>
            </div>
        `;
    }
}

// Filter recommendations by priority
function filterRecommendations(filter) {
    const allRecommendations = document.querySelectorAll('.recommendation-item');
    
    allRecommendations.forEach(rec => {
        if (filter === 'all' || rec.dataset.priority === filter) {
            rec.style.display = 'block';
        } else {
            rec.style.display = 'none';
        }
    });
}

// Reset form to initial state
function resetForm() {
    // Reset form inputs
    bikeTypeSelect.value = '';
    mileageInput.value = '';
    lastServiceInput.value = '';
    ridingStyleSelect.value = '';
    storageSelect.value = '';
    
    // Uncheck all checkboxes
    concernCheckboxes.forEach(checkbox => {
        checkbox.checked = false;
    });
    
    // Reset filters
    filterButtons.forEach(button => {
        button.classList.remove('active');
        if (button.getAttribute('data-filter') === 'all') {
            button.classList.add('active');
        }
    });
    
    // Show welcome message and hide results
    welcomeMessage.style.display = 'block';
    resultsContent.style.display = 'none';
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Initialize the app when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}