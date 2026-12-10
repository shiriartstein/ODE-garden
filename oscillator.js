lessons.oscillator = {
  "title": "Harmonic oscillator",
  "eq": "ẋ = y,  ẏ = −x",
  "steps": [
    {
      "topic": "Equilibria",
      "question": "At which points is the entire velocity vector zero?",
      "choices": [
        "Every point on the x-axis",
        "Only the origin",
        "Every point on the line x = y"
      ],
      "correct": 1,
      "hint": "Both components of (y, −x) must vanish together.",
      "discovery": "The only equilibrium is (0, 0). On either axis away from the origin, one velocity component is still nonzero."
    },
    {
      "topic": "Direction of motion",
      "question": "A trajectory starts at (1, 0). Which way does it move initially?",
      "choices": [
        "Straight up",
        "To the left",
        "Straight down"
      ],
      "correct": 2,
      "hint": "Substitute x = 1 and y = 0 into (ẋ, ẏ).",
      "discovery": "The initial velocity is (0, −1). More generally, (y, −x) is the clockwise quarter-turn of (x, y)."
    },
    {
      "topic": "Phase portrait",
      "question": "Which quantity stays constant along every trajectory?",
      "choices": [
        "x² + y²",
        "x² − y²",
        "xy"
      ],
      "correct": 0,
      "hint": "Differentiate each expression along the solution using the chain rule.",
      "discovery": "The derivative of x² + y² is 2xy − 2yx = 0. Every nonzero trajectory follows a circle clockwise at angular speed 1."
    },
    {
      "topic": "Stability",
      "question": "If you start very close to the origin, what does the trajectory do?",
      "choices": [
        "It spirals inward.",
        "It stays close at a fixed distance.",
        "It eventually leaves every small disk."
      ],
      "correct": 1,
      "hint": "What does conservation of the squared radius say about the distance to the origin?",
      "discovery": "The origin is stable but not asymptotically stable. A small initial radius stays small forever, and no positive radius tends to zero."
    }
  ]
};
