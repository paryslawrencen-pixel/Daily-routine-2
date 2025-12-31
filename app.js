/**
 * PERSONAL SELF-IMPROVEMENT TRACKER
 * Smart Schedule Engine
 */

const RECIPE_BOOK = {
  'Baked Salmon & Sweet Potato with Asparagus': {
    ingredients: ['2 Salmon Fillets', '2 Small Sweet Potatoes', '1 Bunch Asparagus', 'Olive Oil', 'Lemon', 'Salt/Pepper'],
    steps: ['Preheat oven to 200°C.', 'Dice sweet potatoes and toss in oil/salt, roast for 25 mins.', 'Season salmon and asparagus, add to tray for last 12-15 mins.', 'Squeeze lemon over fish and serve.']
  },
  'Beef Mince & Pasta with Mixed Veg': {
    ingredients: ['180g Beef Mince (5%)', '80g Pasta', '1 Cup Frozen Mixed Veg', 'Tomato Puree/Seasoning'],
    steps: ['Boil pasta as per pack instructions.', 'Brown beef mince in a pan until cooked through.', 'Add mixed veg and tomato puree to beef.', 'Drain pasta and combine with beef/veg mix.']
  },
  'Chicken Breast & Brown Rice with Broccoli': {
    ingredients: ['1 Large Chicken Breast', '75g Brown Rice', '1 Cup Broccoli Florets', 'Olive Oil', 'Garlic/Herbs'],
    steps: ['Boil brown rice (takes 20-25 mins).', 'Season and pan-fry chicken breast in oil until golden (15 mins).', 'Steam broccoli for 5-7 mins.', 'Serve chicken over rice with broccoli on the side.']
  },
  'Turkey Mince & Couscous with Peppers': {
    ingredients: ['180g Turkey Mince', '80g Couscous', '1 Large Bell Pepper', 'Chicken Stock', 'Seasoning'],
    steps: ['Sauté diced pepper and turkey mince until cooked.', 'Prepare couscous by soaking in boiling chicken stock (5 mins).', 'Fluff couscous with a fork.', 'Mix turkey/peppers into the couscous.']
  },
  'Canned Tuna & Pasta Salad with Sweetcorn': {
    ingredients: ['1 Canned Tuna (in brine)', '80g Pasta', 'Small Tin Sweetcorn', 'Greek Yogurt (as mayo substitute)', 'Black Pepper'],
    steps: ['Boil and drain pasta, let it cool slightly.', 'Drain tuna and sweetcorn.', 'Mix tuna, corn, and pasta with 2 tbsp Greek yogurt.', 'Season with plenty of black pepper.']
  },
  'Salmon Fillet & Quinoa with Mixed Veg': {
    ingredients: ['1 Salmon Fillet', '75g Quinoa', '1 Cup Frozen Mixed Veg', 'Soy Sauce (optional)'],
    steps: ['Rinse and boil quinoa as per pack (15 mins).', 'Pan-fry or bake salmon fillet.', 'Steam mixed veg.', 'Combine all and add a splash of soy sauce.']
  },
  'Beef Mince & Brown Rice with Spinach': {
    ingredients: ['180g Beef Mince', '75g Brown Rice', '2 Handfuls Spinach', 'Onion/Seasoning'],
    steps: ['Boil brown rice.', 'Brown beef and onions in a pan.', 'Wilt spinach into the beef at the very end.', 'Serve over rice.']
  },
  'Turkey Mince & Pasta with Mixed Veg': {
    ingredients: ['180g Turkey Mince', '80g Pasta', '1 Cup Mixed Veg', 'Herbs/Seasoning'],
    steps: ['Boil pasta.', 'Sauté turkey mince until browned.', 'Add veg and seasoning.', 'Mix everything together.']
  },
  'Chicken Breast & Sweet Potato with Mixed Veg': {
    ingredients: ['1 Large Chicken Breast', '2 Small Sweet Potatoes', '1 Cup Mixed Veg'],
    steps: ['Roast diced sweet potatoes at 200°C (25 mins).', 'Pan-fry chicken breast.', 'Steam mixed veg.', 'Combine and serve.']
  },
  'Canned Tuna & Brown Rice with Spinach': {
    ingredients: ['1 Canned Tuna', '75g Brown Rice', '2 Handfuls Spinach', 'Lemon/Pepper'],
    steps: ['Boil rice.', 'Wilt spinach.', 'Drain tuna and mix with rice and spinach.', 'Season with lemon and pepper.']
  },
  'Turkey Mince & Pasta with Peppers': {
    ingredients: ['180g Turkey Mince', '80g Pasta', '1 Bell Pepper', 'Tomato Sauce'],
    steps: ['Boil pasta.', 'Cook turkey and peppers in a pan.', 'Add tomato sauce.', 'Mix with pasta.']
  },
  'Baked Salmon & Brown Rice with Broccoli': {
    ingredients: ['1 Salmon Fillet', '75g Brown Rice', '1 Cup Broccoli'],
    steps: ['Boil rice.', 'Bake salmon (15 mins).', 'Steam broccoli.', 'Serve together.']
  },
  'Beef Mince & Sweet Potato with Mixed Veg': {
    ingredients: ['200g Beef Mince', '2 Small Sweet Potatoes', '1 Cup Mixed Veg'],
    steps: ['Roast sweet potatoes.', 'Sauté beef mince.', 'Steam veg.', 'Mix and serve.']
  },
  'Chicken Breast & Couscous with Peppers': {
    ingredients: ['1 Chicken Breast', '80g Couscous', '1 Bell Pepper'],
    steps: ['Pan-fry chicken.', 'Soak couscous in stock.', 'Sauté peppers.', 'Combine all.']
  },
  // Adding variety for the 4-week cycle
  'Turkey Burgers & Potatoes with Mixed Veg': {
    ingredients: ['2 Turkey Burgers (or 180g mince shaped)', '2 Large Potatoes', '1 Cup Mixed Veg'],
    steps: ['Cut potatoes into wedges and roast (30 mins).', 'Pan-fry or grill turkey burgers.', 'Steam veg.', 'Serve together.']
  },
  'Boiled Eggs & Quinoa with Spinach': {
    ingredients: ['3 Eggs', '75g Quinoa', '2 Handfuls Spinach', 'Olive Oil'],
    steps: ['Boil eggs for 8 mins, then peel.', 'Cook quinoa (15 mins).', 'Wilt spinach with oil.', 'Serve eggs sliced over quinoa/spinach.']
  },
  'Tuna & Sweet Potato Mash with Broccoli': {
    ingredients: ['1 Canned Tuna', '2 Small Sweet Potatoes', '1 Cup Broccoli'],
    steps: ['Boil and mash sweet potatoes.', 'Mix drained tuna into the mash.', 'Steam broccoli and serve on the side.']
  }
};

