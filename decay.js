lessons.decay = {
  "title": "Exponential decay",
  "eq": "ẋ = −x",
  "steps": [
    {
      "topic": "Equilibria",
      "question": "Where can a solution stay constant?",
      "choices": [
        "At any negative value",
        "Only at x = 1",
        "Only at x = 0"
      ],
      "correct": 2,
      "hint": "Set the right-hand side equal to zero.",
      "discovery": "The only equilibrium is 0. At every other point the velocity is nonzero."
    },
    {
      "topic": "Phase line",
      "question": "Set the direction of motion on each side of zero. Tap the arrows to change them.",
      "choices": null,
      "correct": "→←",
      "hint": "Try x = −1 and x = 1. Which way does the sign of −x send you?",
      "discovery": "On the negative half-line solutions increase. On the positive half-line they decrease. Both arrows point toward 0."
    },
    {
      "topic": "Long-term behavior",
      "question": "If x₀ = −2, when does the solution first reach zero?",
      "choices": [
        "At t = 2",
        "It approaches zero but never reaches it.",
        "At t = log 2"
      ],
      "correct": 1,
      "hint": "Compare with the solution that starts at zero. Can these two trajectories meet?",
      "discovery": "The solution −2e⁻ᵗ is negative at every finite time and tends to zero. The equilibrium is globally asymptotically stable."
    },
    {
      "topic": "Time scale",
      "question": "The solution falls from 8 to 4 in time T. How long does it take to fall from 4 to 2?",
      "choices": [
        "T",
        "T/2",
        "2T"
      ],
      "correct": 0,
      "hint": "Over a time interval of length T, the solution is multiplied by e⁻ᵀ.",
      "discovery": "Every interval of length log 2 halves the magnitude. For any starting value, x(t + T) = e⁻ᵀx(t)."
    }
  ]
};
