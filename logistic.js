lessons.logistic = {
  "title": "Logistic growth",
  "eq": "ẋ = kx(c − x)",
  "steps": [
    {
      "chapter": "Reading the equation",
      "topic": "Which equations are logistic?",
      "question": "Let k > 0 and c > 0. The logistic equation is ẋ = kx(c − x), or in full, ẋ(t) = kx(t)(c − x(t)). Which equations have this form for some positive constants? Select all that apply.",
      "choices": [
        "df/dx = 3f(x)(2 − f(x))",
        "ẋ = 5x(1 − x/8)",
        "ẋ = 6x − 2x²",
        "ẋ = x² − 3x",
        "ẋ = 4x(1 − x²)",
        "ẋ = t x(2 − x)"
      ],
      "correct": [
        0,
        1,
        2
      ],
      "hint": "Expand the product. Look for a positive linear coefficient and a negative quadratic coefficient, both constant.",
      "discovery": "A uses x as the independent variable. B has k = 5/8 and c = 8. C has k = 2 and c = 3. D reverses the signs, E is cubic and F depends explicitly on time.",
      "kind": "many"
    },
    {
      "chapter": "Reading the equation",
      "topic": "What is the order?",
      "question": "What is the order of ẋ = kx(c − x)?",
      "choices": [
        "Zero",
        "First",
        "Second"
      ],
      "correct": 1,
      "hint": "The power of x and the number of differentiations are different things.",
      "discovery": "The order is the highest order of derivative appearing in the equation. Here only the first derivative occurs. The term x² does not affect the order.",
      "kind": "one"
    },
    {
      "chapter": "Reading the equation",
      "topic": "Change the notation",
      "question": "Now let x be the independent variable and f the unknown function. Write the same equation with parameters k and c.",
      "choices": null,
      "correct": null,
      "hint": "Replace the old dependent variable everywhere, including inside the parentheses.",
      "discovery": "df/dx = k f(x)(c − f(x)). The shorter form f′ = kf(c − f) is equally valid. Here f′ means df/dx, and x plays the role that t played before.",
      "kind": "write"
    },
    {
      "chapter": "Reading the equation",
      "topic": "Find the vector field",
      "question": "In the general form ẋ = F(t,x), what is F for this equation?",
      "choices": [
        "kx(t)(c − t)",
        "kx(c − x)",
        "kc − 2kx"
      ],
      "correct": 1,
      "hint": "Treat t and x as independent inputs.",
      "discovery": "F(t,x) = kx(c − x) is independent of t. The equation is autonomous. We will also write F(x). The last option is the derivative of F with respect to x.",
      "kind": "one"
    },
    {
      "chapter": "Reading the equation",
      "topic": "A slope at one instant",
      "question": "Suppose x(0) = c/2. What is ẋ(0)?",
      "choices": [
        "kc/2",
        "kc²/2",
        "kc²/4"
      ],
      "correct": 2,
      "hint": "Evaluate both factors at c/2.",
      "discovery": "At x = c/2 both factors are c/2, so ẋ(0) = kc²/4 > 0.",
      "kind": "one"
    },
    {
      "chapter": "Reading the equation",
      "topic": "How far can a slope take us?",
      "question": "Using only x(0) = c/2 and ẋ(0) = kc²/4, what can you claim about x(0.001) and x(1)? Could the graph go above c and come back? Record a prediction and distinguish it from a proof.",
      "choices": null,
      "correct": null,
      "hint": "Would two different differentiable functions with the same tangent at zero have to agree at either specified time?",
      "discovery": "The initial derivative alone gives x(h) = c/2 + (kc²/4)h + o(h), so x(h) > c/2 for all sufficiently small h > 0. But how small is “sufficiently small”? The initial slope alone doesn’t tell us whether this holds at t = 0.001 or t = 1.\n\nCould the solution rise above c and then come back down? It can’t. Can you already see why from the equation? Think about the sign of ẋ whenever x > c. In class, we’ll explore this question in a much more general setting.",
      "kind": "write",
      "key": "prediction"
    },
    {
      "chapter": "Building a phase line",
      "topic": "Above and below capacity",
      "question": "Think of x ≥ 0 as a population competing for resources. The carrying capacity is c. What happens instantaneously for 0 < x < c and for x > c, respectively?",
      "choices": [
        "Decrease, then increase",
        "Increase in both cases",
        "Increase below c, decrease above c"
      ],
      "correct": 2,
      "hint": "For positive x, the sign of ẋ is the sign of c − x.",
      "discovery": "For 0 < x < c the velocity is positive. For x > c it is negative. At x = 0 the population stays zero. These signs describe the velocity at a given state.",
      "kind": "one"
    },
    {
      "chapter": "Building a phase line",
      "topic": "Locate the equilibria",
      "question": "For which values of x is ẋ zero?",
      "choices": [
        "0 and c",
        "Only c",
        "0 and c/2"
      ],
      "correct": 0,
      "hint": "Which of the two factors can vanish?",
      "discovery": "An equilibrium is a state at which the autonomous vector field vanishes. Here the two equilibria are 0 and c.",
      "kind": "one"
    },
    {
      "chapter": "Building a phase line",
      "topic": "Place the equilibria",
      "question": "Mark both equilibria on the state axis. The ticks are spaced c/2 apart. Select a tick again to clear it.",
      "choices": null,
      "correct": null,
      "hint": "Count half-steps from −c/2.",
      "discovery": "The two zeros are two ticks apart. They separate the regions where the direction of motion must be determined.",
      "kind": "place"
    },
    {
      "chapter": "Building a phase line",
      "topic": "Add the arrows",
      "question": "Keep the two points you placed. Extend the mathematical model to negative x for this step. Tap each question mark to set an arrow. Tap again to reverse it. Show the direction of motion as time increases.",
      "choices": null,
      "correct": null,
      "hint": "At x < 0, the factor c − x is positive while x is negative.",
      "discovery": "From left to right the signs are −, +, −. The arrows point away from 0 and toward c. Negative values are outside the population interpretation.",
      "kind": "arrows"
    },
    {
      "chapter": "Building a phase line",
      "topic": "Can an arrow reverse?",
      "question": "Can the arrows point in opposite directions at two states in the same interval with no equilibrium between them?",
      "choices": [
        "Yes, if the slope of F changes sign.",
        "No, because F is continuous and would have to vanish in between.",
        "No, because F is strictly monotone on each interval."
      ],
      "correct": 1,
      "hint": "Which theorem concerns opposite signs of a continuous function?",
      "discovery": "The intermediate value theorem applied to F forces a zero between opposite signs. F need not be monotone. In fact F turns at c/2 without changing sign.",
      "kind": "one",
      "line": true
    },
    {
      "chapter": "Building a phase line",
      "topic": "Two exact solutions",
      "question": "Write two different solutions defined for all real t, without integrating.",
      "choices": null,
      "correct": null,
      "hint": "Which horizontal graphs have the required derivative everywhere?",
      "discovery": "x(t) ≡ 0 and x(t) ≡ c. For each, both sides of the equation vanish for all t.",
      "kind": "write",
      "line": true
    },
    {
      "chapter": "From arrows to solutions",
      "topic": "Increasing solutions",
      "question": "For exactly which initial values x₀ = x(0) is the solution strictly increasing on its maximal interval? Consider all real x₀.",
      "choices": [
        "x₀ < c",
        "0 ≤ x₀ ≤ c",
        "0 < x₀ < c"
      ],
      "correct": 2,
      "hint": "The endpoints themselves give constant solutions.",
      "discovery": "The velocity is positive in (0,c). Uniqueness prevents a nonconstant trajectory from meeting either endpoint.",
      "kind": "one",
      "line": true
    },
    {
      "chapter": "From arrows to solutions",
      "topic": "Decreasing solutions",
      "question": "Which initial values give strictly decreasing solutions on their maximal intervals? Select every such region.",
      "choices": [
        "x₀ < 0",
        "x₀ = 0",
        "0 < x₀ < c",
        "x₀ = c",
        "x₀ > c"
      ],
      "correct": [
        0,
        4
      ],
      "hint": "Use the entire mathematical phase line, including the part outside the population model.",
      "discovery": "Both x₀ < 0 and x₀ > c give decreasing solutions. In the nonnegative model only x₀ > c qualifies. A maximal interval need not extend to all future times.",
      "kind": "many",
      "line": true
    },
    {
      "chapter": "From arrows to solutions",
      "topic": "Can a trajectory turn around?",
      "question": "Explain why a solution cannot switch from increasing to decreasing or vice versa. Why can it not reach an equilibrium at a finite time and then move away?",
      "choices": null,
      "correct": null,
      "hint": "Contrast a change of sign in the field with a trajectory meeting a constant solution. Which theorem rules out the meeting?",
      "discovery": "A turn would require ẋ = 0, hence a meeting with a constant solution. Since F is continuously differentiable, local uniqueness holds both forward and backward at the meeting time. The two solutions must coincide throughout their common interval. A nonconstant solution can never reach an equilibrium in finite time.",
      "kind": "write",
      "line": true,
      "theory": "unique"
    },
    {
      "chapter": "From arrows to solutions",
      "topic": "Close to equilibrium",
      "question": "Start just above zero, then try starting just below and just above c. Which description fits all three experiments?",
      "choices": [
        "Both equilibria attract nearby solutions.",
        "Small positive states move away from 0. On either side of c, nearby states move toward c.",
        "States on both sides of c move to the right."
      ],
      "correct": 1,
      "hint": "Watch the direction of motion, then compare the distance to each equilibrium.",
      "discovery": "Zero is unstable. A small positive state eventually leaves a fixed neighborhood of zero. The equilibrium c is asymptotically stable. Nearby states stay close and converge to c. The next steps justify convergence beyond the numerical picture.",
      "kind": "sim"
    },
    {
      "chapter": "From arrows to solutions",
      "topic": "Normalize the equation",
      "question": "Set u = x/c. Which new time variable τ gives du/dτ = u(1 − u)?",
      "choices": [
        "τ = kt/c",
        "τ = kct",
        "τ = t/(kc)"
      ],
      "correct": 1,
      "hint": "First compute du/dt, then divide by dτ/dt.",
      "discovery": "Putting x = cu gives c du/dt = kc²u(1 − u). Since τ = kct, du/dτ = u(1 − u). From here we rename u and τ as x and t. The equilibria become 0 and 1.",
      "kind": "one"
    },
    {
      "chapter": "Why the limit is 1",
      "topic": "Predict the future",
      "question": "We now use ẋ = x(1 − x). Starting from x(0) = 1.4, what do you expect?",
      "choices": [
        "It crosses 1 and turns back.",
        "It decreases to 1 and stays above it at every finite time.",
        "It reaches 1 in finite time and stays there."
      ],
      "correct": 1,
      "hint": "Compare with the equilibrium solution x ≡ 1.",
      "discovery": "This is the correct prediction. We still need to justify the lower bound, existence for all future times, and the value of the limit.",
      "kind": "one",
      "line": true,
      "normalized": true
    },
    {
      "chapter": "Why the limit is 1",
      "topic": "What needs proof?",
      "question": "Which statements together justify the prediction? Select all the valid steps.",
      "choices": [
        "Uniqueness prevents crossing or even touching x = 1.",
        "The negative initial derivative alone guarantees decrease for all future times.",
        "While x > 1, the field is negative, so x decreases.",
        "Confinement to [1, 1.4] allows continuation to every t ≥ 0.",
        "A decreasing function bounded below by 1 automatically tends to 1.",
        "Monotonicity and the lower bound give a limit L ≥ 1."
      ],
      "correct": [
        0,
        2,
        3,
        5
      ],
      "hint": "A lower bound need not be the greatest lower bound. Also distinguish staying bounded from being defined globally.",
      "discovery": "Uniqueness and the sign give 1 < x(t) ≤ 1.4. The continuation theorem excludes a finite forward endpoint. Bounded monotone convergence gives a limit L ≥ 1. We still have to rule out L > 1.",
      "kind": "many",
      "theory": "continue",
      "normalized": true
    },
    {
      "chapter": "Why the limit is 1",
      "topic": "Rule out a larger limit",
      "question": "Suppose L > 1. What is the missing argument?",
      "choices": [
        "A convergent differentiable function always has derivative tending to zero.",
        "By continuity, ẋ → L(1 − L) < 0. Eventually ẋ ≤ −δ for some δ > 0, contradicting the lower bound.",
        "A decreasing solution must attain its infimum."
      ],
      "correct": 1,
      "hint": "Use the differential equation to obtain a limit for the derivative. What happens if the slope stays uniformly negative?",
      "discovery": "If ẋ ≤ −δ for t ≥ T, then x(t) ≤ x(T) − δ(t − T), impossible for x(t) > 1. Thus L = 1. Convergence alone does not force the derivative to tend to zero. For example sin(t²)/t tends to zero as t → ∞, while its derivative oscillates.",
      "kind": "one",
      "theory": "limit",
      "normalized": true
    },
    {
      "chapter": "Why the limit is 1",
      "topic": "Revisit your prediction",
      "question": "Return to the original k,c > 0 and x(0) = c/2. What can you now prove about x(0.001), x(1) and the limit? Extend your reasoning to every positive initial value.",
      "choices": null,
      "correct": null,
      "hint": "Below c, use an upper bound and rule out a positive limit strictly less than c.",
      "discovery": "For 0 < x₀ < c the solution increases and stays below c by uniqueness. Boundedness gives forward continuation. Its limit is positive and must be a zero of F, hence c. Thus c/2 < x(0.001) < x(1) < c. Above c the decreasing argument applies after scaling. At c the solution is constant. Every positive initial state converges to c.",
      "kind": "write",
      "key": "revisit",
      "theory": "limit",
      "general": true
    },
    {
      "chapter": "Sketching the family",
      "topic": "Where is growth fastest?",
      "question": "In normalized coordinates, start at x₀ = 0.1. At which height is the graph steepest?",
      "choices": [
        "x = 1/2",
        "x = 1",
        "x = 0.1"
      ],
      "correct": 0,
      "hint": "Complete the square in x − x².",
      "discovery": "ẋ = 1/4 − (x − 1/2)². The maximum slope is 1/4. Since ẍ = (1 − 2x)ẋ, the increasing graph changes from convex to concave at x = 1/2.",
      "kind": "one",
      "normalized": true
    },
    {
      "chapter": "Sketching the family",
      "topic": "Sketch by hand",
      "question": "Draw the two forward trajectories through the marked points at heights 0.1 and 1.4. Use the equilibrium lines as guides. Then compare your sketch with the exact curves.",
      "choices": null,
      "correct": null,
      "hint": "The lower curve starts gently, steepens, then flattens. The upper one decreases and is convex.",
      "discovery": "The lower graph has an inflection at x = 1/2. The upper graph is convex throughout. Neither intersects an equilibrium line. Both approach 1 asymptotically.",
      "kind": "draw",
      "normalized": true
    },
    {
      "chapter": "Sketching the family",
      "topic": "Do the curves fill the plane?",
      "question": "Consider all maximal solution graphs with arbitrary initial time, including negative states. How many pass through a given point (t₀,x₀)?",
      "choices": [
        "None if x₀ < 0",
        "Exactly one, although its time interval may be finite in one direction.",
        "Exactly one, always defined for every real time."
      ],
      "correct": 1,
      "hint": "Local existence and uniqueness are different from global existence.",
      "discovery": "Local existence gives a graph through each point, and uniqueness gives a unique maximal extension. Distinct maximal graphs do not intersect. Taking every initial time matters because some graphs do not reach t = 0.",
      "kind": "one",
      "theory": "unique",
      "normalized": true
    },
    {
      "chapter": "Solving exactly",
      "topic": "Separate variables",
      "question": "Before dividing by x(1 − x), which solutions must we record separately?",
      "choices": [
        "Only x ≡ 0",
        "Only x ≡ 1",
        "Both x ≡ 0 and x ≡ 1"
      ],
      "correct": 2,
      "hint": "Division discards the zeros of the denominator.",
      "discovery": "The two equilibrium solutions must be retained. Every other solution stays away from 0 and 1 on its interval, so division is legitimate.",
      "kind": "one",
      "normalized": true
    },
    {
      "chapter": "Solving exactly",
      "topic": "Integrate on every interval",
      "question": "Which antiderivative works on each interval separated by 0 and 1?",
      "choices": [
        "ln|x| + ln|1 − x|",
        "ln|x| − ln|1 − x|",
        "ln(x/(1 − x)) on all three intervals"
      ],
      "correct": 1,
      "hint": "Use 1/[x(1 − x)] = 1/x + 1/(1 − x).",
      "discovery": "Separation gives dx/[x(1 − x)] = dt. Integrating gives ln|x/(1 − x)| = t + C. Absolute values are essential outside (0,1).",
      "kind": "one",
      "normalized": true
    },
    {
      "chapter": "Solving exactly",
      "topic": "Recover the initial value",
      "question": "If x(0) = a, which expression solves the normalized problem on the interval containing zero?",
      "choices": [
        "a eᵗ/(1 − a + a eᵗ)",
        "eᵗ/(1 + eᵗ) for every a",
        "a eᵗ/(1 + a eᵗ)"
      ],
      "correct": 0,
      "hint": "First set t = 0 in each candidate. The ratio x/(1 − x) keeps its sign.",
      "discovery": "For a ≠ 0,1 subtract the logarithmic identity at t = 0. The ratio keeps its sign, so x/(1 − x) = [a/(1 − a)]eᵗ. Multiplying out gives x(1 − a + a eᵗ) = a eᵗ. Thus x(t) = a eᵗ/(1 − a + a eᵗ). This also gives the two constant solutions. For a = 1/2 it reduces to eᵗ/(1 + eᵗ). Undoing the scaling gives x(t) = c x₀/[x₀ + (c − x₀) exp(−kct)].",
      "kind": "one",
      "formula": true,
      "normalized": true
    },
    {
      "chapter": "Solving exactly",
      "topic": "Where does the solution end?",
      "question": "For normalized initial value a < 0, what happens in forward time?",
      "choices": [
        "The graph approaches 0 from below.",
        "It tends to −∞ only as t → ∞.",
        "It tends to −∞ at T = ln(1 − 1/a)."
      ],
      "correct": 2,
      "hint": "Find the first zero of 1 − a + a eᵗ.",
      "discovery": "For a < 0 the maximal interval is (−∞, T), with T = ln(1 − 1/a) > 0. For a > 1 the same expression gives T < 0 and the interval is (T, ∞). For 0 ≤ a ≤ 1 solutions exist on the whole real line.",
      "kind": "one",
      "normalized": true
    },
    {
      "chapter": "Finding logistic growth",
      "topic": "Competing for resources",
      "question": "An idealized population has per-capita growth rate r − bx, where r,b > 0. What are k and c in ẋ = kx(c − x)?",
      "choices": [
        "k = r and c = b",
        "k = b and c = r/b",
        "k = b/r and c = r"
      ],
      "correct": 1,
      "hint": "Multiply the per-capita rate by the population size.",
      "discovery": "ẋ = x(r − bx) = bx(r/b − x). Thus the carrying capacity is r/b and k = b.",
      "kind": "one"
    },
    {
      "chapter": "Finding logistic growth",
      "topic": "A rumor in a town",
      "question": "In a town of N people, x have heard a rumor. In a continuous approximation, random encounters transmit it from someone who knows to someone who does not. Which rate fits?",
      "choices": [
        "kx(N − x)",
        "kx²",
        "k(N − x)"
      ],
      "correct": 0,
      "hint": "Count possible pairs with one person of each kind.",
      "discovery": "There are x informed people and N − x uninformed people. The number of mixed pairs is x(N − x). The encounter and transmission rates are absorbed into k.",
      "kind": "one"
    },
    {
      "chapter": "Finding logistic growth",
      "topic": "Peak transmission",
      "question": "Starting with fewer than half informed but at least one, when does the number informed grow fastest?",
      "choices": [
        "When x = N",
        "When x = N/2",
        "At the start"
      ],
      "correct": 1,
      "hint": "Find the vertex of the quadratic in x.",
      "discovery": "The maximum rate is kN²/4 at x = N/2. If initially more than half already know, the largest future rate is the initial one.",
      "kind": "one"
    },
    {
      "chapter": "Finding logistic growth",
      "topic": "Two exponential populations",
      "question": "Let A,B > 0 satisfy Ȧ = aA and Ḃ = bB with a > b > 0. Put x = A/(A + B). Which derivative follows from the quotient rule?",
      "choices": [
        "(a − b)x",
        "(a + b)x(1 − x)",
        "(a − b)x(1 − x)"
      ],
      "correct": 2,
      "hint": "Factor AB from the numerator after cancellation.",
      "discovery": "ẋ = [aA(A + B) − A(aA + bB)]/(A + B)² = (a − b)AB/(A + B)² = (a − b)x(1 − x). The share of A approaches 1.",
      "kind": "one"
    },
    {
      "chapter": "Finding logistic growth",
      "topic": "The other share",
      "question": "Let y = B/(A + B). Which equation describes its evolution?",
      "choices": [
        "ẏ = (b − a)y(1 − y)",
        "ẏ = (a − b)y(1 − y)",
        "ẏ = b y"
      ],
      "correct": 0,
      "hint": "Use y = 1 − x.",
      "discovery": "Since ẏ = −ẋ, we have ẏ = (b − a)y(1 − y). The share tends to zero even though B grows exponentially. The sign is reversed relative to our positive-k convention.",
      "kind": "one"
    },
    {
      "chapter": "Finding logistic growth",
      "topic": "Where did competition enter?",
      "question": "Neither population limits the other. Why does an equation associated with competition for resources appear? What is bounded, and what is free to grow?",
      "choices": null,
      "correct": null,
      "hint": "Compare A and B with their shares. What must the shares add up to?",
      "discovery": "The absolute populations can both grow without bound. Their shares sum to one, so a gain in one share means an equal loss in the other. The logistic factor comes from dividing by a growing total. Observing a logistic curve alone does not identify its mechanism.",
      "kind": "write"
    }
  ]
};