const BREAKFAST_BOOK = {
  'Oats, Greek Yogurt, Berries & Peanut Butter': {
    ingredients: ['80g Oats', '150g Greek Yogurt', 'Handful Berries', '1 tbsp Peanut Butter', 'Scoop Whey Protein (Optional)'],
    steps: ['Boil oats with water/milk or soak overnight.', 'Top with Greek yogurt and fresh/frozen berries.', 'Swirl in peanut butter.', 'Mix in protein powder if using for extra gains.']
  },
  'Scrambled Eggs on Wholewheat Toast': {
    ingredients: ['3 Eggs', '2 Slices Wholewheat Bread', 'Butter/Oil', 'Salt/Pepper'],
    steps: ['Whisk eggs in a bowl with seasoning.', 'Heat pan with a little butter.', 'Cook eggs over medium heat, stirring gently until set.', 'Toast bread and serve eggs on top.']
  },
  'Greek Yogurt with Mixed Nuts & Honey': {
    ingredients: ['250g Greek Yogurt', '30g Mixed Nuts', '1 tsp Honey', 'Cinnamon'],
    steps: ['Place yogurt in a bowl.', 'Top with raw mixed nuts.', 'Drizzle with honey and sprinkle cinnamon.']
  },
  'Protein Omelette with Spinach & Peppers': {
    ingredients: ['3 Eggs', 'Handful Spinach', 'Half Bell Pepper', 'Seasoning'],
    steps: ['Dice peppers and sauté in a pan.', 'Whisk eggs and pour over peppers.', 'Add spinach and fold omelette once base is set.', 'Cook until firm.']
  },
  'Cottage Cheese & Sliced Apple with Nuts': {
    ingredients: ['200g Cottage Cheese', '1 Apple', 'Handful Walnuts/Almonds'],
    steps: ['Slice apple into wedges.', 'Serve cottage cheese in a bowl.', 'Top with apple slices and crushed nuts.']
  }
};

const WEEKLY_PLANS = [
  { // Week 1
    0: { lunch: 'Lunch: Baked Salmon & Sweet Potato with Asparagus', dinner: 'Dinner: Beef Mince & Pasta with Mixed Veg' },
    1: { lunch: 'Lunch: Chicken Breast & Brown Rice with Broccoli', dinner: 'Dinner: Turkey Mince & Couscous with Peppers' },
    2: { lunch: 'Lunch: Canned Tuna & Pasta Salad with Sweetcorn', dinner: 'Dinner: Salmon Fillet & Quinoa with Mixed Veg' },
    3: { lunch: 'Lunch: Beef Mince & Brown Rice with Spinach', dinner: 'Dinner: Turkey Mince & Pasta with Mixed Veg' },
    4: { lunch: 'Lunch: Chicken Breast & Sweet Potato with Mixed Veg', dinner: 'Dinner: Canned Tuna & Brown Rice with Spinach' },
    5: { lunch: 'Lunch: Turkey Mince & Pasta with Peppers', dinner: 'Dinner: Baked Salmon & Brown Rice with Broccoli' },
    6: { lunch: 'Lunch: Beef Mince & Sweet Potato with Mixed Veg', dinner: 'Dinner: Chicken Breast & Couscous with Peppers' }
  },
  { // Week 2
    0: { lunch: 'Lunch: Turkey Burgers & Potatoes with Mixed Veg', dinner: 'Dinner: Salmon Fillet & Quinoa with Mixed Veg' },
    1: { lunch: 'Lunch: Canned Tuna & Brown Rice with Spinach', dinner: 'Dinner: Chicken Breast & Sweet Potato with Mixed Veg' },
    2: { lunch: 'Lunch: Beef Mince & Pasta with Mixed Veg', dinner: 'Dinner: Turkey Mince & Couscous with Peppers' },
    3: { lunch: 'Lunch: Chicken Breast & Brown Rice with Broccoli', dinner: 'Dinner: Baked Salmon & Sweet Potato with Asparagus' },
    4: { lunch: 'Lunch: Salmon Fillet & Quinoa with Mixed Veg', dinner: 'Dinner: Beef Mince & Brown Rice with Spinach' },
    5: { lunch: 'Lunch: Turkey Mince & Pasta with Peppers', dinner: 'Dinner: Boiled Eggs & Quinoa with Spinach' },
    6: { lunch: 'Lunch: Tuna & Sweet Potato Mash with Broccoli', dinner: 'Dinner: Chicken Breast & Couscous with Peppers' }
  },
  { // Week 3
    0: { lunch: 'Lunch: Chicken Breast & Brown Rice with Broccoli', dinner: 'Dinner: Turkey Mince & Pasta with Mixed Veg' },
    1: { lunch: 'Lunch: Baked Salmon & Sweet Potato with Asparagus', dinner: 'Dinner: Beef Mince & Brown Rice with Spinach' },
    2: { lunch: 'Lunch: Turkey Burgers & Potatoes with Mixed Veg', dinner: 'Dinner: Chicken Breast & Couscous with Peppers' },
    3: { lunch: 'Lunch: Canned Tuna & Pasta Salad with Sweetcorn', dinner: 'Dinner: Salmon Fillet & Quinoa with Mixed Veg' },
    4: { lunch: 'Lunch: Beef Mince & Pasta with Mixed Veg', dinner: 'Dinner: Turkey Mince & Couscous with Peppers' },
    5: { lunch: 'Lunch: Chicken Breast & Sweet Potato with Mixed Veg', dinner: 'Dinner: Boiled Eggs & Quinoa with Spinach' },
    6: { lunch: 'Lunch: Salmon Fillet & Quinoa with Mixed Veg', dinner: 'Dinner: Tuna & Sweet Potato Mash with Broccoli' }
  },
  { // Week 4
    0: { lunch: 'Lunch: Beef Mince & Brown Rice with Spinach', dinner: 'Dinner: Chicken Breast & Sweet Potato with Mixed Veg' },
    1: { lunch: 'Lunch: Turkey Mince & Couscous with Peppers', dinner: 'Dinner: Baked Salmon & Brown Rice with Broccoli' },
    2: { lunch: 'Lunch: Salmon Fillet & Quinoa with Mixed Veg', dinner: 'Dinner: Beef Mince & Sweet Potato with Mixed Veg' },
    3: { lunch: 'Lunch: Boiled Eggs & Quinoa with Spinach', dinner: 'Dinner: Turkey Mince & Pasta with Peppers' },
    4: { lunch: 'Lunch: Chicken Breast & Brown Rice with Broccoli', dinner: 'Dinner: Canned Tuna & Pasta Salad with Sweetcorn' },
    5: { lunch: 'Lunch: Beef Mince & Pasta with Mixed Veg', dinner: 'Dinner: Turkey Burgers & Potatoes with Mixed Veg' },
    6: { lunch: 'Lunch: Baked Salmon & Sweet Potato with Asparagus', dinner: 'Dinner: Chicken Breast & Couscous with Peppers' }
  }
];

