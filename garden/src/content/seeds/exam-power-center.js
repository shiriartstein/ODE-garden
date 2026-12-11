// Exam seed: ẋ = yⁿ, ẏ = −xᵐ, for positive integers m and n. DRAFT for the lecturer's review.
const { Q, show, check, T } = require('../helpers.js');
module.exports = {
  anticipation: {
    prompt: 'Look only at ẋ = yⁿ, ẏ = −xᵐ. Take m = n = 3 and start near the origin. What will the solution do in the long run?',
    choices: ['Go round the origin on a closed orbit', 'Converge to the origin', 'Leave every neighbourhood of the origin', 'Stop'],
    correct: 0, revealTopic: 8,
    reveal: 'H = x⁴/4 + y⁴/4 is conserved and has a strict minimum at the origin: solutions stay on small closed level curves around it.'
  },
  topics: {
    2: T('The only equilibrium is the origin.',
      Q('epc-eq', 'Which points are equilibria?', ['Only the origin', 'The x-axis', 'The y-axis', 'Both axes'], 0,
        'yⁿ = 0 and xᵐ = 0 force x = y = 0.',
        'Both components must vanish.',
        [show('When is yⁿ = 0?', 'Only when y = 0.')])),
    4: T('H = x^{m+1}/(m+1) + y^{n+1}/(n+1) is conserved.',
      Q('epc-H', 'Which expression is constant along every trajectory?', ['x^{m+1}/(m+1) + y^{n+1}/(n+1)', 'xᵐ + yⁿ', 'x^{m+1}/(m+1) − y^{n+1}/(n+1)', 'xy'], 0,
        'Its derivative is xᵐẋ + yⁿẏ = xᵐyⁿ − yⁿxᵐ = 0.',
        'Differentiate along a solution.',
        [show('Compute d/dt (x^{m+1}/(m+1) + y^{n+1}/(n+1)).', 'xᵐẋ + yⁿẏ = xᵐyⁿ + yⁿ(−xᵐ) = 0.')])),
    7: T('For m = n = 1 the eigenvalues are ±i; if m ≥ 2 or n ≥ 2 a zero eigenvalue appears. The origin is never hyperbolic.',
      Q('epc-m1', 'For m = n = 1, is the origin hyperbolic?', ['No: its eigenvalues are ±i', 'Yes: both eigenvalues are nonzero', 'Yes: its orbits are bounded'], 0,
        'D F(0, 0) = (0 1 ; −1 0). Hyperbolic means every eigenvalue has nonzero real part.',
        'Compute the eigenvalues.',
        [show('What is D F(0, 0) when m = n = 1?', '(0 1 ; −1 0), with eigenvalues ±i.')]),
      Q('epc-m2', 'For m = 2 and n = 1, what does linearization at the origin give?', ['A double eigenvalue 0: it decides nothing', 'A saddle', 'A center', 'A sink'], 0,
        'D F(0, 0) = (0 1 ; 0 0), since ∂(−x²)/∂x = −2x vanishes at 0.',
        'Compute the Jacobian at the origin.',
        [show('Compute D F(0, 0) for m = 2, n = 1.', '(0 1 ; 0 0).')])),
    8: T('The origin is stable exactly when m and n are both odd, and it is never asymptotically stable.',
      Q('epc-odd', 'For which m and n does H have a strict local minimum at the origin?', ['Both odd', 'Both even', 'Exactly one odd', 'Always'], 0,
        'The powers m + 1 and n + 1 must both be even. Then the levels of H trap solutions near the origin, which is stable.',
        'When is x^{m+1} ≥ 0 for all x?',
        [show('When is x^{m+1} ≥ 0 for every x?', 'When m + 1 is even, that is m odd.')]),
      Q('epc-notasym', 'Why is the origin never asymptotically stable?', ['H is constant on orbits, so a solution with H ≠ 0 cannot tend to the origin where H = 0', 'Because the eigenvalues are ±i', 'Because there are no other equilibria'], 0,
        'If a solution tended to the origin, by continuity H would tend to H(0, 0) = 0. But H is constant along it, so it would have H = 0 already. Near the origin, other solutions have H ≠ 0.',
        'Use the conserved quantity.',
        [show('If (x(t), y(t)) → (0, 0), what does H(x(t), y(t)) tend to?', 'H(0, 0) = 0.')]),
      Q('epc-unstable', 'For m = 2 and n = 1, start at (−ε, 0). What happens?', ['ẏ = −x² < 0 drives y and then x down: the solution leaves every neighbourhood, so the origin is unstable', 'It circles the origin', 'It converges to the origin'], 0,
        'ẏ = −x² ≤ 0, so y becomes negative, x = ∫ y decreases, x ≤ −ε, and then ẏ ≤ −ε²: y and x go to −∞.',
        'Follow the signs.',
        [show('What is ẏ at the start?', '−ε² < 0.'), show('What does x do once y < 0?', 'It decreases, since ẋ = y.')]))
  }
};
