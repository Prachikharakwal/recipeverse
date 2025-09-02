document.addEventListener('DOMContentLoaded', () => {
  // Recipe data
  const recipesData = {
    lavaCake: {
      title: "Chocolate Lava Cake",
      image: "images/lava-cake.avif",
      description: "A decadent molten chocolate cake with a gooey center.",
      steps: [
        "Preheat the oven to 425°F (220°C).",
        "Grease ramekins with butter and dust with cocoa powder.",
        "Melt chocolate and butter together until smooth.",
        "Whisk eggs, sugar, and vanilla until thick and pale.",
        "Fold melted chocolate mixture into eggs.",
        "Add flour gently and mix until combined.",
        "Pour batter into ramekins and bake for 12-14 minutes.",
        "Let cakes cool slightly before inverting onto plates."
      ],
      video: "https://www.youtube.com/embed/PmNtyk8pVRE"
    },
    cheesecake: {
    title: "Classic Cheesecake",
    image: "images/cheesecake.avif",
    description: "Smooth and creamy cheesecake with a graham cracker crust.",
    steps: [
      "Preheat oven to 325°F (163°C).",
      "Mix graham cracker crumbs with melted butter and press into pan.",
      "Beat cream cheese, sugar, and vanilla until smooth.",
      "Add eggs one at a time, mixing after each addition.",
      "Pour filling over crust and bake for 55-60 minutes.",
      "Turn off oven, leave cheesecake inside to cool for 1 hour.",
      "Chill in refrigerator for at least 4 hours before serving."
    ],
    video: "https://www.youtube.com/embed/c3Tn_vAuvoo"
  },

  carbonara: {
    title: "Spaghetti Carbonara",
    image: "images/carbonara.avif",
    description: "Classic Italian pasta with creamy sauce, pancetta, and cheese.",
    steps: [
      "Cook spaghetti in salted boiling water until al dente.",
      "Fry pancetta until crisp.",
      "Whisk eggs, Parmesan, and black pepper in a bowl.",
      "Drain pasta reserving some cooking water.",
      "Toss pasta with pancetta and remove from heat.",
      "Quickly mix in egg mixture, adding pasta water to loosen sauce.",
      "Serve immediately with extra Parmesan."
    ],
    video: "https://www.youtube.com/embed/3AAdKl1UYZs"
  },

  // Add other recipes similarly...
  tacos: {
    title: "Mexican Tacos",
    image: "images/tacos.avif",
    description: "Delicious soft tacos filled with seasoned beef and fresh toppings.",
    steps: [
      "Cook ground beef with taco seasoning.",
      "Warm soft tortillas.",
      "Fill tortillas with beef, lettuce, cheese, and salsa.",
      "Top with sour cream and avocado slices.",
      "Serve immediately."
    ],
  video: "https://www.youtube.com/embed/oxWY1iTaKgE"
  },

  butterChicken: {
    title: "Butter Chicken",
    image: "images/butter-chicken.avif",
    description: "Rich, creamy Indian curry with tender chicken pieces.",
    steps: [
      "Marinate chicken with yogurt and spices.",
      "Cook chicken in butter until browned.",
      "Prepare tomato-based curry sauce with cream.",
      "Add chicken to sauce and simmer until cooked.",
      "Garnish with cilantro and serve with naan or rice."
    ],
    video: "https://www.youtube.com/embed/u1sMNSw1vYY"
  },

  // Lunch Recipes
  salad: {
    title: "Caesar Salad",
    image: "images/caesar-salad.avif",
    description: "Crisp romaine lettuce with creamy Caesar dressing and croutons.",
    steps: [
      "Chop romaine lettuce.",
      "Prepare Caesar dressing with anchovies, garlic, lemon, and parmesan.",
      "Toss lettuce with dressing and croutons.",
      "Sprinkle extra Parmesan cheese on top.",
      "Serve chilled."
    ],
  video: "https://www.youtube.com/embed/5VnSOuPgeYE"
  },

  grilledChicken: {
    title: "Grilled Chicken",
    image: "images/grilled-chicken.avif",
    description: "Juicy grilled chicken breast with herbs and lemon.",
    steps: [
      "Marinate chicken breasts with olive oil, lemon, garlic, and herbs.",
      "Preheat grill to medium-high heat.",
      "Grill chicken for 6-7 minutes each side until cooked through.",
      "Rest chicken for a few minutes before slicing.",
      "Serve with your favorite sides."
    ],
  video: "https://www.youtube.com/embed/A3P0zy9Es1k"
  },

  pasta: {
    title: "Veggie Pasta",
    image: "images/pasta.avif",
    description: "Delicious pasta tossed with fresh veggies and light sauce.",
    steps: [
      "Cook pasta until al dente.",
      "Sauté garlic, zucchini, bell peppers, and cherry tomatoes.",
      "Mix cooked pasta with veggies, olive oil, and basil.",
      "Season with salt and pepper to taste.",
      "Top with Parmesan cheese before serving."
    ],
  video: "https://www.youtube.com/embed/U-4MCjHtLIs"
  },

  // Snacks Recipes
  nachos: {
    title: "Cheesy Nachos",
    image: "images/nachos.avif",
    description: "Crunchy nachos topped with melted cheese, jalapenos, and salsa.",
    steps: [
      "Spread tortilla chips on a baking tray.",
      "Top with shredded cheddar and jalapenos.",
      "Bake at 375°F (190°C) until cheese melts.",
      "Serve with salsa, sour cream, and guacamole."
    ],
    video: "https://www.youtube.com/embed/e7yMqZusztc"
  },

  springRolls: {
    title: "Veg Spring Rolls",
    image: "images/spring-rolls.avif",
    description: "Crispy spring rolls filled with fresh vegetables.",
    steps: [
      "Prepare filling with shredded carrots, cabbage, and mushrooms.",
      "Wrap filling in spring roll wrappers.",
      "Deep fry until golden and crispy.",
      "Drain excess oil and serve hot with sweet chili sauce."
    ],
  video: "https://www.youtube.com/embed/x6Qlr3tVKY4"
  },

  samosa: {
    title: "Indian Samosa",
    image: "images/samosa.avif",
    description: "Spiced potato and pea filling wrapped in crispy pastry.",
    steps: [
      "Make dough and roll into thin sheets.",
      "Prepare spiced potato and pea filling.",
      "Fill dough sheets and fold into triangles.",
      "Deep fry until golden brown.",
      "Serve with tamarind chutney."
    ],
  video: "https://www.youtube.com/embed/HrkQmjKsE9g"
  },

  // Dinner Recipes
  pizza: {
    title: "Margherita Pizza",
    image: "images/pizza.avif",
    description: "Classic pizza with tomato sauce, mozzarella, and fresh basil.",
    steps: [
      "Prepare pizza dough and roll out.",
      "Spread tomato sauce evenly over base.",
      "Top with mozzarella slices and basil leaves.",
      "Bake in preheated oven at 475°F (245°C) for 10-12 minutes.",
      "Drizzle with olive oil and serve."
    ],
  video: "https://www.youtube.com/embed/Q_Up8w0BcEw"
  },

  biryani: {
    title: "Hyderabadi Biryani",
    image: "images/biryani.avif",
    description: "Fragrant layered rice with spiced chicken and herbs.",
    steps: [
      "Marinate chicken with yogurt and spices.",
      "Cook basmati rice halfway and drain.",
      "Layer rice and chicken in a pot.",
      "Cook on low heat until chicken is tender and rice is fluffy.",
      "Serve with raita and salad."
    ],
  video: "https://www.youtube.com/embed/OKKWAnSGD2k"
  },

  ramen: {
    title: "Japanese Ramen",
    image: "images/ramen.avif",
    description: "Noodle soup with savory broth, pork, and soft boiled egg.",
    steps: [
      "Prepare broth using pork bones and seasoning.",
      "Cook ramen noodles separately.",
      "Slice pork belly and soft boil eggs.",
      "Assemble noodles, broth, pork, eggs, and veggies in bowl.",
      "Garnish with green onions and nori sheets."
    ],
    video: "https://www.youtube.com/embed/djJOqDUM13E"
  }
};

  // Select elements
  const recipeCards = document.querySelectorAll('.recipe-card');
  const detailsSection = document.getElementById('recipe-details');
  const closeBtn = document.getElementById('close-details');
  const titleEl = document.getElementById('recipe-title');
  const imageEl = document.getElementById('recipe-image');
  const descEl = document.getElementById('recipe-description');
  const stepsEl = document.getElementById('recipe-steps');
  const videoEl = document.getElementById('recipe-video');

  // Open recipe details
  function openRecipeDetails(recipeKey) {
    const recipe = recipesData[recipeKey];
    if (!recipe) return;

    titleEl.textContent = recipe.title;
    imageEl.src = recipe.image;
    imageEl.alt = recipe.title;
    descEl.textContent = recipe.description;

    stepsEl.innerHTML = '';
    recipe.steps.forEach(step => {
      const li = document.createElement('li');
      li.textContent = step;
      stepsEl.appendChild(li);
    });

    videoEl.src = recipe.video;

    detailsSection.classList.remove('hidden');
    detailsSection.scrollIntoView({ behavior: 'smooth' });
  }

  // Close details section
  closeBtn.addEventListener('click', () => {
    detailsSection.classList.add('hidden');
    videoEl.src = '';
  });

  // Attach click listeners to recipe cards
  recipeCards.forEach(card => {
    card.addEventListener('click', () => {
      const recipeKey = card.getAttribute('data-recipe');
      openRecipeDetails(recipeKey);
    });
  });
  

  // Handle form submission
  // Handle form submission
const recipeForm = document.getElementById('recipeForm');
if (recipeForm) {
  recipeForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = {
      user_email: recipeForm.user_email.value,
      title: recipeForm.title.value,
      description: recipeForm.description.value
    };

    try {
      const response = await fetch("http://localhost:5000/api/recipes/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (response.ok) {
        alert("Recipe submitted successfully!");
        recipeForm.reset(); // Optional: Clear form
      } else {
        alert("Failed to submit recipe: " + result.message);
      }
    } catch (error) {
      console.error("Error submitting recipe:", error);
      alert("An error occurred. Check the console.");
    }
  });
}
});