// Helper to get week index (0-3) based on date
function getWeekIndex(dateStr) {
  const date = new Date(dateStr);
  const oneJan = new Date(date.getFullYear(), 0, 1);
  const numberOfDays = Math.floor((date - oneJan) / (24 * 60 * 60 * 1000));
  const weekNum = Math.ceil((date.getDay() + 1 + numberOfDays) / 7);
  return (weekNum % WEEKLY_PLANS.length);
}

const ALDI_BULK_LIST = [
  { item: 'Chicken Breast (Large Pack)', category: 'Protein', protein: 'High' },
  { item: 'Turkey Mince (500g)', category: 'Protein', protein: 'High' },
  { item: 'Beef Mince (5% fat - 750g)', category: 'Protein', protein: 'High' },
  { item: 'Salmon Fillets (Fresh or Frozen)', category: 'Protein', protein: 'High' },
  { item: 'Eggs (15 Pack)', category: 'Protein', protein: 'High' },
  { item: 'Greek Yogurt (500g Full Fat)', category: 'Protein', protein: 'High' },
  { item: 'Whey Protein (Optional)', category: 'Protein', protein: 'High' },
  { item: 'Whole Milk (4 Pints)', category: 'Protein', protein: 'Med' },
  { item: 'Peanut Butter (1kg)', category: 'Fats/Protein', protein: 'Med' },
  { item: 'Oats (1kg Bulk)', category: 'Carbs', protein: 'Low' },
  { item: 'Wholewheat Bread (Loaf)', category: 'Carbs', protein: 'Low' },
  { item: 'Brown Rice / Wholewheat Pasta', category: 'Carbs', protein: 'Low' },
  { item: 'Sweet Potatoes (1.5kg)', category: 'Carbs', protein: 'Low' },
  { item: 'Couscous / Quinoa (Bulk)', category: 'Carbs', protein: 'Low' },
  { item: 'Potatoes (2.5kg)', category: 'Carbs', protein: 'Low' },
  { item: 'Apples / Berries (Frozen)', category: 'Health', protein: 'Low' },
  { item: 'Mixed Nuts (Bulk)', category: 'Fats', protein: 'Med' },
  { item: 'Olive Oil / Butter', category: 'Fats', protein: 'None' },
  { item: 'Frozen Mixed Veg', category: 'Health', protein: 'Low' },
  { item: 'Fresh Broccoli & Asparagus', category: 'Health', protein: 'Low' },
  { item: 'Bagged Spinach', category: 'Health', protein: 'Low' },
  { item: 'Bell Peppers', category: 'Health', protein: 'Low' }
];

const SCHEDULE_CONFIG = {
  daily_am: [
    { id: 'am-wakeup', text: 'Wakeup: 6:30 AM (Natural light or bright lamp)', time: '0 min' },
    { id: 'am-shower', text: 'Shower: Full body cleanse & refresh', time: '10 min' },
    { id: 'am-contacts-prep', text: 'Get ready: Choose outfit & dress', time: '5 min' },
    { id: 'am-contacts', text: 'Contacts: Put in contact lenses', time: '2 min' },
    { id: 'am-cleanse', text: 'Cleanse: Hydrating cleanser (face + neck)', time: '5 min' },
    { id: 'am-moisturize', text: 'Moisturize & SPF 30+: Face, neck, and hands', time: '5 min' },
    { id: 'am-lip-care', text: 'Lip Care: Apply Vaseline/SPF balm', time: '1 min' },
    { id: 'am-hair', text: 'Hair: Sea salt spray, Anti-frizz & Style with Matte clay/paste', time: '5 min' },
    { id: 'am-shave', text: 'Shave: Trim stubble to maintain 3-5mm look', time: '5 min', frequency: 2, hidden: true },
    { id: 'am-dental', text: 'Dental: Tongue scrape, Brush & Mouthwash', time: '4 min' }
  ],
  daily_pm: [
    { id: 'pm-bed-prep', text: 'Get ready for bed: Dim lights & set environment', time: '2 min' },
    { id: 'pm-cleanse', text: 'Cleanse: Gentle hydrating cleanser', time: '5 min' },
    { id: 'pm-moisturize', text: 'Moisturize: Apply regular moisturizer', time: '3 min' },
    { id: 'pm-lip-care', text: 'Lip Care: Thick layer of Vaseline', time: '1 min' },
    { id: 'pm-dental', text: 'Dental: Brush, Floss & Mouthwash', time: '4 min' },
    { id: 'pm-mouth-tape', text: 'Sleep: Apply Mouth Tape', time: '1 min' },
    { id: 'pm-contacts', text: 'Contacts: Take out contact lenses', time: '2 min' },
    { id: 'pm-wind-down', text: 'Wind Down: 10:30 PM (No screens/bright lights)', time: '30 min' },
    { id: 'pm-sleep', text: 'Sleep: 11:00 PM Target (7.5 Hours)', time: '0 min' }
  ],
  boosters: {
    gym: {
      days: [1, 3, 5], // Mon, Wed, Fri
      tasks: [
        { id: 'gym-workout', text: 'Gym: Upper Body Strength & Core', type: 'fitness' }
      ]
    },
    pullup: {
      days: [1, 2, 3, 4, 5, 6], // Almost every day
      chip: 'Pullup',
      tasks: [
        { id: 'home-pullups', text: 'Pullup Bar: Wide/Narrow grip & Leg raises', type: 'overload', simple: true, bodyweight: true },
        { id: 'home-obliques', text: 'Obliques: Windshield wipers/Side raises', type: 'overload', simple: true, bodyweight: true }
      ]
    },
    tan_prep: {
      days: [6], // Saturday (Prep)
      chip: 'Prep',
      tasks: [
        { id: 'tan-groom', text: 'Grooming: Shave & groom (Chest/Arms/Groin)', type: 'grooming' },
        { id: 'tan-exfoliate-body', text: 'Exfoliate body day before tan', type: 'tan' }
      ]
    },
    tan_apply: {
      days: [0], // Sunday (Application)
      tasks: [
        { id: 'tan-pre-moisturize', text: 'Tan Prep: Moisturize knees, elbows, ankles', type: 'tan' },
        { id: 'tan-apply-now', text: 'Apply Fake Tan: 4-6 hours (Circular application)', type: 'tan' },
        { id: 'tan-wash-hands', text: 'CRITICAL: Wash hands post-tan!', type: 'tan' }
      ]
    },
    skincare_weekly: {
      days: [6], // Saturday
      tasks: [
        { id: 'skincare-exfoliate', text: 'Face: Chemical exfoliation (AHA/Lactic)', type: 'skincare' },
        { id: 'skincare-mask', text: 'Face/Body Mask treatment', type: 'skincare' }
      ]
    },
    grooming_weekly: {
      days: [0], // Sunday
      tasks: [
        { id: 'grooming-brows', text: 'Brows: Trim stray hairs/clean underside', type: 'grooming' },
        { id: 'grooming-beard', text: 'Stubble: Trim 3-5mm & clean neckline', type: 'grooming' },
        { id: 'grooming-teeth', text: 'Teeth: Whitening treatment (1x week)', type: 'health' }
      ]
    },
    hair_weekly: {
      days: [0, 3], // Sun, Wed (2x week)
      tasks: [
        { id: 'hair-mask', text: 'Hair: Deep conditioning/Hair mask', type: 'hair' }
      ]
    },
    reset: {
      days: [6], // Sat
      chip: 'Shop',
      tasks: [
        { id: 'weekly-nails', text: 'Nail Care & Trim', type: 'grooming' },
        { id: 'weekly-shop', text: '🛒 Weekly Shop: Aldi Bulk High-Protein List', type: 'health', action: 'showShoppingList()' }
      ]
    }
  },
  daily_meals: [
    { id: 'meal-breakfast', text: 'Breakfast: Oats, Greek Yogurt, Berries & Peanut Butter', type: 'meal' },
    { id: 'meal-lunch', text: 'Lunch: Placeholder', type: 'meal' },
    { id: 'meal-dinner', text: 'Dinner: Placeholder', type: 'meal' }
  ],
  daily_day: [
    { id: 'day-uni', text: 'Attend Uni: Lectures, Seminars & Study', time: '4-6 hours', type: 'study' },
    { id: 'day-hydration', text: 'Hydration: Goal 2-3L (Continuous intake)', time: '8 glasses total', type: 'hydration' },
    { id: 'grooming-haircut', text: '💇 Haircut: Time for your 3-week trim!', time: '45 min', type: 'hair', frequency: 3, hidden: true }
  ]
};

