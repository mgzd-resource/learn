
// Model data
const models = {
    'linear': {
        name: 'Linear Regression',
        use: 'Predicting continuous numbers with linear relationships',
        example: 'Predicting blood pressure based on age and weight',
        pros: 'Extremely interpretable, works with small datasets (100+ samples), simple to implement',
        cons: 'Assumes linear relationships, struggles with complex patterns',
        tip: 'Use when you expect a straight-line relationship between inputs and output'
    },
    'polynomial': {
        name: 'Polynomial Regression',
        use: 'Predicting continuous numbers with curved relationships',
        example: 'Drug absorption over time (increases then decreases)',
        pros: 'Captures non-linear patterns, still relatively interpretable',
        cons: 'Can overfit easily, requires careful degree selection',
        tip: 'Good for relationships that follow a clear curve pattern'
    },
    'random-forest-reg': {
        name: 'Random Forest (Regression)',
        use: 'Complex numerical predictions with mixed data types',
        example: 'Hospital stay duration based on various patient factors',
        pros: 'Handles complex patterns, resistant to overfitting, works with mixed data',
        cons: 'Less interpretable than linear models, slower predictions',
        tip: 'Excellent general-purpose choice for tabular data'
    },
    'logistic': {
        name: 'Logistic Regression',
        use: 'Binary classification (yes/no outcomes)',
        example: 'Will a patient develop diabetes in the next 5 years?',
        pros: 'Very interpretable, gives probabilities, works with moderate datasets',
        cons: 'Assumes S-shaped relationship, struggles with complex patterns',
        tip: 'First choice for binary classification when interpretability matters'
    },
    'decision-tree': {
        name: 'Decision Tree',
        use: 'Classification with need for full interpretability',
        example: 'Creating clinical decision rules for diagnosis',
        pros: 'Completely transparent, can visualize decision process, handles mixed data',
        cons: 'Can be unstable, prone to overfitting',
        tip: 'Use when you need to explain every decision to stakeholders'
    },
    'random-forest': {
        name: 'Random Forest (Classification)',
        use: 'Accurate classification without needing interpretability',
        example: 'Predicting disease risk categories',
        pros: 'Very accurate, handles complex patterns, robust to outliers',
        cons: 'Black box model, harder to interpret than single trees',
        tip: 'Great when accuracy is more important than explainability'
    },
    'knn': {
        name: 'k-Nearest Neighbors (kNN)',
        use: 'Classification based on similarity to past cases',
        example: 'Diagnosing based on similar patient profiles',
        pros: 'Simple concept, no training needed, naturally handles multi-class',
        cons: 'Slow with large datasets, sensitive to irrelevant features, requires scaling',
        tip: 'Remove irrelevant features first - only use what truly matters'
    },
    'svm': {
        name: 'Support Vector Machine (SVM)',
        use: 'Classification with clear separation between classes',
        example: 'Classifying tissue samples as healthy/diseased',
        pros: 'Effective in high-dimensional spaces, memory efficient',
        cons: 'Less interpretable, requires careful tuning, needs feature scaling',
        tip: 'Start with linear kernel for interpretability'
    },
    'kmeans': {
        name: 'K-Means Clustering',
        use: 'Finding natural groupings without predefined categories',
        example: 'Discovering patient profiles from health data',
        pros: 'Simple and fast, great for exploration, reveals unexpected patterns',
        cons: 'Must choose number of clusters, results can vary',
        tip: 'Use to explore data before building predictive models'
    },
    'cnn': {
        name: 'Convolutional Neural Network (CNN)',
        use: 'Analyzing images (X-rays, MRIs, CT scans)',
        example: 'Detecting tumors in medical images',
        pros: 'Extremely powerful for images, can detect subtle patterns',
        cons: 'Needs thousands of images, computationally expensive, black box',
        tip: 'Use transfer learning to reduce data requirements'
    }
};

// Decision tree structure
const decisionTree = {
    start: {
        question: "What are you trying to predict?",
        options: [
            { text: "A Number (Quantitative)", next: "quantitative", class: "" },
            { text: "A Category (Qualitative)", next: "qualitative", class: "blue" },
            { text: "Natural Groups (Clustering)", next: "clustering", class: "green" },
            { text: "Image Patterns (Vision)", next: "vision", class: "purple" }
        ]
    },
    quantitative: {
        question: "What relationship do you expect?",
        options: [
            { text: "Straight Line", next: "linear", class: "" },
            { text: "Curved Pattern", next: "polynomial", class: "blue" },
            { text: "Complex/Unknown", next: "random-forest-reg", class: "green" }
        ]
    },
    qualitative: {
        question: "How many categories?",
        options: [
            { text: "Two (Yes/No)", next: "logistic", class: "" },
            { text: "Multiple Categories", next: "multiple-categories", class: "blue" }
        ]
    },
    "multiple-categories": {
        question: "Do you need to explain decisions?",
        options: [
            { text: "Yes - Need Interpretability", next: "decision-tree", class: "green" },
            { text: "No - Accuracy Priority", next: "random-forest", class: "purple" }
        ]
    },
    clustering: {
        question: "How are your groups structured?",
        options: [
            { text: "Similar Cases", next: "knn", class: "green" },
            { text: "Clear Boundaries", next: "svm", class: "purple" },
            { text: "No Labels (Unsupervised)", next: "kmeans", class: "" }
        ]
    },
    vision: {
        question: "What type of images?",
        options: [
            { text: "Medical Images (X-ray, MRI, CT)", next: "cnn", class: "purple" }
        ]
    }
};

