const dietDatabase = {
    lose: [
        { meal: "Breakfast", food: "Boiled Eggs & Green Tea" },
        { meal: "Lunch", food: "Grilled Chicken & Salad" },
        { meal: "Snack", food: "Handful of Almonds" },
        { meal: "Dinner", food: "Vegetable Soup & Fish" }
    ],
    gain: [
        { meal: "Breakfast", food: "Peanut Butter Toast & Milk" },
        { meal: "Lunch", food: "Brown Rice & Beef" },
        { meal: "Snack", food: "Banana Protein Shake" },
        { meal: "Dinner", food: "Sweet Potato & Chicken" }
    ],
    maintain: [
        { meal: "Breakfast", food: "Muesli with Yogurt" },
        { meal: "Lunch", food: "Turkey Sandwich" },
        { meal: "Snack", food: "Fruit Bowl" },
        { meal: "Dinner", food: "Lentil Curry & Quinoa" }
    ]
};

const bgImage = document.getElementById('main-bg');
const canvas = document.getElementById('sig-canvas');
const ctx = canvas.getContext('2d');
let isDrawing = false;

// Function to Switch Pages
function showSection(id) {
    document.querySelectorAll('section').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

// Draw Signature Logic
canvas.addEventListener('mousedown', () => isDrawing = true);
window.addEventListener('mouseup', () => { isDrawing = false; ctx.beginPath(); });
canvas.addEventListener('mousemove', (e) => {
    if (!isDrawing) return;
    const rect = canvas.getBoundingClientRect();
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#000';
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
});

function clearSignature() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function resetPage() {
    bgImage.src = 'https://plus.unsplash.com/premium_photo-1726736525038-66c5306e08b0?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';
    showSection('input-section');
    clearSignature();
}

function generatePlan() {
    const name = document.getElementById('userName').value;
    const weight = document.getElementById('userWeight').value;
    const height = document.getElementById('userHeight').value;
    const goal = document.getElementById('dietGoal').value;

    if(!name || !weight || !height) {
        alert("Please fill in Name, Weight, and Height!");
        return;
    }

    // Change background photo for Result Page
    bgImage.src = 'https://plus.unsplash.com/premium_photo-1723651282262-96366b170752?q=80&w=1173&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';
    
    // Update Pledge Name
    document.getElementById('pledge-name').innerText = name;

    // Simple Calc
    let target = goal === 'gain' ? 2800 : goal === 'lose' ? 1800 : 2200;
    document.getElementById('cal-target').innerText = target;

    // Build Diet List
    const display = document.getElementById('diet-display');
    display.innerHTML = "";
    dietDatabase[goal].forEach(item => {
        display.innerHTML += `<p><strong>${item.meal}:</strong> ${item.food}</p>`;
    });

    // SHOW THE PLEDGE PAGE
    showSection('result-section');
}