// Add chips to other boosters
SCHEDULE_CONFIG.boosters.gym.chip = 'Gym';
SCHEDULE_CONFIG.boosters.tan_apply.chip = 'Tan';
SCHEDULE_CONFIG.boosters.skincare_weekly.chip = 'Exfoliate';
SCHEDULE_CONFIG.boosters.grooming_weekly.chip = 'Groom';
SCHEDULE_CONFIG.boosters.hair_weekly.chip = 'Hair Mask';

// Mark gym workout as overload
SCHEDULE_CONFIG.boosters.gym.tasks[0].type = 'overload';

let state = {
  completed: {}, // Key: "yyyy-mm-dd:taskId"
  overloadData: {}, // Key: "taskId", Value: { last: { sets, reps, weight }, history: [] }
  pushedTasks: {}, // Key: "yyyy-mm-dd", Value: [taskObj]
  shuffledMeals: {}, // Key: "yyyy-mm-dd:taskId", Value: mealText
  strikes: {}, // Key: "yyyy-mm-dd:taskId", Value: true
  shoppingStrikes: {}, // Key: "itemName", Value: true
  hydrationCount: {}, // Key: "yyyy-mm-dd", Value: number
  streak: 0,
  lastDate: null,
  viewedDate: new Date().toISOString().split('T')[0] // Default to today
};

function init() {
  loadState();
  // Ensure viewedDate is today on fresh load
  state.viewedDate = new Date().toISOString().split('T')[0];
  renderWeeklyPlanner();
  renderTimeline();
  updateStats();

  // Auto-refresh daily
  setInterval(() => {
    const todayStr = new Date().toDateString();
    if (todayStr !== state.lastDate) {
      state.lastDate = todayStr;
      // Only force today if we were already looking at today
      if (state.viewedDate === new Date().toISOString().split('T')[0]) {
        state.viewedDate = new Date().toISOString().split('T')[0];
      }
      renderWeeklyPlanner();
      renderTimeline();
    }
  }, 60000);
}

function loadState() {
  const saved = localStorage.getItem('self_improvement_v2');
  if (saved) {
    const parsed = JSON.parse(saved);
    state = { ...state, ...parsed };
    // Ensure new collections exist even if old save didn't have them
    if (!state.pushedTasks) state.pushedTasks = {};
    if (!state.overloadData) state.overloadData = {};
    if (!state.shuffledMeals) state.shuffledMeals = {};
    if (!state.strikes) state.strikes = {};
    if (!state.shoppingStrikes) state.shoppingStrikes = {};
    if (!state.hydrationCount) state.hydrationCount = {};
  }
}

function saveState() {
  localStorage.setItem('self_improvement_v2', JSON.stringify(state));
}

function getTodayKey() {
  return new Date().toISOString().split('T')[0];
}

function getViewedKey() {
  return state.viewedDate;
}