// State management
let currentStage = 'start';
let historyStack = [];
let pathHistory = ['Start'];

// Initialize
function init() {
    renderDecisionStage(currentStage);
    renderModelCards();
}

// Render decision stage
function renderDecisionStage(stage) {
    const container = document.getElementById('decisionTree');
    const data = decisionTree[stage];
    
    if (!data) {
        // It's a model result
        renderModelResult(stage);
        return;
    }
    
    let html = `
        <div class="decision-stage active">
            <div class="stage-question">${data.question}</div>
            <div class="options-grid">
    `;
    
    data.options.forEach(option => {
        html += `
            <button class="option-btn ${option.class}" onclick="selectOption('${option.next}', '${option.text}')">
                ${option.text}
            </button>
        `;
    });
    
    html += `
            </div>
        </div>
    `;
    
    container.innerHTML = html;
    
    // Update back button state
    document.getElementById('backBtn').disabled = historyStack.length === 0;
}

// Render model result
function renderModelResult(modelKey) {
    const container = document.getElementById('decisionTree');
    const model = models[modelKey];
    
    if (!model) {
        console.error('Model not found:', modelKey);
        return;
    }
    
    const html = `
        <div class="decision-stage active">
            <div class="model-result">
                <h3>${model.name}</h3>
                <p>${model.use}</p>
                <p><strong>Example:</strong> ${model.example}</p>
                <button class="learn-more-btn" onclick="learnMore('${modelKey}')">
                    📖 Learn More Details
                </button>
            </div>
        </div>
    `;
    
    container.innerHTML = html;
    
    // Update back button state
    document.getElementById('backBtn').disabled = historyStack.length === 0;
}

// Handle option selection
function selectOption(next, optionText) {
    historyStack.push(currentStage);
    pathHistory.push(optionText);
    currentStage = next;
    
    updateBreadcrumb();
    renderDecisionStage(currentStage);
}

// Go back
function goBack() {
    if (historyStack.length === 0) return;
    
    currentStage = historyStack.pop();
    pathHistory.pop();
    
    updateBreadcrumb();
    renderDecisionStage(currentStage);
}

// Reset decision tree
function resetDecisionTree() {
    currentStage = 'start';
    historyStack = [];
    pathHistory = ['Start'];
    
    updateBreadcrumb();
    renderDecisionStage(currentStage);
}

// Update breadcrumb
function updateBreadcrumb() {
    document.getElementById('pathText').textContent = pathHistory.join(' → ');
}

// Learn more - switch to model reference page
function learnMore(modelKey) {
    showPage(2);
    
    // Scroll to and expand the specific model
    setTimeout(() => {
        const modelCard = document.querySelector(`[data-model="${modelKey}"]`);
        if (modelCard) {
            modelCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            if (!modelCard.classList.contains('expanded')) {
                modelCard.click();
            }
        }
    }, 100);
}

// Render model cards
function renderModelCards() {
    const container = document.getElementById('modelsList');
    let html = '';
    
    Object.keys(models).forEach(key => {
        const model = models[key];
        html += `
            <div class="model-card" data-model="${key}" onclick="toggleModel(this)">
                <div class="model-header">
                    <h3>${model.name}</h3>
                    <span class="expand-icon">▼</span>
                </div>
                <div class="model-content">
                    <div class="model-body">
                        <div class="model-section">
                            <strong>📌 Use For:</strong>
                            <p>${model.use}</p>
                        </div>
                        
                        <div class="model-section">
                            <strong>💡 Example:</strong>
                            <p>${model.example}</p>
                        </div>
                        
                        <div class="model-highlights">
                            <strong>✅ Pros:</strong>
                            <p>${model.pros}</p>
                        </div>
                        
                        <div class="model-highlights">
                            <strong>⚠️ Cons:</strong>
                            <p>${model.cons}</p>
                        </div>
                        
                        <div class="model-highlights" style="background: linear-gradient(135deg, #fff5e6 0%, #ffe8cc 100%);">
                            <strong>💭 Pro Tip:</strong>
                            <p>${model.tip}</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// Toggle model card expansion
function toggleModel(card) {
    const wasExpanded = card.classList.contains('expanded');
    
    // Close all cards
    document.querySelectorAll('.model-card').forEach(c => {
        c.classList.remove('expanded');
    });
    
    // Open clicked card if it wasn't expanded
    if (!wasExpanded) {
        card.classList.add('expanded');
    }
}

// Page navigation
function showPage(pageNum) {
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
    
    document.getElementById('page' + pageNum).classList.add('active');
    document.querySelectorAll('.tab')[pageNum - 1].classList.add('active');
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Initialize on load
window.onload = init;