// The garden and the offline editor both load this lesson as a classic script.
// Keep the installer with the data so the existing site needs only one replacement.
function installLogistic(){
 const lesson=lessons.logistic, qs=lesson.steps, length=qs.length;
 const get=s=>document.getElementById(s);
 if(get('form') && get('lesson')){
   // Extend the original offline editor. Retain custom question types on export.
   const original=render;
   render=function(){
     original();
     if(selector.value!=='logistic')return;
     document.querySelectorAll('#fields article').forEach((card,i)=>{
       const q=current().steps[i];
       const note=card.querySelector('p');
       if(note)note.textContent=({place:'Place the equilibria',arrows:'Arrows on the phase line',draw:'Hand sketch',write:'Open response'})[q.kind]||'Open response';
       if(q.choices){
         const labels=Array.from(card.querySelectorAll('label'));
         q.choices.forEach((_,j)=>{labels[j+2].firstChild.nodeValue='Answer '+String.fromCharCode(65+j)});
         if(q.kind==='many'){
           card.querySelector('select').parentElement.remove();
           const group=document.createElement('div');group.textContent='Correct choices';
           q.choices.forEach((_,j)=>{
             const l=document.createElement('label'),c=document.createElement('input');l.style='display:inline-flex;gap:6px;margin:8px';
             c.type='checkbox';c.checked=q.correct.includes(j);
             c.onchange=()=>{q.correct=Array.from(group.querySelectorAll('input')).flatMap((e,k)=>e.checked?[k]:[]);changed()};
             l.append(c,String.fromCharCode(65+j));group.append(l)
           });card.append(group)
         }
       }
     })
   };
   selector.onchange=render;render();
   const submit=get('form').onsubmit;
   get('form').onsubmit=async function(e){
     if(selector.value!=='logistic')return submit.call(this,e);
     e.preventDefault();
     const d=current();
     if(d.steps.some(q=>q.kind==='many'&&!q.correct.length)){statusBox.textContent='Choose at least one correct option in each multiple-selection question.';return}
     const content='lessons.logistic = '+JSON.stringify(d,null,2)+';\n\n'+installLogistic.toString()+'\nwindow.addEventListener("DOMContentLoaded",installLogistic);\n';
     const name='logistic.js',blob=new Blob([content],{type:'text/javascript;charset=utf-8'});
     function download(){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);statusBox.textContent='Replace logistic.js in your garden folder with the downloaded copy.'}
     try{
       if(location.protocol==='file:'&&window.showSaveFilePicker){
         const h=await window.showSaveFilePicker({suggestedName:name});
         if(h.name!==name){statusBox.textContent='Choose logistic.js. No file was changed.';return}
         const w=await h.createWritable();await w.write(blob);await w.close();statusBox.textContent='Saved logistic.js.'
       }else download()
     }catch(err){if(err.name==='AbortError')return;download()}
     dirty.delete('logistic')
   };
   return
 }
 const css=document.createElement('style');
 css.textContent=`
 .lg{font-size:16px;line-height:1.55;min-width:0}.lg h2{font-size:clamp(27px,3vw,37px)}
 .lg .choice{padding:10px 13px;margin:8px 0;line-height:1.4}
 .lg .choice.selected .letter{background:#2a6246}.lg .choice:disabled{cursor:default}
 .lg .tools,.branch{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between}
 .lg .tools{font-size:13px;margin-bottom:16px;color:#516951}.lg .tools button,.lg summary,.lg .plain{font-weight:600;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
 .lg textarea{width:100%;border:1px solid #a5b7a5;border-radius:10px;padding:14px;min-height:130px;font:inherit;color:inherit;background:#fff}
 .lg details,.lg .box{margin:15px 0;padding:13px 16px;border:1px solid #d6dfcc;border-radius:12px;background:#f7f8ef}
 .lg .formula{font:italic 22px/1.6 Georgia,serif;overflow-wrap:anywhere}.lg .box p:last-child{margin-bottom:0}
 .axis{display:grid;grid-template-columns:repeat(7,1fr);align-items:center;margin:8px 0 12px;position:relative;padding:5px 0 28px;background:linear-gradient(#51715d,#51715d) center 27px/100% 2px no-repeat}
 .axis button,.axis span{height:46px;justify-self:center;display:grid;place-items:center;font-size:23px;width:100%;position:relative}
 .axis button:hover,.axis button:focus-visible{background:#ebefde;border-radius:8px}
 .axis i{background:#21563d;display:block;width:3px;height:16px}
 .axis .point i{border-radius:50%;width:16px;height:16px;background:#bd502a;border:2px solid #fff;box-shadow:0 0 0 1px #bd502a}
 .axis small{position:absolute;top:44px;font:16px Georgia,serif;white-space:nowrap}
 .axis b{background:#f7f8ef;line-height:1.2;min-width:29px;text-align:center;border-radius:6px}
 .lg .feedback{overflow-wrap:anywhere}.lg .feedback p{margin:7px 0}.lg .feedback:focus{outline:none}
 .lg .branch button{text-align:left;font-size:15px;padding:7px 3px;width:100%}.lg .branch button:disabled{opacity:.6;cursor:default}
 .lg .branch button.current{font-weight:700;color:#943d20}
 .lg .pad{position:relative}.lg .pad svg,.lg canvas,.lg .sim svg{display:block;width:100%;height:auto}.lg canvas{position:absolute;inset:0;touch-action:none;cursor:crosshair}
 .lg .sim label{display:flex;align-items:center;font-size:14px;gap:10px;margin:8px 0}.lg .sim input{flex:1;min-width:50px}.lg output{font-variant-numeric:tabular-nums}.lg .secondary{border:1px solid #95ad9b;padding:7px 14px;border-radius:22px;font-size:14px}
 .lg .proof{border-left:3px solid #68895d;padding:6px 12px;margin:14px 0;line-height:1.7}
 .lg .math{font:21px/1.35 Georgia,serif}.lg .actions{gap:12px}.lg .muted{font-size:14px}
 .lg .switch{display:flex;align-items:flex-start;gap:9px;margin:12px 0}.lg .switch input{margin-top:6px}
 .lg .choice[aria-pressed=true] .letter{background:#23563e;color:white}
 .lg .choice[aria-pressed=true]{border-color:#23563e}
 .lg .axis button:disabled{color:#203f33;cursor:default}
 .lg .box fieldset{padding:0;border:0;margin:0;min-width:0}
 .logside .bar{gap:2px}.logside .bar span{min-width:0}.logside .eq{line-height:1.3}.logside .muted{font-size:13px}
 @media(max-width:760px){.lg .box{padding:10px}.lg .axis small{font-size:14px}.lg .math{font-size:18px}.lg .actions{margin-top:16px}.logside .eq{font-size:19px}.lg .tools{gap:5px}}
 `;
 document.head.append(css);
 const baseOpen=openSeed,baseSide=side,baseNotes=notes,basePlant=plant;
 const storeKey='odeGardenLogisticTree1';
 let state={written:{},marks:[],directions:[]},idx=0,review=false,chosen=[],q,compared=false,teacher=false;
 try{
   const old=practice?null:JSON.parse(localStorage.getItem(storeKey));
   if(old)state=old;
   else if(progress[0]>0){state.previousLessonCount=progress[0];progress[0]=0;persistAfterInstall()}
 }catch{}
 function persistAfterInstall(){if(!practice){localStorage.setItem(storeKey,JSON.stringify(state));save()}}
 const persist=()=>{if(!practice&&!teacher)try{localStorage.setItem(storeKey,JSON.stringify(state))}catch{}};
 const fmt=t=>safe(String(t)).replaceAll('\n','<br>');
 const T=(name,fn)=>{const b=get(name);if(b)b.onclick=fn};
 const letter=j=>String.fromCharCode(65+j);
 const cap=()=>qs[idx]?.normalized?'1':'c';
 const chapter=i=>qs[i].chapter||'More practice';
 const chapters=()=>[...new Set(qs.map((_,i)=>chapter(i)))];
 const model=()=>cap()==='c'?'ẋ = kx(c − x)':'ẋ = x(1 − x)';
 const theories={
 unique:['Existence and uniqueness','For a continuous field locally Lipschitz in x, each initial condition has a unique local solution, both forward and backward in time. Here ∂F/∂x = k(c − 2x) is continuous. Local solutions patch to a unique maximal solution.'],
 continue:['Continuation','For a smooth field on the whole plane, a solution confined to a compact state interval cannot have a finite forward endpoint. Indeed, its derivative stays bounded up to that time. The state therefore has a finite limit there, and local existence at the endpoint extends the solution.'],
 limit:['Limits of autonomous solutions','If a solution exists for all future times, x(t) → L and F is continuous, then F(L) = 0. Otherwise the velocity eventually has one sign and magnitude bounded away from zero. Integration contradicts convergence.']
 };
 function theory(key){return key?'<details><summary>'+theories[key][0]+'</summary><p>'+theories[key][1]+'</p></details>':''}
 plant=function(i,n){
   if(i!==0||n<1||n>=length)return basePlant(i,n);
   const r=n/length,h=38+115*r,scale=.52+.55*r;
   return svg('0 0 250 240','<ellipse cx="125" cy="216" rx="88" ry="9" fill="#87663b" opacity=".12"/><path fill="#866044" d="M48 215Q119 172 202 215Z"/>'+stem(125,201,h,-4,0,scale,r<.15?1:r<.66?2:3)+(r>.35?stem(117,204,25+(r-.35)*102,-42,0,scale*.65,r>.8?3:2):'')+(r>.57?stem(135,205,23+(r-.57)*145,44,0,scale*.66,r>.9?3:2):''),'grow')
 };
 side=function(){
   if(id!==0)return baseSide();
   const n=Math.max(0,progress[0]);
   return '<aside class="panel plant logside" style="'+theme(0)+'"><h3>'+fmt(lesson.title)+'</h3><div class="eq">'+(idx===length?'ẋ = kx(c − x)':model())+'</div><small>'+(idx===length||cap()==='c'?'k > 0, c > 0':'Normalized · k = c = 1')+'</small>'+plant(0,n)+'<b>'+['Seed','Sprout','Leaves','Bud','In bloom'][stage(0,n)]+'</b><div class="bar">'+rep(length,j=>'<span class="'+(j<n?'done':'')+'"></span>')+'</div><small>'+n+' of '+length+' discoveries</small></aside>'
 };
 notes=function(){
   baseNotes();
   const article=document.querySelector('.notes article');
   article.querySelectorAll('.note').forEach((node,i)=>{
     const written=state.written[qs[i].key||i];
     if(written)node.insertAdjacentHTML('beforeend','<div class="feedback"><b>Your response</b>'+fmt(written)+'</div>');
     if(qs[i].theory)node.insertAdjacentHTML('beforeend',theory(qs[i].theory))
   });
   if(progress[0]>=0)article.insertAdjacentHTML('beforeend','<button class="link" style="margin-top:14px" id="reviewMap">Review stages</button>');
   T('reviewMap',()=>{id=0;map()})
 };
 openSeed=function(i){
   if(i!==0)return baseOpen(i);
   id=0;if(progress[0]<0){progress[0]=0;save();persist()}
   page(progress[0])
 };
 function map(){
   layout('<div class="lg"><div class="eyebrow">Logistic growth</div><h2>Question tree</h2><p class="muted">'+(teacher?'Practice mode · Try any stage without saving progress.':'Revisit a discovery or continue from your current stage.')+'</p>'+chapters().map((ch,j)=>{
     const group=qs.map((_,i)=>i).filter(i=>chapter(i)===ch);
     return '<details '+(teacher||group.includes(idx)||group.includes(progress[0])?'open':'')+'><summary>'+(j+1)+' · '+fmt(ch)+' &nbsp; '+group.filter(i=>i<progress[0]).length+'/'+group.length+'</summary><div class="branch">'+group.map(i=>'<button data-jump="'+i+'" class="'+(i===progress[0]?'current':'')+'" '+(i>progress[0]&&!teacher?'disabled':'')+'>'+(i<progress[0]?'✓ ':'')+(i+1)+'. '+fmt(qs[i].topic)+'</button>').join('')+'</div></details>'
   }).join('')+'<button class="primary" id="resumeTree">'+(progress[0]===length?'Explore the garden':'Continue lesson')+go+'</button></div>');
   document.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>page(+b.dataset.jump));T('resumeTree',()=>page(progress[0]))
 }
 function axis(what){
   const c=cap(),place=what==='place',edit=what==='arrows',labels=['−'+c,'−'+c+'/2','0',c+'/2',c,'3'+c+'/2','2'+c];
   if(c==='1')labels.splice(0,7,'−1','−1/2','0','1/2','1','3/2','2');
   const marks=place?state.marks:(state.marks.length===2&&state.marks.includes(2)&&state.marks.includes(4)?state.marks:[2,4]);
   const dirs=edit?state.directions:['←','→','←'];
   return '<div class="box"><small>Phase line · x</small><div class="axis">'+rep(7,j=>{
     const point=marks.includes(j);
     if(place)return '<button data-tick="'+j+'" class="'+(point?'point':'')+'" aria-label="Mark '+labels[j]+'" aria-pressed="'+point+'"><i></i><small>'+labels[j]+'</small></button>';
     if(point)return '<span class="point"><i></i><small>'+labels[j]+'</small></span>';
     if(j%2===0)return '<span></span>';
     const a=(j-1)/2,v=dirs[a]||'?';
     return edit?'<button data-dir="'+a+'" aria-label="'+['Left','Middle','Right'][a]+' interval, '+v+'"><b>'+v+'</b></button>':'<span><b>'+v+'</b></span>'
   })+'</div></div>'
 }
 function axisEvents(){
   document.querySelectorAll('[data-tick]').forEach(b=>b.onclick=()=>{
     const j=+b.dataset.tick;
     state.marks=state.marks.includes(j)?state.marks.filter(p=>p!==j):[...state.marks,j];
     refreshAxis(b)
   });
   document.querySelectorAll('[data-dir]').forEach(b=>b.onclick=()=>{
     const j=+b.dataset.dir;state.directions[j]=state.directions[j]==='→'?'←':'→';refreshAxis(b)
   })
 }
 function refreshAxis(b){
   const which=b.dataset.tick!==undefined?'tick':'dir',j=b.dataset[which];
   get('interactive').innerHTML=axis(q.kind);axisEvents();document.querySelector('[data-'+which+'="'+j+'"]').focus();resetCheck();persist()
 }
 function key(){return q.key||idx}
 function page(i){
   drawn=false;idx=i;if(i===length)return finish();
   q=qs[i];review=i<progress[0];chosen=[];compared=false;
   if(q.kind==='place'&&review)state.marks=[2,4];
   if(q.kind==='arrows'&&review)state.directions=['←','→','←'];
   const ch=chapter(i);
   const prompt='<div class="tools"><button id="tree">☷ &nbsp; Question tree</button><span>'+(teacher?'Practice · ':'')+(review?'Review · ':'')+'Stage '+(i+1)+' of '+length+'</span></div><div class="eyebrow">'+fmt(ch)+'</div><h2>'+fmt(q.topic)+'</h2><p>'+fmt(q.question)+'</p>';
   let extra=(q.key==='revisit'&&state.written.prediction?'<div class="box"><b>Your earlier prediction</b><p>'+fmt(state.written.prediction)+'</p></div>':'')+(q.line?axis('fixed'):'')+(q.kind==='sim'?simulator():'')+(q.kind==='draw'?drawing():'');
   let body=q.choices?q.choices.map((v,j)=>'<button data-opt="'+j+'" class="choice" aria-pressed="false"><span class="letter">'+letter(j)+'</span><span class="'+(i===0?'math':'')+'">'+fmt(v)+'</span></button>').join(''):q.kind==='place'||q.kind==='arrows'?axis(q.kind):'<label for="response" class="muted">'+(q.kind==='draw'?'Describe your sketch or draw directly above.':'Write your reasoning. You will compare it with a worked answer.')+'</label><textarea id="response" placeholder="Your reasoning…">'+fmt(state.written[key()]||'')+'</textarea>';
   layout('<div class="lg">'+prompt+extra+'<div id="interactive">'+body+'</div><div id="message" role="status" tabindex="-1"></div><div class="row actions"><button class="plain" id="hint">Show hint</button><button class="primary" id="verify">'+(q.kind==='write'||q.kind==='draw'?'Compare answer':'Check answer')+go+'</button></div><div class="tools" style="margin-top:22px">'+(i?'<button id="prev">← Previous stage</button>':'<span></span>')+((review||teacher)?'<button id="returnStage">Return to current stage</button>':'')+'</div></div>');
   T('tree',map);T('prev',()=>page(i-1));T('returnStage',()=>page(progress[0]));T('hint',()=>message(fmt(q.hint),true));T('verify',verify);
   document.querySelectorAll('[data-opt]').forEach(b=>b.onclick=()=>{
     const j=+b.dataset.opt;
     chosen=q.kind==='many'?(chosen.includes(j)?chosen.filter(k=>k!==j):[...chosen,j]):[j];
     document.querySelectorAll('[data-opt]').forEach((btn,k)=>{btn.classList.toggle('selected',chosen.includes(k));btn.setAttribute('aria-pressed',chosen.includes(k))});resetCheck()
   });
   if(get('response'))get('response').oninput=()=>{state.written[key()]=get('response').value;persist();resetCheck()};
   if(q.kind==='sim')runSim();if(q.kind==='draw')runDrawing();axisEvents();resetCheck()
 }
 function resetCheck(){
   get('message').innerHTML='';compared=false;
   get('verify').disabled=q.choices?!chosen.length:q.kind==='place'?!state.marks.length:q.kind==='arrows'?![0,1,2].every(j=>state.directions[j]):!get('response').value.trim()&&!drawn;
 }
 function message(html,hint=false){
   const m=get('message');m.innerHTML='<div class="feedback '+(hint?'hint':'')+'">'+html+'</div>';m.scrollIntoView({block:'nearest'})
 }
 function verify(){
   let valid=true;
   if(q.choices){
     const answer=Array.isArray(q.correct)?q.correct:[q.correct];
     valid=answer.length===chosen.length&&answer.every(j=>chosen.includes(j))
   }else if(q.kind==='place')valid=state.marks.length===2&&state.marks.includes(2)&&state.marks.includes(4);
   else if(q.kind==='arrows')valid=state.directions.join('')==='←→←';
   else{
     if(q.kind==='draw')reveal();
     message('<b>Compare your answer</b><p>'+fmt(q.discovery)+'</p>'+theory(q.theory)+'<label class="switch"><input type="checkbox" id="compared"><span>I compared my work with this explanation.</span></label>');
     get('verify').disabled=true;get('verify').textContent='Record reflection';get('hint').hidden=true;
     get('compared').onchange=()=>{compared=get('compared').checked;get('verify').disabled=!compared};
     get('verify').onclick=()=>{if(compared)complete(true)};
     get('response').oninput=()=>{state.written[key()]=get('response').value;persist()};
     return
   }
   if(!valid){message('<b>Try again. </b>'+fmt(q.hint),true);return}
   complete(false)
 }
 function complete(reflection){
   if(idx===progress[0]){progress[0]++;save();persist()}
   document.querySelector('aside').outerHTML=side();
   document.querySelectorAll('#interactive button,#interactive textarea').forEach(b=>b.disabled=true);
   message('<b>'+(reflection?'Reflection recorded.':review?'Reviewed.':'Correct!')+'</b><p>'+fmt(q.discovery)+'</p>'+theory(q.theory)+(q.formula?derivation():''));
   document.querySelector('.lg .actions').innerHTML='<button class="plain" id="mapEnd">Question tree</button><button class="primary" id="nextStage">'+(idx+1===length?'Explore the curves':chapter(idx+1)!==chapter(idx)?'Next chapter':'Next stage')+go+'</button>';
   T('mapEnd',map);T('nextStage',()=>page(idx+1));get('nextStage').focus({preventScroll:true});get('message').scrollIntoView({block:'nearest'})
 }
 function derivation(){return `<details open><summary>Separation of variables · full calculation</summary>
 <p>Write a = x(0). First keep x ≡ 0 and x ≡ 1. For a ≠ 0,1, uniqueness lets us divide on the entire interval of existence.</p>
 <div class="proof">dx/[x(1 − x)] = dt<br>1/[x(1 − x)] = 1/x + 1/(1 − x)<br>
 ln|x| − ln|1 − x| = t + C<br>
 ln|x/(1 − x)| − ln|a/(1 − a)| = t.</div>
 <p>The ratio cannot change sign on this interval. Exponentiating and restoring the sign gives</p>
 <div class="proof">x/(1 − x) = a eᵗ/(1 − a)<br>x(1 − a) = a eᵗ(1 − x)<br>
 x(t) = a eᵗ/(1 − a + a eᵗ).</div>
 <p>Take the connected interval containing zero where the denominator is nonzero. At a = 1/2 the familiar curve is x(t) = eᵗ/(1 + eᵗ).</p>
 <p>For the original variables use a = x₀/c, τ = kct and x = cu. Thus</p>
 <div class="proof">x(t) = c x₀ / [x₀ + (c − x₀) exp(−kct)].</div></details>`}
 const X=t=>46+425*t/6,Y=x=>246-136*x;
 const curve=(a,t,r=1)=>a===0?0:a/(a+(1-a)*Math.exp(-r*t));
 const linePath=(d,c='#d6decf',w=1)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>';
 const label=(x,y,t)=>'<text x="'+x+'" y="'+y+'" font-size="14" fill="#385544" text-anchor="middle">'+t+'</text>';
 const dot=(x,y,r=5)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#b64625" stroke="white" stroke-width="1.4"/>';
 function axes(c=1){
   return rep(7,i=>linePath('M'+X(i)+' 14V246')+label(X(i),267,i))+
   [0,.5,1,1.5].map(y=>linePath('M46 '+Y(y)+'H471',y===1?'#8b9566':'#d6decf',y===1?2:1)+label(21,Y(y)+5,+(y*c).toFixed(3))).join('')+
   linePath('M46 10V246H482','#42654a',1.5)+label(488,263,'t')+label(27,15,'x')
 }
 function trajectory(a,r=1,col='#256545'){
   return linePath(rep(301,i=>(i?'L':'M')+X(i/50)+' '+Y(curve(a,i/50,r))),col,2.8)
 }
 function simulator(){return `<div class="box sim">
 <b>Experiment with the initial state</b><p class="muted">Move time to follow the orange point on both graphs. The vertical axis rescales with c.</p>
 ${[['k','k',.1,2,.1,1],['c','c',.5,3,.5,1],['a','x₀ / c',0,1.6,.01,.1],['t','Time',0,6,.01,1]].map(([id,name,min,max,step,v])=>'<label>'+name+'<input type="range" id="lg'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'"><output id="out'+id+'"></output></label>').join('')}
 <div id="graph"></div><div id="reading" class="muted"></div>
 <div class="tools" style="margin:12px 0 0">${[.02,.95,1,1.05,1.4].map(v=>'<button data-start="'+v+'">'+v+'c</button>').join('')}</div></div>`}
 function runSim(){
   function refresh(){
     const [k,c,a,t]=['k','c','a','t'].map(j=>{const v=+get('lg'+j).value;get('out'+j).textContent=v.toFixed(2);return v});
     const u=curve(a,t,k*c),x=c*u;
     const axisY=34,xx=v=>46+250*v;
     const phase=linePath('M46 34H470','#42654a',1.5)+[0,1].map(v=>dot(xx(v),axisY,4)+label(xx(v),56,v?'c':'0')).join('')+linePath('M145 34h40l-10 -7m10 7l-10 7M410 34h-40l10 -7m-10 7l10 7','#32654b',2.6)+dot(xx(u),34,7);
     get('graph').innerHTML=svg('0 0 500 65',phase)+svg('0 0 500 280',axes(c)+trajectory(a,k*c)+linePath('M'+X(t)+' 246V'+Y(u),'#c07b53')+dot(X(t),Y(u),6));
     get('reading').textContent='x₀ = '+(c*a).toFixed(3)+'   ·   x(t) = '+x.toFixed(4)+'   ·   ẋ(t) = '+(k*x*(c-x)).toFixed(4)+'  (rounded)'
   }
   document.querySelectorAll('.sim input').forEach(e=>e.oninput=refresh);
   document.querySelectorAll('[data-start]').forEach(b=>b.onclick=()=>{get('lga').value=b.dataset.start;refresh()});refresh()
 }
 let drawn=false,reveal;
 function drawing(){
   return '<div class="box"><div class="pad">'+svg('0 0 500 280',axes()+dot(46,Y(.1))+dot(46,Y(1.4)))+'<canvas id="sketch" width="1000" height="560" aria-label="Draw the two solution curves, or give a description below"></canvas></div><div class="tools"><button id="clear">Clear sketch</button><span id="legend">Draw with a mouse or finger</span></div></div>'
 }
 function runDrawing(){
   const canvas=get('sketch'),ctx=canvas.getContext('2d');let down=false;
   const loc=e=>{const r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*1000/r.width,(e.clientY-r.top)*560/r.height]};
   ctx.strokeStyle='#b5522b';ctx.lineWidth=5;ctx.lineCap='round';ctx.lineJoin='round';
   canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);down=true;ctx.beginPath();ctx.moveTo(...loc(e))};
   canvas.onpointermove=e=>{if(!down)return;ctx.lineTo(...loc(e));ctx.stroke();drawn=true;resetCheck()};
   canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=()=>{down=false};
   T('clear',()=>{ctx.clearRect(0,0,1000,560);drawn=false;resetCheck()});
   reveal=()=>{canvas.style.pointerEvents='none';get('clear').hidden=true;get('legend').textContent='Your sketch in orange · Exact solutions in green';
     document.querySelector('.pad svg').innerHTML=axes()+trajectory(.1)+trajectory(1.4)+dot(46,Y(.1))+dot(46,Y(1.4))}
 }
 function finish(){
   idx=length;
   layout('<div class="lg"><div class="eyebrow">'+(teacher?'Practice':'In bloom')+'</div><h2>Logistic growth</h2><p>How does changing k affect the time to reach a given fraction of c? Start below that fraction, then double k.</p>'+simulator()+derivation()+theory('unique')+theory('continue')+theory('limit')+'<div class="row actions"><button id="mapEnd" class="plain">Question tree</button><button class="primary" id="showNotes">Field notes</button></div><details><summary>Practice again</summary><p>Replanting clears only the logistic discoveries and written answers in this browser.</p><button class="secondary" id="restartLogistic">Clear and replant this seed</button></details></div>');
   runSim();T('mapEnd',map);T('showNotes',notes);T('restartLogistic',()=>{if(!confirm('Clear this logistic lesson and start again?'))return;state={written:{},marks:[],directions:[]};progress[0]=0;persist();save();page(0)})
 }
 teacher=practice;
 home();
 if(teacher && location.hash==='#logistic'){id=0;progress[0]=0;map()}
}
window.addEventListener("DOMContentLoaded",installLogistic);
