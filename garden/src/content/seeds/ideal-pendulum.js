// The ideal pendulum, θ̈ = −sin θ, with v = θ̇. DRAFT for the lecturer's review.
// Energy follows the course notes: E = v²/2 + 1 − cos θ, so the separatrix is E = 2.
// Each real question has an optional ladder. A ladder step either reveals an answer
// ({ prompt, answer }) or is a small check ({ prompt, choices, correct }).
module.exports = {
  anticipation: {
    prompt: 'Look only at θ̈ = −sin θ. A pendulum is released from rest at 60°. What will it do in the long run?',
    choices: ['Swing back and forth between −60° and 60° forever', 'Swing with smaller and smaller swings and come to rest at the bottom', 'Go over the top and keep rotating', 'Stay at 60°'],
    correct: 0, revealTopic: 4,
    reveal: 'Energy is conserved: at the start E = 0 + 1 − cos 60° = 1/2 < 2, so the pendulum swings between −60° and 60° for ever. Without friction it never comes to rest.'
  },
  topics: {
    0: { know: 'Second order and autonomous. The state is (θ, v), with θ̇ = v, v̇ = −sin θ.', questions: [
      { id: 'p-order', kind: 'one', prompt: 'What are the order of θ̈ = −sin θ and the dimension of its phase space?',
        choices: ['Order 2; the phase space is a line (θ only)', 'Order 2; the phase space is a plane of states (θ, v)', 'Order 1; the phase space is a plane', 'Order 2; the phase space is three-dimensional'], correct: 1,
        hint: 'How many numbers must you know at the start to predict the motion?',
        explain: 'The highest derivative is θ̈, so the order is 2. A state needs the angle and the angular velocity, so the phase space is the plane of (θ, v). Since θ is an angle, it can also be seen as a cylinder.',
        ladder: [{ prompt: 'What is the highest derivative of θ in the equation?', answer: 'θ̈, the second derivative: the equation has order 2.' },
                 { prompt: 'To predict the motion from time 0, what must you know?', answer: 'The angle θ(0) and the angular velocity θ̇(0). Two numbers: a point of the plane.' }] },
      { id: 'p-system', kind: 'one', prompt: 'With v = θ̇, which first-order system is equivalent to θ̈ = −sin θ?',
        choices: ['θ̇ = v,  v̇ = −sin θ', 'θ̇ = −sin θ,  v̇ = θ', 'θ̇ = v,  v̇ = −sin v', 'θ̇ = sin θ,  v̇ = v'], correct: 0,
        hint: 'Differentiate the definition v = θ̇ once.',
        explain: 'v̇ = θ̈ = −sin θ. The vector field is F(θ, v) = (v, −sin θ). It does not depend on t, so the system is autonomous.',
        ladder: [{ prompt: 'If v = θ̇, what is v̇ in terms of θ?', choices: ['v̇ = θ̈ = −sin θ', 'v̇ = θ', 'v̇ = −sin v'], correct: 0 }] }
    ] },
    2: { know: 'The equilibria are (nπ, 0) for every integer n: hanging down for even n, upright for odd n.', questions: [
      { id: 'p-eq', kind: 'one', prompt: 'Which points are equilibria of θ̇ = v, v̇ = −sin θ?',
        choices: ['(nπ, 0) for every integer n', 'Only (0, 0)', '(nπ, nπ) for every integer n', '(π/2 + nπ, 0) for every integer n'], correct: 0,
        hint: 'Both components of the vector field must vanish.',
        explain: 'θ̇ = 0 forces v = 0, and v̇ = 0 forces sin θ = 0, so θ = nπ. There are infinitely many equilibria, but on the circle of angles only two: the bottom and the top.',
        ladder: [{ prompt: 'An equilibrium needs θ̇ = 0. What does that say about v?', answer: 'v = 0.' },
                 { prompt: 'It also needs v̇ = 0. For which θ is sin θ = 0?', answer: 'θ = nπ, n an integer.' }] },
      { id: 'p-eq-meaning', kind: 'one', prompt: 'θ is measured from the downward vertical. What is the pendulum doing at the equilibrium (π, 0)?',
        choices: ['Hanging straight down at rest', 'Balanced straight up at rest', 'Passing the bottom at top speed', 'Completing a full rotation'], correct: 1,
        hint: 'Where is the bob when θ = π?',
        explain: 'At θ = π the bob is directly above the pivot. Gravity exerts no torque there, so the pendulum can stay at rest, balanced on a knife edge.', ladder: [{ prompt: 'Where is the bob when θ = 0?', answer: 'Directly below the pivot.' }, { prompt: 'And when θ = π, half a turn later?', answer: 'Directly above the pivot.' }] },
      { id: 'p-unstable', kind: 'one', prompt: 'Which rest position is unstable to a small change in angle?', hint: 'Push each rest position a little and see where gravity sends it.',
        choices: ['θ = 0', 'θ = π', 'Both', 'Neither'], correct: 1,
        explain: 'A small push away from θ = π makes the pendulum fall away from it; near θ = 0 it only swings a little.', ladder: [{ prompt: 'Start at (π + 0.1, 0). What is v̇ = −sin θ there?', answer: '−sin(π + 0.1) = sin 0.1 > 0: v grows and θ moves further from π.' }, { prompt: 'Start at (0.1, 0). What is v̇?', answer: '−sin 0.1 < 0: the pendulum is pushed back toward 0.' }] }
    ] },
    3: { know: 'Closed orbits around (0, 0) are swings; orbits above and below the separatrices are full rotations.', questions: [
      { id: 'p-upper', kind: 'one', prompt: 'In the upper half-plane v > 0, which way do trajectories move?',
        choices: ['To the right: θ increases', 'To the left: θ decreases', 'Straight up', 'It depends only on θ'], correct: 0,
        hint: 'What is the sign of θ̇ there?',
        explain: 'θ̇ = v > 0, so θ increases: in the upper half-plane trajectories move to the right, in the lower half-plane to the left. The orbits around (0, 0) are traversed clockwise.',
        ladder: [{ prompt: 'What is θ̇ at a point with v > 0?', choices: ['Positive', 'Negative', 'Zero'], correct: 0 }] },
      { id: 'p-axis', kind: 'one', prompt: 'Away from the equilibria, how do trajectories cross the θ-axis (v = 0)?',
        choices: ['Vertically', 'Horizontally', 'Tangent to the axis', 'They never cross it'], correct: 0,
        hint: 'Compute the vector field at a point (θ, 0).',
        explain: 'At (θ, 0) the vector field is (0, −sin θ): no horizontal component and a non-zero vertical one. Trajectories cross the axis vertically, at the turning points of a swing.',
        ladder: [{ prompt: 'What is F(θ, 0)?', answer: '(0, −sin θ).' }] },
      { id: 'p-kinds', kind: 'many', prompt: 'Which kinds of motion appear in the phase portrait? Select all that apply.',
        choices: ['Closed orbits around (0, 0): swinging back and forth', 'Orbits on which θ increases for ever: full rotations', 'Orbits spiralling into (0, 0)', 'Orbits that join (−π, 0) to (π, 0)'], correct: [0, 1, 3],
        hint: 'Try a small start (0, 0.5) and a fast start (0, 3).',
        explain: 'Swings, rotations and the separatrices that join the upright equilibria. Nothing spirals in: without friction nothing loses energy.',
        ladder: [{ prompt: 'Start at (0, 0.5). Does the pendulum go over the top?', answer: 'No. E = 0.125 < 2, so it swings back and forth and the orbit closes.' },
                 { prompt: 'Start at (0, 3).', answer: 'E = 4.5 > 2: it goes over the top and keeps rotating, θ increasing for ever.' }] }
    ] },
    4: { know: 'E = v²/2 + 1 − cos θ is conserved; E < 2 swings, E > 2 rotates, E = 2 is the separatrix.', questions: [
      { id: 'p-energy', kind: 'one', prompt: 'Which quantity is constant along every trajectory?',
        choices: ['E = v²/2 + 1 − cos θ', 'v²/2 + cos θ', 'v² + θ²', 'v − sin θ'], correct: 0,
        hint: 'Kinetic energy plus potential energy.',
        explain: 'Along a solution, Ė = v v̇ + sin θ · θ̇ = v(−sin θ) + v sin θ = 0. The 1 only makes E non-negative, with E = 0 at the bottom.',
        ladder: [{ prompt: 'Differentiate E = v²/2 + 1 − cos θ along a solution.', answer: 'Ė = v v̇ + sin θ · θ̇.' },
                 { prompt: 'Substitute θ̇ = v and v̇ = −sin θ.', answer: 'Ė = −v sin θ + v sin θ = 0.' }] },
      { id: 'p-sep', kind: 'one', prompt: 'Which energy level separates swinging from rotating?',
        choices: ['E = 2', 'E = 1', 'E = 0', 'E = 4'], correct: 0,
        hint: 'Compute E at the upright equilibrium.',
        explain: 'At (π, 0), E = 0 + 1 − cos π = 2. Orbits with E < 2 swing, orbits with E > 2 rotate, and on E = 2 we have v = ±2 cos(θ/2): the separatrices.',
        ladder: [{ prompt: 'What is E at (π, 0)?', answer: '1 − cos π = 2.' }] },
      { id: 'p-speed', kind: 'one', prompt: 'Start at the bottom. What initial speed puts the motion on the separatrix E = 2?', hint: 'At the bottom, all the energy is kinetic.',
        choices: ['v = 2', 'v = 1', 'v = √2', 'v = 4'], correct: 0,
        explain: 'At θ = 0, E = v²/2, so E = 2 gives v = 2.', ladder: [{ prompt: 'At θ = 0, what is E = v²/2 + 1 − cos θ?', answer: 'v²/2, since 1 − cos 0 = 0.' }, { prompt: 'Solve v²/2 = 2 for v > 0.', answer: 'v = 2.' }] }
    ] },
    5: { know: 'The vector field is globally Lipschitz, so solutions are unique and exist for all time.', questions: [
      { id: 'p-global', kind: 'one', prompt: 'Why does every solution exist for all t ∈ ℝ?',
        choices: ['The vector field is globally Lipschitz: |sin a − sin b| ≤ |a − b|', 'Because sin θ is bounded, θ stays bounded', 'Because energy decreases', 'Because the equation is linear'], correct: 0,
        hint: 'Which condition in the existence theorem rules out blow-up in finite time?',
        explain: 'F(θ, v) = (v, −sin θ) satisfies |F(p) − F(q)| ≤ |p − q|, so solutions exist on all of ℝ. (Energy gives another proof: v² ≤ 2E stays bounded.) θ itself need not stay bounded: a rotating pendulum has θ → ∞.',
        ladder: [{ prompt: 'Compare |F(p) − F(q)|² with |p − q|².', answer: '(Δv)² + (Δ sin θ)² ≤ (Δv)² + (Δθ)², since |sin a − sin b| ≤ |a − b|.' }] },
      { id: 'p-cross', kind: 'one', prompt: 'Can the separatrix starting near (−π, 0) reach (π, 0) in finite time?',
        choices: ['No: (π, 0) is itself a solution, and solutions cannot meet', 'Yes, after time π', 'Yes, because the speed there is 2', 'Only if E > 2'], correct: 0,
        hint: 'What would uniqueness say if two solutions met?',
        explain: 'The constant solution (π, 0) passes through that point. If the separatrix arrived there at a finite time, two different solutions would agree at one moment, contradicting uniqueness. It only approaches (π, 0) as t → ∞.', ladder: [{ prompt: 'Is the constant (π, 0) a solution?', answer: 'Yes: θ̇ = 0 and v̇ = −sin π = 0.' }, { prompt: 'If the separatrix reached (π, 0) at time T, what would uniqueness say?', answer: 'It would coincide with the constant solution for all time, which it does not.' }] }
    ] },
    6: { know: 'For small θ, θ̈ ≈ −θ: a harmonic oscillator with period 2π. Larger swings take longer.', questions: [
      { id: 'p-small', kind: 'one', prompt: 'For small swings sin θ ≈ θ. What does the linear equation θ̈ = −θ predict?',
        choices: ['Oscillation with period 2π', 'Exponential decay to 0', 'Oscillation with period π', 'Exponential growth'], correct: 0,
        hint: 'Find the eigenvalues of A = (0 1 ; −1 0).',
        explain: 'The characteristic polynomial is λ² + 1, so λ = ±i: solutions are combinations of cos t and sin t, with period 2π.',
        ladder: [{ prompt: 'Write θ̈ = −θ as a system (θ, v)ᵀ̇ = A(θ, v)ᵀ. What is A?', answer: 'A = (0 1 ; −1 0).' },
                 { prompt: 'What are its eigenvalues?', choices: ['±i', '±1', '0 and −1'], correct: 0 }] },
      { id: 'p-period', kind: 'one', prompt: 'Does the real pendulum also have period 2π for every swing?',
        choices: ['No: the period grows with the amplitude and tends to ∞ as E → 2', 'Yes, for every amplitude', 'No: larger swings are faster', 'Only for E > 2'], correct: 0,
        hint: 'Near the top of a large swing the pendulum is almost at the upright equilibrium.',
        explain: 'Only small swings are close to the linear oscillator. A swing that almost reaches the top lingers near the slow upright point, so its period grows without bound as E → 2.', ladder: [{ prompt: 'For small θ, which equation approximates θ̈ = −sin θ?', answer: 'θ̈ = −θ, with period 2π.' }, { prompt: 'Near the top (π, 0) the vector field is almost zero. What does that do to a swing that comes close to it?', answer: 'It moves very slowly there, so the swing takes longer and longer as E → 2.' }] }
    ] },
    7: { know: 'At (π, 0) the eigenvalues are ±1: a saddle, unstable. At (0, 0) they are ±i: linearization cannot decide.', questions: [
      { id: 'p-jac', kind: 'one', prompt: 'What is the derivative DF of F(θ, v) = (v, −sin θ)?',
        choices: ['(0 1 ; −cos θ 0)', '(0 1 ; −sin θ 0)', '(1 0 ; 0 −cos θ)', '(0 −cos θ ; 1 0)'], correct: 0,
        hint: 'First row: derivatives of v; second row: derivatives of −sin θ.',
        explain: 'The rows are the gradients of the components: ∇v = (0, 1) and ∇(−sin θ) = (−cos θ, 0).', ladder: [{ prompt: 'What is the gradient of the first component, v?', answer: '(∂v/∂θ, ∂v/∂v) = (0, 1).' }, { prompt: 'And of the second component, −sin θ?', answer: '(−cos θ, 0).' }] },
      { id: 'p-saddle', kind: 'one', prompt: 'Classify the upright equilibrium (π, 0).',
        choices: ['Centre, stable', 'Saddle, unstable', 'Sink, asymptotically stable', 'Linearization cannot decide'], correct: 1,
        hint: 'Evaluate DF at (π, 0) and find its eigenvalues.',
        explain: 'DF(π, 0) = (0 1 ; 1 0) has eigenvalues ±1: real, with opposite signs. The point is hyperbolic, so the linearization decides: a saddle, unstable.',
        ladder: [{ prompt: 'Evaluate DF at (π, 0).', answer: 'cos π = −1, so DF(π, 0) = (0 1 ; 1 0).' },
                 { prompt: 'What are its eigenvalues?', choices: ['±1', '±i', '0 and 1'], correct: 0 },
                 { prompt: 'Real eigenvalues of opposite signs mean…', answer: 'A saddle: one stable and one unstable direction.' }] },
      { id: 'p-centre', kind: 'one', prompt: 'What does linearization tell us at the bottom, (0, 0)?',
        choices: ['Eigenvalues ±i: not hyperbolic, so linearization cannot decide', 'A stable sink', 'A saddle', 'Asymptotically stable'], correct: 0,
        hint: 'Compute the eigenvalues of DF(0, 0).',
        explain: 'DF(0, 0) = (0 1 ; −1 0) has eigenvalues ±i, with real part 0. The point is not hyperbolic, and stability must be settled another way, with energy as a Lyapunov function.',
        ladder: [{ prompt: 'What is DF(0, 0)?', answer: '(0 1 ; −1 0).' }] }
    ] },
    8: { know: 'E is a Lyapunov function at (0, 0): stable, but not asymptotically stable. With friction Ė = −kv² and the bottom attracts.', questions: [
      { id: 'p-lyap', kind: 'one', prompt: 'Use V = E = v²/2 + 1 − cos θ near (0, 0). What does it show?',
        choices: ['(0, 0) is stable but not asymptotically stable', '(0, 0) is asymptotically stable', '(0, 0) is unstable', 'Nothing: V is not a Lyapunov function'], correct: 0,
        hint: 'V is positive definite near (0, 0). What is V̇?',
        explain: 'V(0, 0) = 0 and V > 0 nearby, and V̇ = 0. So solutions stay on small level curves of V around the origin: stable. They do not approach the origin, so it is not asymptotically stable.',
        ladder: [{ prompt: 'Is V positive definite near (0, 0)?', answer: 'Yes: V(0, 0) = 0, and 1 − cos θ > 0 for 0 < |θ| < 2π.' },
                 { prompt: 'What is V̇ along solutions?', choices: ['0', '−v²', 'v²'], correct: 0 }] },
      { id: 'p-friction', kind: 'one', prompt: 'Add friction: θ̈ = −sin θ − kθ̇ with k > 0. What is V̇ for the same V?',
        choices: ['V̇ = −kv²', 'V̇ = 0', 'V̇ = −kθ²', 'V̇ = kv²'], correct: 0,
        hint: 'Now v̇ = −sin θ − kv.',
        explain: 'V̇ = v(−sin θ − kv) + v sin θ = −kv² ≤ 0. V̇ vanishes only on v = 0, where no trajectory can stay except at equilibria, so by LaSalle the bottom becomes asymptotically stable. See the damped pendulum’s plate.', ladder: [{ prompt: 'Write V̇ = vv̇ + sin θ · θ̇ with the new v̇.', answer: 'v(−sin θ − kv) + v sin θ.' }, { prompt: 'Simplify.', answer: '−kv².' }] }
    ] },
    9: { know: 'Swinging orbits are periodic; a separatrix tends to the upright equilibrium.', questions: [
      { id: 'p-omega-closed', kind: 'one', prompt: 'What is the ω-limit set of a point on a swinging orbit (E < 2)?',
        choices: ['The whole closed orbit', 'The origin', 'The empty set', 'The upright point (π, 0)'], correct: 0,
        hint: 'Does the solution come back to where it started?',
        explain: 'The solution is periodic, so it returns to every point of its orbit again and again: the ω-limit set is the whole closed orbit.', ladder: [{ prompt: 'Is a solution with E < 2 periodic?', answer: 'Yes: it moves round a closed orbit with no equilibrium on it.' }, { prompt: 'Which points does a periodic solution come back near at arbitrarily large times?', answer: 'Every point of its orbit.' }] },
      { id: 'p-omega-sep', kind: 'one', prompt: 'What is the ω-limit set of a point on the upper separatrix from (−π, 0) to (π, 0)?',
        choices: ['The single point (π, 0)', 'The whole separatrix', 'The empty set', 'The origin'], correct: 0,
        hint: 'Where does the solution go as t → ∞?',
        explain: 'As t → ∞ the solution approaches the saddle (π, 0) without reaching it, so the ω-limit set is that single point. Backwards in time it tends to (−π, 0).', ladder: [{ prompt: 'Does the solution on the separatrix reach (π, 0)?', answer: 'No, by uniqueness, but it tends to it as t → ∞.' }, { prompt: 'If x(t) → p, what is the ω-limit set?', answer: 'The single point p.' }] }
    ] }
  }
};
