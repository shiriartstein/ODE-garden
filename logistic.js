lessons.logistic = {
  "title": "Logistic growth",
  "eq": "ẋ = x(1 − x)",
  "steps": [
    {
      "topic": "Equilibria",
      "question": "Which initial values give constant solutions?",
      "choices": [
        "Only x₀ = 0",
        "x₀ = 0 and x₀ = 1",
        "Only x₀ = ½"
      ],
      "correct": 1,
      "hint": "A constant solution has derivative zero. Look at each factor.",
      "discovery": "The product x(1 − x) vanishes exactly at 0 and 1. These give the two horizontal solution curves."
    },
    {
      "topic": "Phase line",
      "question": "Build the phase line for all real x. Tap each arrow until it points in the direction of increasing time.",
      "choices": null,
      "correct": "←→←",
      "hint": "Check the signs of x and 1 − x separately. A positive product moves x to the right.",
      "discovery": "The sign of ẋ is negative, positive, negative. Nearby solutions move away from 0 and toward 1, so 0 is unstable and 1 is asymptotically stable."
    },
    {
      "topic": "Long-term behavior",
      "question": "Start at x₀ = 1.4. What happens as time increases?",
      "choices": [
        "The solution crosses 1 and then rises.",
        "It increases without bound.",
        "It decreases toward 1 and stays above it."
      ],
      "correct": 2,
      "hint": "Can two solutions of this smooth autonomous equation meet at a finite time?",
      "discovery": "Above 1 the slope is negative. Uniqueness prevents crossing the constant solution 1. The decreasing solution has a limit, which must be an equilibrium."
    },
    {
      "topic": "Shape of the solution",
      "question": "Starting from x₀ = 0.1, at what height does the solution rise fastest?",
      "choices": [
        "x = ½",
        "x = 1",
        "x = 0.1"
      ],
      "correct": 0,
      "hint": "Find the maximum of the quadratic x − x² along this trajectory.",
      "discovery": "Since ẋ = ¼ − (x − ½)², the largest slope is ¼. The solution changes from convex to concave at x = ½."
    }
  ]
};