function renderTimeline() {
  const d = new Date(state.viewedDate);
  const dayOfWeek = d.getDay();
  const container = document.getElementById('timeline-container');
  const viewedKey = getViewedKey();
  const todayKey = getTodayKey();
  state.lastDate = new Date().toDateString();

  // Update the displayed date in header
  const dateHero = document.getElementById('today-date');
  if (dateHero) {
    const displayDate = d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
    dateHero.textContent = viewedKey === todayKey ? `Today: ${displayDate}` : displayDate;
  }

  // Refresh planner to update selection
  renderWeeklyPlanner();

  let html = '';

  // Nutrition Section (Dynamic)
  const weekIdx = getWeekIndex(viewedKey);
  const weekPlan = WEEKLY_PLANS[weekIdx] || WEEKLY_PLANS[0];
  const meals = JSON.parse(JSON.stringify(SCHEDULE_CONFIG.daily_meals));

  // Applied Shuffled Overrides
  ['meal-lunch', 'meal-dinner', 'meal-breakfast'].forEach(mealId => {
    const shuffleKey = `${viewedKey}:${mealId}`;
    if (state.shuffledMeals[shuffleKey]) {
      const targetMeal = meals.find(m => m.id === mealId);
      if (targetMeal) targetMeal.text = state.shuffledMeals[shuffleKey];
    } else if (mealId === 'meal-lunch') {
      meals[1].text = weekPlan[dayOfWeek].lunch;
    } else if (mealId === 'meal-dinner') {
      meals[2].text = weekPlan[dayOfWeek].dinner;
    }
  });

  // Add recipe action to meals
  meals.forEach(m => {
    const mealTitle = m.text.replace(/^(Lunch:|Dinner:|Breakfast:)\s*/, '');
    const isBreakfast = m.id === 'meal-breakfast';
    const targetBook = isBreakfast ? BREAKFAST_BOOK : RECIPE_BOOK;

    if (targetBook[mealTitle]) {
      m.action = `showRecipe('${mealTitle.replace(/'/g, "\\'")}', ${isBreakfast})`;
    }
  });

  // Render Breakfast & Lunch
  // Render AM Routine (Filtered for alternate days)
  const amTasks = SCHEDULE_CONFIG.daily_am.filter(t => {
    if (t.id === 'am-shave') {
      const date = new Date(viewedKey);
      const dayOfYear = Math.floor((date - new Date(date.getFullYear(), 0, 0)) / 86400000);
      return dayOfYear % 2 === 0; // Show on even days of the year
    }
    return true;
  });
  html += renderSection('Morning Routine', amTasks, 'morning');
  html += renderSection('Breakfast', [meals[0]], 'meals');

  // Daytime / Uni (Dynamic for Haircut/Weekends)
  const dayTasks = SCHEDULE_CONFIG.daily_day.filter(t => {
    if (t.id === 'day-uni') {
      return dayOfWeek >= 1 && dayOfWeek <= 5; // Mon-Fri only
    }
    if (t.id === 'grooming-haircut') {
      const date = new Date(viewedKey);
      const oneJan = new Date(date.getFullYear(), 0, 1);
      const weekNum = Math.ceil((date.getDay() + 1 + Math.floor((date - oneJan) / (24 * 60 * 60 * 1000))) / 7);
      return dayOfWeek === 0 && (weekNum % 3 === 0);
    }
    return true;
  });

  html += renderSection('Daytime', dayTasks, 'day');

  html += renderSection('Lunch', [meals[1]], 'meals');

  // Day Boosters (Gym/Tan/etc)
  const activeBoosters = [];
  Object.keys(SCHEDULE_CONFIG.boosters).forEach(key => {
    const booster = SCHEDULE_CONFIG.boosters[key];
    if (booster.days.includes(dayOfWeek)) {
      activeBoosters.push(...booster.tasks);
    }
  });

  // Pushed Tasks
  const pushed = state.pushedTasks[viewedKey] || [];
  if (pushed.length > 0) {
    html += renderSection('Deferred Tasks', pushed, 'boosters deferred');
  }

  if (activeBoosters.length > 0) {
    html += renderSection('Active Today (Boosters)', activeBoosters, 'boosters');
  }

  // Dinner & Evening
  html += renderSection('Dinner', [meals[2]], 'meals');
  html += renderSection('Evening Routine', SCHEDULE_CONFIG.daily_pm, 'evening');

  container.innerHTML = html;
}

