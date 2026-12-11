// The catalogue is loaded directly by index.html, including when used offline.
// Keep each id fixed after publication so students retain their planted trees.
// The answer index starts at 0. The three original seeds use their full lessons.
window.gardenSeedCatalog = [
  {
    id: "logistic",
    title: "Logistic growth",
    equation: "ẋ = kx(c − x)",
    category: "first",
    source: "ODE notes · Examples 1.1.3 and 2.2.1",
    price: 1,
    meaning: "A population shares limited resources. Its per-capita growth rate k(c − x) falls as the population grows. Here k and c are positive.",
    equilibria: "The origin is unstable. The carrying capacity c attracts every positive initial population.",
    portrait: "The arrows point right between 0 and c and left on either side of this interval.",
    questions: []
  },
  {
    id: "decay",
    title: "Exponential decay",
    equation: "ẋ = −x",
    category: "first",
    source: "ODE notes · §1.3.1, with rate −1",
    price: 1,
    meaning: "The difference between an object's temperature and the ambient temperature decays at a rate proportional to that difference.",
    equilibria: "The origin is globally asymptotically stable.",
    portrait: "The two halves of the phase line point toward zero. A nonzero solution keeps its sign.",
    questions: []
  },
  {
    id: "oscillator",
    title: "Harmonic oscillator",
    equation: "ẋ = y,  ẏ = −x",
    category: "first",
    source: "ODE notes · Example 2.4.3, with ω = 1",
    price: 1,
    meaning: "A unit mass on an ideal spring accelerates toward its rest position. The state records displacement and velocity.",
    equilibria: "The origin is a stable center.",
    portrait: "Every nonzero orbit traces a circle clockwise. One full turn takes time 2π.",
    questions: []
  },
  {
    id: "prescribed-velocity",
    title: "A prescribed velocity",
    equation: "ẋ = t + cos t",
    category: "first",
    source: "ODE notes · Example 1.1.1",
    price: 1,
    meaning: "A particle has a prescribed velocity. Integrating it gives displacement, and the initial position selects a particular curve.",
    equilibria: "A constant solution would require t + cos t to vanish for every t. No such solution exists.",
    portrait: "In the (t, x) slope field all segments above a given time have the same slope. The solution graphs are vertical translates of one another.",
    questions: [
      {
        prompt: "At t = 0, one particle is at x = 1 and another is at x = 4. How do their slopes compare?",
        choices: ["The second slope is four times as large.", "Both slopes equal 1.", "Both slopes equal 0."],
        answer: 1,
        explanation: "The right-hand side uses only t. At t = 0 both velocities equal 0 + cos 0 = 1."
      },
      {
        prompt: "Which solution passes through x(0) = 2?",
        choices: ["x(t) = t²/2 + sin t + 2", "x(t) = t²/2 − sin t + 2", "x(t) = t²/2 + cos t + 1"],
        answer: 0,
        explanation: "Integrate t and cos t to get t²/2 + sin t + C. Evaluating at zero gives C = 2."
      }
    ]
  },
  {
    id: "exponential-growth",
    title: "Exponential growth",
    equation: "ẋ = x",
    category: "first",
    source: "ODE notes · Example 1.1.2",
    price: 1,
    meaning: "In suitable units the instantaneous growth rate equals the current amount.",
    equilibria: "The origin is the only equilibrium and is unstable.",
    portrait: "The negative half-line points left and the positive half-line points right. Every nonzero solution moves away from zero.",
    questions: [
      {
        prompt: "Start at x(0) = −2. What happens as time increases?",
        choices: ["The solution increases to zero.", "The solution crosses zero.", "The solution becomes more negative."],
        answer: 2,
        explanation: "Here x(t) = −2 exp(t). Its derivative stays negative and its magnitude grows."
      },
      {
        prompt: "What is the effect of waiting one time unit from any time t?",
        choices: ["Add e to x(t).", "Multiply x(t) by e.", "Double x(t)."],
        answer: 1,
        explanation: "Each solution has the form x(t) = C exp(t), so x(t + 1) = e x(t)."
      }
    ]
  },
  {
    id: "harvest",
    title: "Logistic growth with harvest",
    equation: "ẋ = x(1 − x) − k",
    category: "first",
    source: "ODE notes · Example 2.2.2",
    price: 1,
    meaning: "A population grows logistically while k > 0 units are removed per unit time. The population interpretation ends if the solution reaches zero.",
    equilibria: "For 0 < k < 1/4 the roots are (1 ± √(1 − 4k))/2. They merge at 1/2 when k = 1/4 and disappear for larger k.",
    portrait: "With two roots, the arrows point right between them and left outside. At critical harvest they point left on both sides of 1/2.",
    questions: [
      {
        prompt: "What is the largest constant harvest compatible with a positive equilibrium?",
        choices: ["1/2", "1", "1/4"],
        answer: 2,
        explanation: "At equilibrium, k = x(1 − x) = 1/4 − (x − 1/2)². The largest possible value is 1/4."
      },
      {
        prompt: "At k = 1/4, which initial populations approach 1/2 from above?",
        choices: ["Every x₀ > 1/2.", "Only x₀ = 1.", "Every 0 < x₀ < 1/2."],
        answer: 0,
        explanation: "Here ẋ = −(x − 1/2)². A solution above 1/2 decreases, stays above 1/2 by uniqueness, and can have no other limiting value."
      }
    ]
  },
  {
    id: "linear-saddle",
    title: "A linear saddle",
    equation: "ẋ = x,  ẏ = −y",
    category: "first",
    source: "ODE notes · §2.3, with a = 1 and b = −1",
    price: 1,
    meaning: "Two independent modes evolve at opposite rates. This is the simplest example of a saddle.",
    equilibria: "The origin is a hyperbolic saddle. The y-axis is its stable line and the x-axis is its unstable line.",
    portrait: "Off the axes the trajectories follow the hyperbolas xy = constant, with |x| growing and |y| decreasing.",
    questions: [
      {
        prompt: "Which initial states approach (0, 0) as t tends to infinity?",
        choices: ["All points on the x-axis.", "All points on the y-axis.", "All points with x₀y₀ < 0."],
        answer: 1,
        explanation: "The coordinates are x₀ exp(t) and y₀ exp(−t). Both tend to zero exactly when x₀ = 0."
      },
      {
        prompt: "On a trajectory with x₀y₀ ≠ 0, which quantity stays constant?",
        choices: ["x + y", "x² + y²", "xy"],
        answer: 2,
        explanation: "The product rule gives d(xy)/dt = xy + x(−y) = 0."
      }
    ]
  },
  {
    id: "free-fall",
    title: "Free fall",
    equation: "ẋ = v,  v̇ = −g",
    category: "first",
    source: "ODE notes · Example 2.4.1",
    price: 1,
    meaning: "A particle moves vertically under gravity. Height x is measured upward and gravitational acceleration g is positive.",
    equilibria: "There is no equilibrium in the (x, v) plane because gravity gives a nonzero acceleration at every point.",
    portrait: "The phase curves satisfy v² + 2gx = constant. They move right when v > 0, vertically downward at v = 0, and left when v < 0.",
    questions: [
      {
        prompt: "At the highest point of a toss the velocity is zero. What is the phase vector there?",
        choices: ["(0, −g)", "(0, 0)", "(−g, 0)"],
        answer: 0,
        explanation: "At v = 0 the height has zero instantaneous rate of change, while the velocity is decreasing at rate g."
      },
      {
        prompt: "Which expression has derivative zero along the flight?",
        choices: ["v + gx", "v² + 2gx", "v² − 2gx"],
        answer: 1,
        explanation: "Differentiate to get 2v(−g) + 2gv = 0. Each phase curve is one level set of this quantity."
      }
    ]
  },
  {
    id: "terminal-velocity",
    title: "Terminal velocity",
    equation: "v̇ = −g − cv",
    category: "first",
    source: "ODE notes · Example 2.4.2, velocity equation",
    price: 1,
    meaning: "Gravity pulls downward and linear drag opposes velocity. The parameters g and c are positive.",
    equilibria: "In velocity space the only equilibrium is v = −g/c. It attracts every initial velocity.",
    portrait: "Velocities below −g/c increase and those above −g/c decrease. At terminal velocity the body keeps falling at constant speed.",
    questions: [
      {
        prompt: "When gravity and drag balance, what is the velocity?",
        choices: ["g/c", "−c/g", "−g/c"],
        answer: 2,
        explanation: "Set −g − cv = 0. The minus sign means the motion is downward."
      },
      {
        prompt: "Suppose the initial downward speed exceeds g/c. What happens next?",
        choices: ["The downward speed decreases toward g/c.", "The downward speed increases without bound.", "The velocity reaches zero and reverses direction."],
        answer: 0,
        explanation: "In this case v < −g/c, so v̇ > 0. The velocity increases toward its negative equilibrium while the speed decreases."
      }
    ]
  },
  {
    id: "damped-spring",
    title: "A damped spring",
    equation: "ẍ + ẋ + x = 0",
    category: "first",
    source: "ODE notes · §2.4, unit spring and unit damping",
    price: 1,
    meaning: "A spring pulls a unit mass toward its rest position and friction opposes its velocity.",
    equilibria: "The only rest state is (x, v) = (0, 0), where v = ẋ. It is an asymptotically stable focus.",
    portrait: "In (x, v) coordinates every nonzero trajectory spirals clockwise into the origin.",
    questions: [
      {
        prompt: "Let v = ẋ and E = (x² + v²)/2. How does energy change?",
        choices: ["Ė = −x²", "Ė = −v²", "Ė = 0"],
        answer: 1,
        explanation: "Using v̇ = −x − v gives Ė = xv + v(−x − v) = −v²."
      },
      {
        prompt: "At (x, v) = (1, 0), which way does the trajectory point?",
        choices: ["Right.", "Up.", "Down."],
        answer: 2,
        explanation: "The phase vector (v, −x − v) equals (0, −1). Displacement is momentarily stationary while velocity starts decreasing."
      }
    ]
  },
  {
    id: "ideal-pendulum",
    title: "The ideal pendulum",
    equation: "θ̈ = −sin θ",
    category: "first",
    source: "ODE notes · Example 2.4.4",
    price: 1,
    meaning: "The angle θ measures displacement from the downward vertical. Units are chosen so that g/ℓ = 1.",
    equilibria: "At rest, θ must be an integer multiple of π. Even multiples give centers and odd multiples give saddles.",
    portrait: "The curves have constant E = θ̇²/2 + 1 − cos θ. Libration below E = 2 gives way to rotation above E = 2.",
    questions: [
      {
        prompt: "Which rest position is unstable to a small change in angle?",
        choices: ["θ = π", "θ = 0", "θ = 2π"],
        answer: 0,
        explanation: "At θ = π the pendulum balances upright at a local maximum of potential energy. A small change in angle produces acceleration away from that position."
      },
      {
        prompt: "Start at the bottom. What initial speed puts the motion on the separatrix E = 2?",
        choices: ["1", "√2", "2"],
        answer: 2,
        explanation: "Potential energy is zero at the bottom. Solving θ̇²/2 = 2 gives |θ̇| = 2."
      }
    ]
  },
  {
    id: "damped-pendulum",
    title: "The pendulum with friction",
    equation: "θ̈ = −sin θ − kθ̇",
    category: "first",
    source: "ODE notes · §2.4, following Example 2.4.4",
    price: 1,
    meaning: "A pendulum loses energy through friction proportional to angular velocity. Here k > 0.",
    equilibria: "The rest states have θ̇ = 0 and θ equal to an integer multiple of π. Downward rest states attract nearby motion and upright rest states are saddles.",
    portrait: "Trajectories cross toward lower mechanical energy whenever the angular velocity is nonzero. The amount of damping affects whether small oscillations persist while their amplitude shrinks.",
    questions: [
      {
        prompt: "With v = θ̇ and E = v²/2 + 1 − cos θ, what is Ė?",
        choices: ["−kv", "−kv²", "−k sin² θ"],
        answer: 1,
        explanation: "Substitute v̇ = −sin θ − kv into Ė = vv̇ + v sin θ. The gravitational terms cancel."
      },
      {
        prompt: "Can a moving pendulum return to exactly the same angle and velocity after a full period of motion?",
        choices: ["Yes, for sufficiently small k.", "Yes, whenever v starts at zero.", "No, energy decreases over every interval of nonconstant motion."],
        answer: 2,
        explanation: "Over such an interval, the integral of kv² is positive. Returning to the same state would require the initial and final energies to agree."
      }
    ]
  },
  {
    id: "predator-prey",
    title: "Predator and prey",
    equation: "ẋ = x(a − by),  ẏ = y(dx − c)",
    category: "first",
    source: "ODE notes · Example 2.5.1",
    price: 1,
    meaning: "Prey x reproduce in the absence of predators. Predators y require prey to grow. All four parameters are positive.",
    equilibria: "The nonnegative quadrant contains the origin and the coexistence point (c/d, a/b).",
    portrait: "Positive nonequilibrium orbits encircle the coexistence point counterclockwise. The coordinate axes are invariant.",
    questions: [
      {
        prompt: "When both species are present, which condition makes the prey population increase?",
        choices: ["y < a/b", "x < c/d", "y > a/b"],
        answer: 0,
        explanation: "With x positive, the sign of ẋ is the sign of a − by. The prey threshold depends on the predator density."
      },
      {
        prompt: "At x = c/d and 0 < y < a/b, which way does the orbit initially point?",
        choices: ["Vertically upward.", "Horizontally right.", "Horizontally left."],
        answer: 1,
        explanation: "Here ẏ = 0 while ẋ > 0. This is the direction of travel below the coexistence point."
      }
    ]
  },
  {
    id: "exam-power-oscillator",
    title: "An oscillator with a decaying coordinate",
    equation: "ẋ = y,  ẏ = −xⁿ,  ż = −z",
    category: "exam",
    source: "ODE notes · Exam problems §9.2, p. 180",
    price: 1,
    meaning: "The nonlinear oscillator in (x, y) is independent of the decaying coordinate z. The exam varies the integer exponent n ≥ 0.",
    equilibria: "For n = 0 the acceleration is −1 everywhere. For n ≥ 1 the origin is the only equilibrium. It is stable for odd n and unstable for even n.",
    portrait: "The projection onto the (x, y) plane follows a level curve of y²/2 + xⁿ⁺¹/(n + 1), while z(t) = z₀ exp(−t).",
    questions: [
      {
        prompt: "When n = 0, interpret x⁰ as the constant polynomial 1. How many equilibria are there?",
        choices: ["Only the origin.", "The whole z-axis.", "None."],
        answer: 2,
        explanation: "The second component of the vector field is then −1 at every point."
      },
      {
        prompt: "For odd n ≥ 1, what happens if z₀ = 0 and (x₀, y₀) is small and nonzero?",
        choices: ["The trajectory stays on a small closed orbit in z = 0.", "It converges to the origin.", "It eventually leaves every neighborhood of the origin."],
        answer: 0,
        explanation: "The planar energy has a strict minimum at the origin and its positive levels are closed curves. The planar vector field is nonzero on each of them."
      },
      {
        prompt: "For n = 2, start at (−ε, 0, 0), with ε > 0. Which observation proves instability?",
        choices: ["Both planar eigenvalues are zero.", "The velocity becomes negative and the acceleration stays at most −ε².", "The z-coordinate is constant."],
        answer: 1,
        explanation: "The negative acceleration drives x to the left, so x ≤ −ε and ẏ = −x² ≤ −ε². Even arbitrarily small such displacements eventually leave a fixed neighborhood."
      }
    ]
  },
  {
    id: "exam-power-center",
    title: "Two powers in the plane",
    equation: "ẋ = yⁿ,  ẏ = −xᵐ",
    category: "exam",
    source: "ODE notes · Exam problems §9.3, p. 180",
    price: 1,
    meaning: "For positive integer exponents m and n, investigate how parity changes stability when linearization is inconclusive.",
    equilibria: "Only the origin is an equilibrium. It is stable exactly when both exponents are odd, and it is never asymptotically stable.",
    portrait: "Curves lie on H = xᵐ⁺¹/(m + 1) + yⁿ⁺¹/(n + 1). For two odd exponents the positive levels form closed curves around the origin.",
    questions: [
      {
        prompt: "Which expression is constant along every trajectory?",
        choices: ["xⁿ + yᵐ", "xᵐ⁺¹/(m + 1) + yⁿ⁺¹/(n + 1)", "xᵐ⁺¹/(m + 1) − yⁿ⁺¹/(n + 1)"],
        answer: 1,
        explanation: "Its derivative is xᵐyⁿ + yⁿ(−xᵐ) = 0."
      },
      {
        prompt: "For which m and n does this conserved quantity have a strict local minimum at the origin?",
        choices: ["Both even.", "Exactly one odd.", "Both odd."],
        answer: 2,
        explanation: "The powers m + 1 and n + 1 must both be even. The conserved levels then trap trajectories near the origin."
      },
      {
        prompt: "For m = n = 1, is the origin hyperbolic?",
        choices: ["No. Its eigenvalues are i and −i.", "Yes. Its two eigenvalues are nonzero.", "Yes. Its planar orbits are bounded."],
        answer: 0,
        explanation: "Hyperbolicity requires every eigenvalue to have nonzero real part. The two eigenvalues here are purely imaginary."
      }
    ]
  },
  {
    id: "exam-invariant-square",
    title: "The invariant square",
    equation: "ẋ = x² − y²,  ẏ = xy − 4",
    category: "exam",
    source: "ODE notes · Exam problems, quadratic system on pp. 180–181",
    price: 1,
    meaning: "This exam system connects phase portraits, forward invariance of a square, and the determinant of the variational flow.",
    equilibria: "The point (2, 2) is a spiral source and (−2, −2) is a spiral sink.",
    portrait: "The square [−4, −1] × [−4, −1] is forward invariant. Along its sides the field points inward or is tangent.",
    questions: [
      {
        prompt: "Which pair gives all the equilibria?",
        choices: ["(2, −2) and (−2, 2)", "(2, 2) and (−2, −2)", "(0, 0) and (2, 2)"],
        answer: 1,
        explanation: "The equations require x² = y² and xy = 4. The product forces the same sign, giving x = y = ±2."
      },
      {
        prompt: "On the right edge of the square, x = −1 and −4 ≤ y ≤ −1. Why can a trajectory never leave across that edge to the right?",
        choices: ["ẏ is always zero there.", "ẋ = y² − 1 ≥ 0 there.", "ẋ = 1 − y² ≤ 0 there."],
        answer: 2,
        explanation: "The outward normal is (1, 0). Its scalar product with the vector field is 1 − y², which is nonpositive along the edge."
      },
      {
        prompt: "For a trajectory in the square, which trace enters Abel’s equation for the determinant W of a fundamental matrix?",
        choices: ["3x, giving Ẇ = 3x(t)W.", "3y, giving Ẇ = 3y(t)W.", "x² − y², giving Ẇ = (x² − y²)W."],
        answer: 0,
        explanation: "The divergence is 2x + x = 3x. For W(0) = 1 this gives W(t) = exp(∫₀ᵗ 3x(s) ds), between exp(−12t) and exp(−3t) for forward time in the square."
      }
    ]
  }
];