function renderSection(title, tasks, type) {
  const viewedKey = getViewedKey();
  let sectionHtml = `
        <div class="timeline-section ${type}">
            <h3>${title}</h3>
            <div class="task-list">
    `;

  tasks.forEach(task => {
    const fullId = `${viewedKey}:${task.id}`;
    const isDone = state.completed[fullId] || false;
    const isStruck = state.strikes[fullId] || false;
    const isOverload = task.type === 'overload';
    const overloadInfo = state.overloadData[task.id] || null;
    const isHydration = task.id === 'day-hydration';
    const isStudy = task.id === 'day-uni';

    let hydrationHtml = '';
    if (isHydration) {
      const count = state.hydrationCount[viewedKey] || 0;
      hydrationHtml = `
                    <div class="hydration-control" onclick="event.stopPropagation()">
                        <div class="glass-grid">
                            ${Array(8).fill(0).map((_, i) => `<span class="glass ${i < count ? 'filled' : ''}" onclick="addHydration(${i + 1})">💧</span>`).join('')}
                        </div>
                        <span class="count-label">${count}/8 Glasses</span>
                    </div>
                `;
    }

    let studyHtml = '';
    if (isStudy) {
      studyHtml = `<button class="timer-btn" onclick="event.stopPropagation(); openTimer()">⏱️ Start Focus Session</button>`;
    }

    sectionHtml += `
            <div class="task-card ${isDone ? 'done' : ''} ${isStruck ? 'struck' : ''} ${isOverload ? 'overload-card' : ''} ${isHydration ? 'hydration-card' : ''}" 
                 onclick="${task.action ? task.action : `toggleTask('${task.id}')`}"
                 ondblclick="event.stopPropagation(); toggleStrike('${task.id}')">
                <div class="checkbox"></div>
                <div class="task-info">
                    <div class="task-text">
                        ${task.text}
                        ${task.type === 'meal' ? `<button class="shuffle-btn" onclick="event.stopPropagation(); shuffleMeal('${task.id}')" title="Shuffle Meal (Inventory Aware)">🎲</button>` : ''}
                    </div>
                    ${task.time ? `<div class="task-subtext">${task.time}</div>` : ''}
                    ${hydrationHtml}
                    ${studyHtml}
                    ${isOverload && overloadInfo ? `
                        <div class="overload-prev-list">
                            ${overloadInfo.last.exercises.map(ex => `
                                <div class="prev-ex-item">
                                    <span>${ex.name || ''}</span>
                                    <span>${ex.sets}x${ex.reps}${task.bodyweight ? '' : ` @ ${ex.weight}kg`}</span>
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}
                </div>
                ${!isDone && type.includes('boosters') ? `<button class="push-btn" onclick="event.stopPropagation(); pushTaskBack('${task.id}', '${viewedKey}')" title="Push to tomorrow">⏭️</button>` : ''}
            </div>
            ${isOverload && !isDone ? `
                <div class="overload-inputs" id="overload-container-${task.id}" onclick="event.stopPropagation()">
                    <div class="exercise-list" id="exercise-list-${task.id}">
                        <div class="exercise-row ${task.simple ? 'simple-row' : ''}">
                            ${!task.simple ? `<input type="text" class="ex-name" placeholder="Exercise Name">` : ''}
                            <input type="number" class="ex-sets" placeholder="Sets">
                            <input type="number" class="ex-reps" placeholder="Reps">
                            ${!task.bodyweight ? `<input type="number" class="ex-weight" placeholder="kg">` : ''}
                            ${!task.simple ? `<button class="remove-ex-btn" onclick="this.parentElement.remove()">×</button>` : ''}
                        </div>
                    </div>
                    <div class="overload-controls">
                        ${!task.simple ? `<button class="add-ex-btn" onclick="addExerciseRow('${task.id}')">+ Add Exercise</button>` : ''}
                        <button class="save-overload-btn" onclick="saveOverload('${task.id}', ${task.simple ? `'${task.text}'` : 'null'})">Finish Session</button>
                    </div>
                </div>
            ` : ''}
        `;
  });

  sectionHtml += `</div></div>`;
  return sectionHtml;
}

function renderWeeklyPlanner() {
  const container = document.getElementById('weekly-planner-container');
  if (!container) return;

  let html = '';
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const viewed = new Date(state.viewedDate);
  const todayKey = getTodayKey();

  // Calculate the Monday of the viewed week
  const startOfWeek = new Date(viewed);
  const day = startOfWeek.getDay();
  const diff = startOfWeek.getDate() - day + (day === 0 ? -6 : 1); // adjust when day is sunday
  startOfWeek.setDate(diff);

  for (let i = 0; i < 7; i++) {
    const date = new Date(startOfWeek);
    date.setDate(startOfWeek.getDate() + i);
    const dayIdx = date.getDay();
    const dateKey = date.toISOString().split('T')[0];
    const isToday = dateKey === todayKey;
    const isSelected = dateKey === state.viewedDate;

    // Find boosters for this day
    const dayBoosters = [];
    Object.keys(SCHEDULE_CONFIG.boosters).forEach(key => {
      const b = SCHEDULE_CONFIG.boosters[key];
      if (b.days.includes(dayIdx) && b.chip) {
        dayBoosters.push(b.chip);
      }
    });

    // Add periodic haircut chip
    if (dayIdx === 0) {
      const oneJan = new Date(date.getFullYear(), 0, 1);
      const weekNumForDate = Math.ceil((dayIdx + 1 + Math.floor((date - oneJan) / (24 * 60 * 60 * 1000))) / 7);
      if (weekNumForDate % 3 === 0) dayBoosters.push('Haircut');
    }

    html += `
            <div class="planner-day ${isToday ? 'today' : ''} ${isSelected ? 'selected' : ''}" onclick="selectDate('${dateKey}')">
                <span class="day-label">${days[dayIdx]}</span>
                <span class="day-number">${date.getDate()}</span>
                <div class="day-events">
                    ${dayBoosters.map(b => `<span class="event-chip ${b.toLowerCase().replace(/\s+/g, '-')}">${b}</span>`).join('')}
                    ${dayBoosters.length === 0 ? '<span class="event-none">•</span>' : ''}
                </div>
            </div>
        `;
  }
  container.innerHTML = html;

  // Show/hide Today button
  const todayBtn = document.getElementById('jump-today');
  if (todayBtn) {
    todayBtn.style.display = state.viewedDate === todayKey ? 'none' : 'block';
  }
}

window.selectDate = function (dateKey) {
  state.viewedDate = dateKey;
  saveState();
  renderTimeline();
  renderWeeklyPlanner();
  updateStats();
};

window.navigateWeek = function (offsetWeeks) {
  const d = new Date(state.viewedDate);
  d.setDate(d.getDate() + (offsetWeeks * 7));
  state.viewedDate = d.toISOString().split('T')[0];
  saveState();
  renderWeeklyPlanner();
  renderTimeline();
  updateStats();
};

window.jumpToToday = function () {
  state.viewedDate = getTodayKey();
  saveState();
  renderWeeklyPlanner();
  renderTimeline();
  updateStats();
};

window.toggleTask = function (taskId) {
  const viewedKey = getViewedKey();
  const fullId = `${viewedKey}:${taskId}`;

  state.completed[fullId] = !state.completed[fullId];
  // If task is completed, remove strike
  if (state.completed[fullId]) state.strikes[fullId] = false;
  saveState();
  renderTimeline();
  updateStats();
};

window.toggleStrike = function (taskId) {
  const viewedKey = getViewedKey();
  const fullId = `${viewedKey}:${taskId}`;

  state.strikes[fullId] = !state.strikes[fullId];
  // If task is struck, remove completion
  if (state.strikes[fullId]) state.completed[fullId] = false;

  saveState();
  renderTimeline();
  updateStats();
};

function findTaskById(taskId) {
  // Check daily AM/PM/Day
  let task = SCHEDULE_CONFIG.daily_am.find(t => t.id === taskId) ||
    SCHEDULE_CONFIG.daily_pm.find(t => t.id === taskId) ||
    SCHEDULE_CONFIG.daily_day.find(t => t.id === taskId) ||
    SCHEDULE_CONFIG.daily_meals.find(t => t.id === taskId);

  if (task) return task;

  // Check boosters
  Object.keys(SCHEDULE_CONFIG.boosters).forEach(key => {
    const found = SCHEDULE_CONFIG.boosters[key].tasks.find(t => t.id === taskId);
    if (found) task = found;
  });

  return task;
}

window.pushTaskBack = function (taskId, dateKey) {
  const d = new Date(dateKey);
  d.setDate(d.getDate() + 1);
  const nextDateKey = d.toISOString().split('T')[0];

  let taskObj = findTaskById(taskId);
  if (!taskObj) {
    taskObj = (state.pushedTasks[dateKey] || []).find(t => t.id === taskId);
  }
  if (taskObj) {
    if (!state.pushedTasks[nextDateKey]) state.pushedTasks[nextDateKey] = [];
    state.pushedTasks[nextDateKey].push({ ...taskObj });

    // Mark as completed on current day so it disappears but keep it in pushed tasks for the future
    const fullId = `${dateKey}:${taskId}`;
    state.completed[fullId] = true;

    saveState();
    renderTimeline();
    updateStats();
  }
};

window.addExerciseRow = function (taskId) {
  const container = document.getElementById(`exercise-list-${taskId}`);
  const row = document.createElement('div');
  row.className = 'exercise-row';
  row.innerHTML = `
        <input type="text" class="ex-name" placeholder="Exercise Name">
        <input type="number" class="ex-sets" placeholder="Sets">
        <input type="number" class="ex-reps" placeholder="Reps">
        <input type="number" class="ex-weight" placeholder="kg">
        <button class="remove-ex-btn" onclick="this.parentElement.remove()">×</button>
    `;
  container.appendChild(row);
};

window.saveOverload = function (taskId, defaultName = null) {
  const container = document.getElementById(`exercise-list-${taskId}`);
  const rows = container.querySelectorAll('.exercise-row');
  const exercises = [];

  rows.forEach(row => {
    const nameInput = row.querySelector('.ex-name');
    const name = nameInput ? nameInput.value : defaultName;
    const sets = row.querySelector('.ex-sets').value;
    const reps = row.querySelector('.ex-reps').value;
    const weightInput = row.querySelector('.ex-weight');
    const weight = weightInput ? weightInput.value : 0;

    const task = findTaskById(taskId);
    const isValid = (name || defaultName) && sets && reps && (task.bodyweight || weight);

    if (isValid) {
      exercises.push({ name: name || defaultName, sets, reps, weight: weight || 0 });
    }
  });

  if (exercises.length === 0) return alert('Please enter at least one complete exercise!');

  const entry = { exercises, date: getViewedKey() };

  if (!state.overloadData[taskId]) state.overloadData[taskId] = { last: null, history: [] };
  state.overloadData[taskId].last = entry;
  state.overloadData[taskId].history.push(entry);

  toggleTask(taskId);
};

window.showRecipe = function (mealTitle, isBreakfast = false) {
  const targetBook = isBreakfast ? BREAKFAST_BOOK : RECIPE_BOOK;
  const recipe = targetBook[mealTitle];
  if (!recipe) return;

  const modal = document.getElementById('recipe-modal');
  document.getElementById('recipe-title').textContent = mealTitle;

  let html = `
    <div class="recipe-section-title">Ingredients</div>
    <ul class="ingredient-list">
      ${recipe.ingredients.map(ing => `<li>${ing}</li>`).join('')}
    </ul>
    <div class="recipe-section-title">Preparation Steps</div>
    <ol class="step-list">
      ${recipe.steps.map(step => `<li>${step}</li>`).join('')}
    </ol>
  `;

  document.getElementById('recipe-content').innerHTML = html;
  modal.classList.add('active');
};

window.showShoppingList = function () {
  const modal = document.getElementById('shop-modal');
  const listContainer = document.getElementById('shop-list-items');
  const viewedKey = getViewedKey();
  const weekIdx = getWeekIndex(viewedKey);
  const weekPlan = WEEKLY_PLANS[weekIdx] || WEEKLY_PLANS[0];

  // Extract ingredients needed for the current week
  const neededIngredients = new Set();
  Object.values(weekPlan).forEach(day => {
    const lunchTitle = day.lunch.replace('Lunch: ', '');
    const dinnerTitle = day.dinner.replace('Dinner: ', '');
    if (RECIPE_BOOK[lunchTitle]) RECIPE_BOOK[lunchTitle].ingredients.forEach(i => neededIngredients.add(i.toLowerCase()));
    if (RECIPE_BOOK[dinnerTitle]) RECIPE_BOOK[dinnerTitle].ingredients.forEach(i => neededIngredients.add(i.toLowerCase()));
  });

  // Include ingredients for all breakfast varieties to ensure they are available
  Object.values(BREAKFAST_BOOK).forEach(recipe => {
    recipe.ingredients.forEach(i => neededIngredients.add(i.toLowerCase()));
  });

  // Group by category for a perfected UI
  const categories = {};
  ALDI_BULK_LIST.forEach(item => {
    const itemNameLower = item.item.toLowerCase();
    const isNeeded = Array.from(neededIngredients).some(ing => {
      // Improved matching: check if either string contains the core part of the other
      const coreIng = ing.split(',')[0].split('(')[0].trim();
      const coreBulk = itemNameLower.split('(')[0].trim();
      return coreIng.includes(coreBulk) || coreBulk.includes(coreIng) ||
        ing.includes(coreBulk) || itemNameLower.includes(coreIng);
    });

    if (isNeeded) {
      if (!categories[item.category]) categories[item.category] = [];
      categories[item.category].push(item);
    }
  });

  let html = '';
  // Sort categories for consistency
  const sortedCats = Object.keys(categories).sort();
  sortedCats.forEach(cat => {
    html += `<div class="shop-category-title">${cat}</div>`;
    categories[cat].forEach(item => {
      const isStruck = state.shoppingStrikes[item.item] || false;
      html += `
              <div class="shop-item ${isStruck ? 'struck' : ''}" ondblclick="toggleShoppingStrike('${item.item.replace(/'/g, "\\'")}')">
                  <span class="item-name">${item.item}</span>
                  <span class="item-tag">${item.protein === 'High' ? '🔥 Protein' : item.category}</span>
              </div>
          `;
    });
  });

  listContainer.innerHTML = html;
  modal.classList.add('active');
};

window.closeModal = function () {
  document.getElementById('shop-modal').classList.remove('active');
  document.getElementById('recipe-modal').classList.remove('active');
};

window.toggleShoppingStrike = function (itemName) {
  state.shoppingStrikes[itemName] = !state.shoppingStrikes[itemName];
  saveState();
  showShoppingList(); // Re-render list
};

function updateStats() {
  const viewedKey = getViewedKey();
  const tasks = document.querySelectorAll('.task-card');
  const done = Array.from(tasks).filter(t => t.classList.contains('done')).length;
  const total = tasks.length;

  const progress = total > 0 ? Math.round((done / total) * 100) : 0;

  const progressFill = document.getElementById('progress-fill');
  if (progressFill) progressFill.style.width = `${progress}%`;

  const progressText = document.getElementById('progress-text');
  if (progressText) progressText.textContent = `${progress}% Complete`;

  // Update streak (simplified)
  document.getElementById('streak-count').textContent = state.streak || 0;

  const d = new Date(viewedKey);
  const displayDate = d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  const dateHero = document.getElementById('today-date');
  if (dateHero) {
    const todayKey = getTodayKey();
    dateHero.textContent = viewedKey === todayKey ? `Today: ${displayDate}` : displayDate;
  }
}

// --- Backup & Restore ---
window.exportState = function () {
  const data = JSON.stringify(state, null, 2);
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `daily-routine-backup-${getTodayKey()}.json`;
  a.click();
  URL.revokeObjectURL(url);
};

window.importState = function (event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (e) {
    try {
      const imported = JSON.parse(e.target.result);
      if (confirm('Importing will overwrite your current progress. Continue?')) {
        state = { ...state, ...imported };
        saveState();
        location.reload();
      }
    } catch (err) {
      alert('Invalid backup file!');
    }
  };
  reader.readAsText(file);
};

// --- Meal Shuffle (Strict Budget Version) ---
window.shuffleMeal = function (taskId) {
  const viewedKey = getViewedKey();
  const weekIdx = getWeekIndex(viewedKey);
  const weekPlan = WEEKLY_PLANS[weekIdx] || WEEKLY_PLANS[0];
  const isBreakfast = taskId === 'meal-breakfast';
  const targetBook = isBreakfast ? BREAKFAST_BOOK : RECIPE_BOOK;

  // BUDGET STRICTION: Only shuffle into something we're ALREADY buying for the base plan
  const baseIngredients = new Set();

  // Staples are always available
  ['oats', 'greek yogurt', 'berries', 'peanut butter', 'milk', 'cottage cheese', 'nuts', 'bread', 'pasta', 'rice', 'eggs', 'spinach'].forEach(i => baseIngredients.add(i));

  // Ingredients for the BASE week plan (ignore existing shuffles for strict budget)
  Object.values(weekPlan).forEach(day => {
    const lunchTitle = day.lunch.replace('Lunch: ', '');
    const dinnerTitle = day.dinner.replace('Dinner: ', '');
    if (RECIPE_BOOK[lunchTitle]) RECIPE_BOOK[lunchTitle].ingredients.forEach(i => baseIngredients.add(i.toLowerCase()));
    if (RECIPE_BOOK[dinnerTitle]) RECIPE_BOOK[dinnerTitle].ingredients.forEach(i => baseIngredients.add(i.toLowerCase()));
  });

  // Filter Book for options that don't require NEW items
  const options = Object.keys(targetBook).filter(mealTitle => {
    const recipe = targetBook[mealTitle];
    return recipe.ingredients.every(ing => {
      const ingLower = ing.toLowerCase();
      return Array.from(baseIngredients).some(baseIng => {
        const coreBase = baseIng.split(' (')[0].split(',')[0].trim();
        const coreRecipe = ingLower.split(' (')[0].split(',')[0].trim();
        return coreRecipe.includes(coreBase) || coreBase.includes(coreRecipe.split(' ')[0]);
      });
    });
  });

  if (options.length <= 1) return alert('Budget reached! No alternative meals found without buying "one-off" items.');

  const currentText = state.shuffledMeals[`${viewedKey}:${taskId}`] || '';
  let picked = options[Math.floor(Math.random() * options.length)];
  if (picked === currentText && options.length > 1) {
    picked = options.filter(o => o !== currentText)[Math.floor(Math.random() * (options.length - 1))];
  }

  const prefix = taskId === 'meal-lunch' ? 'Lunch: ' : (taskId === 'meal-dinner' ? 'Dinner: ' : 'Breakfast: ');
  state.shuffledMeals[`${viewedKey}:${taskId}`] = prefix + picked;

  saveState();
  renderTimeline();
};

// --- Hydration ---
window.addHydration = function (val) {
  const viewedKey = getViewedKey();
  const current = state.hydrationCount[viewedKey] || 0;

  // Toggle logic: if clicking the current glass, down-cycle. Otherwise set to clicked index.
  state.hydrationCount[viewedKey] = (current === val) ? val - 1 : val;

  // Auto-complete task if 8 glasses reached
  const fullId = `${viewedKey}:day-hydration`;
  if (state.hydrationCount[viewedKey] >= 8) {
    state.completed[fullId] = true;
  } else {
    state.completed[fullId] = false;
  }

  saveState();
  renderTimeline();
  updateStats();
};

// --- Progress Charts ---
window.showStats = function () {
  const modal = document.getElementById('stats-modal');
  const content = document.getElementById('stats-content');

  let html = '';

  // Track exercises with data
  const trackedItems = Object.keys(state.overloadData);

  if (trackedItems.length === 0) {
    html = `<div class="empty-stats">Log some gym sessions or pullups to see your progress charts!</div>`;
  } else {
    trackedItems.forEach(taskId => {
      const data = state.overloadData[taskId];
      if (data.history && data.history.length > 0) {
        // Find the "primary" exercise or average if multi-ex
        const points = data.history.map(entry => {
          // For multi-ex, use the first exercise for the chart trend
          const val = entry.exercises[0].weight || entry.exercises[0].reps || 0;
          return { date: entry.date, val: parseFloat(val) };
        });

        const maxVal = Math.max(...points.map(p => p.val)) || 10;

        html += `
          <div class="stat-group">
            <h4 class="stat-title">${taskId.replace(/-(.)/g, (_, c) => ' ' + c.toUpperCase()).toUpperCase()}</h4>
            <div class="chart-container">
              ${points.map(p => `
                <div class="chart-bar-wrap">
                  <div class="chart-bar" style="height: ${(p.val / maxVal) * 100}%" title="${p.date}: ${p.val}"></div>
                  <span class="chart-label">${p.date.split('-').slice(1).join('/')}</span>
                </div>
              `).join('')}
            </div>
            <div class="stat-meta">Peak Intensity: ${maxVal}</div>
          </div>
        `;
      }
    });
  }

  content.innerHTML = html;
  modal.classList.add('active');
};

// --- Pomodoro Study Timer ---
let timerInterval = null;
let timerSeconds = 25 * 60;
let isRunning = false;

window.openTimer = function () {
  document.getElementById('pomodoro-overlay').classList.add('active');
  updateTimerDisplay();
};

window.closeTimer = function () {
  clearInterval(timerInterval);
  isRunning = false;
  document.getElementById('pomodoro-overlay').classList.remove('active');
};

window.toggleTimer = function () {
  const btn = document.getElementById('timer-toggle-btn');
  if (isRunning) {
    clearInterval(timerInterval);
    btn.textContent = 'Start';
    isRunning = false;
  } else {
    isRunning = true;
    btn.textContent = 'Pause';
    timerInterval = setInterval(() => {
      timerSeconds--;
      if (timerSeconds <= 0) {
        clearInterval(timerInterval);
        alert('Focus Session Complete! Take a 5-minute break.');
        resetTimer();
      }
      updateTimerDisplay();
    }, 1000);
  }
};

window.resetTimer = function () {
  clearInterval(timerInterval);
  isRunning = false;
  timerSeconds = 25 * 60;
  document.getElementById('timer-toggle-btn').textContent = 'Start';
  updateTimerDisplay();
};

function updateTimerDisplay() {
  const mins = Math.floor(timerSeconds / 60);
  const secs = timerSeconds % 60;
  document.getElementById('timer-display').textContent =
    `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

document.addEventListener('DOMContentLoaded', init);
