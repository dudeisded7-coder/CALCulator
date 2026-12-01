window.CALCULUS_LESSONS = [
  {
    title: "Before the curve",
    subtitle: "A curve is just a story about how one thing changes with another.",
    unit: "THE STARTING POINT",
    concepts: ["number patterns", "fractions & ratios", "coordinates", "slope"],
    prerequisite: "Nothing but curiosity.",
    plain: "Calculus starts by asking how quantities change together. A graph turns that relationship into a picture we can reason about.",
    why: "A cyclist's distance changes as time passes. A graph lets us ask where they are, how fast they're going, and how their speed changes—all from the same story.",
    derivation: "A straight line's steepness is its rise divided by its run. Pick two dots (x₁, y₁) and (x₂, y₂): slope = (y₂ − y₁) / (x₂ − x₁). For example, going from (1, 2) to (4, 8) means a rise of 6 over a run of 3, so the slope is 2. What if the path between the dots bends? That's the question that leads to calculus.",
    example: "If a plant grows from 4 cm to 10 cm in 3 days, its average growth is (10 − 4) / 3 = 2 cm per day.",
    formula: "slope = change in y ÷ change in x = Δy / Δx",
    jee: "For JEE, be fluent with coordinate geometry, signs of slopes, and simplifying fractions. These little tools carry through every later chapter.",
    coachingQuestion: "Try explaining why swapping which two points you choose does not change the slope.",
    videoSearch: "Khan Academy coordinate plane slope basics",
    videos: ["Khan Academy", "3Blue1Brown"]
  },
  {
    title: "Functions: input, output",
    subtitle: "A function is a dependable little machine: put something in, see what comes out.",
    unit: "THE STARTING POINT",
    concepts: ["input & output", "domain & range", "graphs", "composition"],
    prerequisite: "Chapter 01 · Before the curve",
    plain: "A function gives each permitted input exactly one output. f(x) = x² takes a number and returns that number multiplied by itself.",
    why: "A function is how we write a reliable rule for a changing quantity. Distance depending on time, cost depending on items, and height depending on position can all be functions.",
    derivation: "For f(x) = 2x + 1, put in x = 3: f(3) = 2(3) + 1 = 7. The domain is the inputs the rule allows; the range is the outputs it can produce. Composite functions connect machines: if f(x) = x + 1 and g(x) = 2x, then f(g(x)) = 2x + 1.",
    example: "If a taxi charges ₹40 to start and ₹15 per kilometre, the cost function C(d) = 40 + 15d tells you the fare for any distance d ≥ 0.",
    formula: "f: input x ↦ output f(x)  ·  composition: (f ∘ g)(x) = f(g(x))",
    jee: "Learn domain and range carefully. Roots need nonnegative inputs; denominators cannot be zero; and logarithms require positive inputs.",
    coachingQuestion: "For f(x) = √(x − 2), which x-values can you put into the machine?",
    videoSearch: "Mohit Tyagi JEE functions domain range",
    videos: ["Mohit Tyagi", "Khan Academy"]
  },
  {
    title: "Getting close: limits",
    subtitle: "Before you ask what happens AT a point, ask what happens NEAR it.",
    unit: "THE SMALL-CHANGE TOOLKIT",
    concepts: ["approaching a point", "one-sided limits", "indeterminate forms", "standard limits"],
    prerequisite: "Chapter 02 · Functions: input, output",
    plain: "A limit describes what the outputs head toward as the inputs creep toward a chosen number. We can talk about getting close without quite arriving.",
    why: "The slope of a curved road is different at every spot. Limits let us zoom into one tiny spot and describe the direction the road is heading there.",
    derivation: "Try f(x) = (x² − 1) / (x − 1) near x = 1. Substituting 1 seems broken: 0/0. But factoring gives (x − 1)(x + 1) / (x − 1) = x + 1, for x ≠ 1. Nearby outputs approach 2. So limₓ→₁ (x² − 1)/(x − 1) = 2—even if the original rule doesn't tell us the value at 1.",
    example: "As x gets closer to 3, the outputs of 2x + 1 get closer to 7. Therefore limₓ→₃ (2x + 1) = 7.",
    formula: "limₓ→ₐ f(x) = L  means  f(x) can be made as close to L as we like by taking x close enough to a.",
    jee: "For 0/0 forms, factor, rationalize, or use a standard limit. Memorise sin x / x → 1 and (1 + x)^(1/x) → e as x → 0.",
    coachingQuestion: "Why does cancelling (x − 1) not mean the original fraction was defined at x = 1?",
    videoSearch: "Mohit Tyagi JEE limits calculus",
    videos: ["Mohit Tyagi", "3Blue1Brown"]
  },
  {
    title: "When a graph holds together",
    subtitle: "Continuity is the friendly idea that a graph has no surprise breaks.",
    unit: "THE SMALL-CHANGE TOOLKIT",
    concepts: ["continuity", "left and right limits", "intermediate value theorem", "discontinuities"],
    prerequisite: "Chapter 03 · Getting close: limits",
    plain: "At a point where a graph is continuous, what the function approaches from both sides agrees with the value at the point. No unexplained jump.",
    why: "Continuity is one reason a measurement remains predictable near a point. It also lets powerful results—like the intermediate value theorem—guarantee roots without explicitly finding them.",
    derivation: "At x = a, check three things: f(a) exists, limₓ→ₐ f(x) exists, and those two values are equal. For f(x) = x², at a = 2, the function value and both-sided limit equal 4, so the function is continuous there.",
    example: "A continuous thermometer reading cannot jump from 20 °C to 24 °C without passing through 21 °C. The intermediate value theorem makes that intuition precise.",
    formula: "f is continuous at a exactly when  limₓ→ₐ f(x) = f(a)",
    jee: "For piecewise functions, match left limit, right limit, and the defined value. For differentiability questions, continuity comes first.",
    coachingQuestion: "Can a function be continuous when the left and right limits exist but are different?",
    videoSearch: "Mohit Tyagi JEE continuity differentiability",
    videos: ["Mohit Tyagi", "Physics Wallah"]
  },
  {
    title: "The slope of a curve",
    subtitle: "Zoom in far enough, and even a bend looks like a straight line.",
    unit: "MEET THE DERIVATIVE",
    concepts: ["instantaneous rate", "tangent line", "first principles", "velocity"],
    prerequisite: "Chapter 03 · Getting close: limits",
    plain: "The derivative is the instantaneous rate of change: the slope a curve has at exactly one point. We find it by bringing two nearby points together.",
    why: "Your average speed on a journey is one number. Your speed at one instant is different: it is how your distance is changing right now. That instant-by-instant idea is a derivative.",
    derivation: "On y = x², choose a point x and a nearby point x + h. Their secant slope is [(x + h)² − x²] / h = (2xh + h²)/h = 2x + h. As h gets closer to zero, this approaches 2x. So d(x²)/dx = 2x. At x = 3, the tangent slope is 6.",
    example: "If an object's position is s(t) = t² metres, its speed at t = 4 seconds is ds/dt = 2t = 8 metres per second.",
    formula: "f′(x) = limₕ→₀ [f(x + h) − f(x)] / h  =  dy/dx",
    jee: "A derivative is both the tangent's slope and the function's local rate of change. Practise the definition so the rules never feel like magic.",
    coachingQuestion: "In the slope formula, why must we take a limit after dividing by h instead of just putting h = 0?",
    videoSearch: "3Blue1Brown essence calculus derivative slope",
    videos: ["3Blue1Brown", "Mohit Tyagi"]
  },
  {
    title: "The derivative toolkit",
    subtitle: "A few reliable patterns save us from starting from scratch every time.",
    unit: "MEET THE DERIVATIVE",
    concepts: ["power rule", "sum & constant rules", "product rule", "quotient rule"],
    prerequisite: "Chapter 05 · The slope of a curve",
    plain: "Derivative rules are shortcuts we can trust because they come from the limit definition. They let us differentiate complicated expressions piece by piece.",
    why: "Once we know how basic building blocks change, we can find how much almost any combination changes too. These rules are the grammar of differential calculus.",
    derivation: "The power rule follows the same idea as the x² derivation: d(xⁿ)/dx = nxⁿ⁻¹. A constant just scales a slope, and the derivative of a sum is the sum of its derivatives. For a product, the two factors can each change: d(uv)/dx = u′v + uv′.",
    example: "For y = 3x⁴ − 2x + 7: y′ = 12x³ − 2. At x = 1, the slope is 10.",
    formula: "(xⁿ)′ = nxⁿ⁻¹  ·  (u + v)′ = u′ + v′  ·  (uv)′ = u′v + uv′  ·  (u/v)′ = (u′v − uv′)/v²",
    jee: "The quotient rule's sign matters. Write down its numerator before simplifying. You can often save work by rewriting a quotient as a power.",
    coachingQuestion: "Use the product rule to differentiate x² sin x without expanding anything.",
    videoSearch: "Mohit Tyagi JEE differentiation rules product quotient",
    videos: ["Mohit Tyagi", "Physics Wallah"]
  },
  {
    title: "A function inside a function",
    subtitle: "When one rule is hiding inside another, use the chain rule.",
    unit: "MEET THE DERIVATIVE",
    concepts: ["composite functions", "chain rule", "nested derivatives", "rates inside rates"],
    prerequisite: "Chapter 06 · The derivative toolkit",
    plain: "The chain rule tells us how a change passes through nested steps: differentiate the outside rule, keep the inside, then multiply by the inside's derivative.",
    why: "If you walk 2× faster, your distance changes twice as fast. If the road itself gets steeper, your distance changes even more. The chain rule accounts for each nested change.",
    derivation: "For y = (3x + 1)², the outside rule is u² and the inside is u = 3x + 1. Differentiate the outside: 2u. Multiply by the inside derivative: 3. Replace u: dy/dx = 6(3x + 1).",
    example: "For y = sin(x²), the outside derivative is cos(x²), and the inside derivative is 2x. Therefore y′ = 2x cos(x²).",
    formula: "If y = f(g(x)), then y′ = f′(g(x)) · g′(x)",
    jee: "Circle the outermost function before differentiating. For a tower of nested functions, follow the chain one layer at a time.",
    coachingQuestion: "In y = √(1 + 4x), what is the outside function, and what is its derivative?",
    videoSearch: "3Blue1Brown chain rule intuition calculus",
    videos: ["3Blue1Brown", "Mohit Tyagi"]
  },
  {
    title: "The less-obvious derivatives",
    subtitle: "Hidden relationships still change. We just have to name the rules.",
    unit: "MEET THE DERIVATIVE",
    concepts: ["implicit differentiation", "logarithmic differentiation", "inverse & parametric derivatives", "exponential functions"],
    prerequisite: "Chapter 07 · A function inside a function",
    plain: "Not every equation makes y into a tidy formula by itself. Implicit differentiation can still find how y changes with x.",
    why: "A circle is a relationship between x and y, even though it is not one y = f(x) everywhere. Differentiating the relationship reveals the slope of its tangent.",
    derivation: "For x² + y² = 25, differentiate both sides with respect to x. The chain rule makes d(y²)/dx = 2y·dy/dx, so 2x + 2y(dy/dx) = 0. Solve: dy/dx = −x/y. At (3, 4), the slope is −3/4. If x and y are both given using a third parameter t, the curve's slope is (dy/dt)/(dx/dt).",
    example: "For y = xˣ, take logarithms: ln y = x ln x. Differentiate to get y′/y = ln x + 1, therefore y′ = xˣ(ln x + 1). The inverse rule gives d(arcsin x)/dx = 1/√(1 − x²).",
    formula: "d(eˣ)/dx = eˣ  ·  d(ln x)/dx = 1/x  ·  d(aˣ)/dx = aˣ ln a  ·  d(arcsin x)/dx = 1/√(1 − x²)",
    jee: "Differentiate both sides with respect to the same variable. For a parametric curve, dy/dx = (dy/dt)/(dx/dt) where dx/dt ≠ 0. Whenever y depends on x, include dy/dx.",
    coachingQuestion: "What does differentiating y² produce if y itself depends on x?",
    videoSearch: "Mohit Tyagi JEE implicit logarithmic differentiation",
    videos: ["Mohit Tyagi", "Khan Academy"]
  },
  {
    title: "Reading the shape of a graph",
    subtitle: "A derivative is a little report about where a graph is going.",
    unit: "PUTTING DERIVATIVES TO WORK",
    concepts: ["increasing & decreasing", "turning points", "concavity", "curve sketching"],
    prerequisite: "Chapter 06 · The derivative toolkit",
    plain: "The sign of a first derivative tells us if a graph rises or falls. The second derivative tells us whether the slope itself is getting steeper or flatter.",
    why: "Before drawing or understanding a complex curve, we can use the derivatives to map its peaks, valleys, flat spots, and bends.",
    derivation: "For f(x) = x³ − 3x, f′(x) = 3x² − 3 = 3(x − 1)(x + 1). The possible turning points are x = −1 and x = 1. Test the sign on each interval: the graph rises, falls, then rises.",
    example: "For f(x) = x², f′(0) = 0 and f′ changes from negative to positive, so x = 0 is a minimum. Its second derivative, 2, is positive: the graph curves upward.",
    formula: "f′ > 0: increasing  ·  f′ < 0: decreasing  ·  f′′ > 0: concave up  ·  f′′ < 0: concave down",
    jee: "A stationary point (f′ = 0) need not be an extremum. Check sign changes, the second derivative, or both.",
    coachingQuestion: "How would you decide whether f′ = 0 is a maximum, a minimum, or neither?",
    videoSearch: "Mohit Tyagi JEE maxima minima increasing decreasing functions",
    videos: ["Mohit Tyagi", "Physics Wallah"]
  },
  {
    title: "The best choice, under a constraint",
    subtitle: "Calculus can help us choose the biggest, smallest, fastest, or cheapest.",
    unit: "PUTTING DERIVATIVES TO WORK",
    concepts: ["maxima & minima", "optimization", "related rates", "Rolle's & mean value theorems"],
    prerequisite: "Chapter 09 · Reading the shape of a graph",
    plain: "Optimization turns a practical question into a function, then uses derivatives to locate the best outcome.",
    why: "Whenever a quantity changes under a limit—fixed fencing, fixed budget, fixed time—we can often use derivatives to find the best possible result.",
    derivation: "A rectangle has perimeter 20, so its sides x and 10 − x have area A(x) = x(10 − x) = 10x − x². Differentiate: A′(x) = 10 − 2x. The greatest area is where A′ = 0, or x = 5. The other side is also 5. The mean value theorem says a differentiable function's instantaneous slope must equal its average slope somewhere in any interval.",
    example: "A circle's area is A = πr². If its radius grows at dr/dt = 2 cm/s when r = 3 cm, then dA/dt = 2πr(dr/dt) = 12π cm²/s.",
    formula: "At a smooth interior optimum: f′(x) = 0  ·  Compare critical points and allowed endpoints",
    jee: "Draw a variable diagram first. Write the constraint, reduce to one variable, declare its domain, and test endpoints as well as critical points. Rolle's theorem is the mean value theorem's special case when the endpoint heights match.",
    coachingQuestion: "What variable could you choose for a fixed-perimeter rectangle, and how does its domain affect your answer?",
    videoSearch: "Mohit Tyagi JEE application derivatives optimization related rates",
    videos: ["Mohit Tyagi", "Physics Wallah"]
  },
  {
    title: "Walking backwards: antiderivatives",
    subtitle: "Integration begins with a wonderfully simple question: what did we differentiate?",
    unit: "MEET THE INTEGRAL",
    concepts: ["antiderivatives", "integration constant", "basic integrals", "indefinite integrals"],
    prerequisite: "Chapter 06 · The derivative toolkit",
    plain: "An antiderivative reverses differentiation. Since many functions can share the same derivative, we add a constant C to describe the whole family.",
    why: "If you know how fast something changes at every moment, an antiderivative can reconstruct how much has accumulated overall.",
    derivation: "Because d(x³)/dx = 3x², asking for an antiderivative of 3x² leads us back to x³. But x³ + 5 and x³ − 200 have the same derivative, so the complete answer is x³ + C.",
    example: "∫(4x³ − 2) dx = x⁴ − 2x + C. Differentiate your answer to check it.",
    formula: "∫xⁿ dx = xⁿ⁺¹/(n + 1) + C  (n ≠ −1)  ·  ∫1/x dx = ln|x| + C",
    jee: "Always include +C for an indefinite integral. Remember the special n = −1 case and check answers by differentiating.",
    coachingQuestion: "Why is ∫1/x dx not x⁰/0? Which exponent needs special treatment?",
    videoSearch: "Mohit Tyagi JEE indefinite integration basic formulas",
    videos: ["Mohit Tyagi", "Physics Wallah"]
  },
  {
    title: "Adding up little pieces",
    subtitle: "An area under a curve is the total of many, many tiny rectangles.",
    unit: "MEET THE INTEGRAL",
    concepts: ["area under a curve", "Riemann sums", "definite integral", "signed area"],
    prerequisite: "Chapter 03 · Getting close: limits",
    plain: "A definite integral adds up a changing quantity over an interval. We approximate it with little rectangles, then make them infinitely thin.",
    why: "A car's speed changes over time. Adding its speed over all the tiny moments of a journey gives the distance travelled.",
    derivation: "Between x = 0 and x = 1, split the interval into n equal strips. A left-rectangle sum is Σ f(i/n)·(1/n), for i = 0 to n − 1. The definite integral is what those sums approach as n grows without bound.",
    example: "Under the constant graph y = 2 from x = 0 to x = 5, the rectangle's area is height × width = 2 × 5 = 10.",
    formula: "∫ₐᵇ f(x) dx = limₙ→∞ Σ f(xᵢ*) Δx  ·  below x-axis = signed (negative) area",
    jee: "A definite integral can be negative: it measures signed area. For geometric area between curves, consider which curve lies above and where they cross.",
    coachingQuestion: "What happens to the rectangle-width Δx as we use more rectangles over the same interval?",
    videoSearch: "3Blue1Brown essence calculus integral Riemann sums",
    videos: ["3Blue1Brown", "Khan Academy"]
  },
  {
    title: "Two ideas become one",
    subtitle: "The Fundamental Theorem links accumulated area and instantaneous change.",
    unit: "MEET THE INTEGRAL",
    concepts: ["accumulation function", "Fundamental Theorem of Calculus", "symmetry & definite-integral properties", "net change"],
    prerequisite: "Chapter 05 · The slope of a curve · Chapter 12 · Adding up little pieces",
    plain: "Derivatives and integrals are inverse operations. One measures instant change; the other adds change up. The Fundamental Theorem connects them.",
    why: "Instead of adding infinitely many thin rectangles one by one, we can find an antiderivative at the endpoints and subtract.",
    derivation: "Let F be an antiderivative of f, so F′ = f. On any interval, the total accumulation from a to b is F(b) − F(a). This works because differentiating the accumulating area gives back the original height f(x). Reversing the bounds flips the sign. On a symmetric interval, matching heights at opposite ends can halve the work.",
    example: "∫₀³ 2x dx = [x²]₀³ = 3² − 0² = 9. The antiderivative x² turns an infinite-looking sum into endpoint arithmetic.",
    formula: "∫ₐᵇ f(x)dx = F(b) − F(a)  ·  ∫ᵦₐ f = −∫ₐᵇ f  ·  even f on [−a,a]: ∫ = 2∫₀ᵃ f",
    jee: "Watch the variable inside the integral: use a dummy letter such as t to distinguish it from the upper limit x. Test odd/even symmetry and f(x) versus f(a − x) before doing longer arithmetic.",
    coachingQuestion: "If H(x) = ∫₂ˣ cos(t) dt, what is H′(x)?",
    videoSearch: "Khan Academy fundamental theorem of calculus JEE",
    videos: ["Khan Academy", "Mohit Tyagi"]
  },
  {
    title: "Unwrapping a composite integral",
    subtitle: "The reverse of the chain rule gives us the substitution trick.",
    unit: "INTEGRATION TOOLKIT",
    concepts: ["u-substitution", "change of variables", "definite bounds", "recognising structure"],
    prerequisite: "Chapter 07 · A function inside a function",
    plain: "Substitution renames a complicated inside expression u, so its derivative and the surrounding integral become easier to recognise.",
    why: "A difficult-looking integral can hide a familiar reverse chain rule. Renaming the inner part lets us see the simpler pattern.",
    derivation: "For ∫2x cos(x²) dx, choose u = x². Then du = 2x dx. The integral becomes ∫cos(u) du = sin(u) + C. Substitute back: sin(x²) + C.",
    example: "For ∫₀¹ 2x cos(x²) dx, use u = x², so the bounds change from x = 0, 1 to u = 0, 1. The answer is [sin u]₀¹ = sin 1.",
    formula: "u = g(x),  du = g′(x) dx  ·  ∫ f(g(x))g′(x) dx = ∫ f(u) du",
    jee: "Look for an inside expression whose derivative is also nearby. When an integral is definite, change its bounds along with the variable.",
    coachingQuestion: "In ∫x(x² + 1)⁴ dx, what might you choose for u? Is there an exact match for du?",
    videoSearch: "Mohit Tyagi JEE integration substitution method",
    videos: ["Mohit Tyagi", "Physics Wallah"]
  },
  {
    title: "When two factors travel together",
    subtitle: "Integration by parts is the product rule, read backwards.",
    unit: "INTEGRATION TOOLKIT",
    concepts: ["integration by parts", "choosing u and dv", "definite integrals", "reduction formulas"],
    prerequisite: "Chapter 06 · The derivative toolkit",
    plain: "Integration by parts splits one product into a simpler integral. It comes from undoing the product rule for derivatives.",
    why: "It handles products that substitution cannot simplify, like a polynomial multiplied by an exponential or a logarithm multiplied by a simple function.",
    derivation: "The product rule says d(uv) = u dv + v du. Rearranging gives u dv = d(uv) − v du. Integrating both sides: ∫u dv = uv − ∫v du.",
    example: "For ∫x eˣ dx, choose u = x and dv = eˣ dx. Then du = dx and v = eˣ. So the answer is xeˣ − ∫eˣ dx = eˣ(x − 1) + C. Repeating by-parts reduces higher powers like ∫xⁿeˣ dx to simpler ones.",
    formula: "∫u dv = uv − ∫v du",
    jee: "Choose u so differentiating it makes it simpler. The mnemonic ILATE can help choose: inverse trig, logarithmic, algebraic, trig, exponential. Repeating by-parts often produces reduction formulas for powers of sine, cosine, or x.",
    coachingQuestion: "For ∫x cos x dx, which factor gets simpler when you differentiate it?",
    videoSearch: "Mohit Tyagi JEE integration by parts ILATE",
    videos: ["Mohit Tyagi", "Physics Wallah"]
  },
  {
    title: "A small trig survival kit",
    subtitle: "Trigonometric functions have a few remarkably reusable calculus rules.",
    unit: "INTEGRATION TOOLKIT",
    concepts: ["trigonometric derivatives", "trigonometric integrals", "power-reduction identities", "trig substitution"],
    prerequisite: "Chapter 07 · A function inside a function",
    plain: "Sine, cosine, and their relatives follow predictable derivative and integral patterns. Trig identities help rewrite integrals into those patterns.",
    why: "Circular motion, wave patterns, and geometric curves often involve trigonometric functions. Their repeating shapes make these rules useful across applications.",
    derivation: "The derivative of sin x is cos x: for a nearby angle h, the sine addition formula and limits reduce the change quotient to cos x. The matching cycle then gives cos′ x = −sin x, and so on. The identity cos 2x = 1 − 2sin²x lets us rewrite squared sine before integrating.",
    example: "∫sin x dx = −cos x + C, because d(−cos x)/dx = sin x. For √(1 − x²), try x = sin θ; the square root becomes cos θ on a suitable interval.",
    formula: "(sin x)′ = cos x  ·  (cos x)′ = −sin x  ·  (tan x)′ = sec² x  ·  sin²x = (1 − cos 2x)/2",
    jee: "Know basic identities like sin²x + cos²x = 1. For ∫sinᵐx cosⁿx dx, check odd powers first; for square roots of a² − x², consider x = a sin θ.",
    coachingQuestion: "What function differentiates to −sin x, and how can you check?",
    videoSearch: "Mohit Tyagi JEE trigonometric integration formulas",
    videos: ["Mohit Tyagi", "Physics Wallah"]
  },
  {
    title: "Factor, split, and carefully rebuild",
    subtitle: "Rational functions can often be integrated a part at a time.",
    unit: "INTEGRATION TOOLKIT",
    concepts: ["partial fractions", "improper integrals", "convergence", "rational functions"],
    prerequisite: "Chapter 11 · Walking backwards: antiderivatives",
    plain: "Partial fractions split a complicated rational expression into simpler fractions. An improper integral has an infinite bound or a problematic point, so a limit decides whether it converges.",
    why: "A fraction that's difficult to integrate as one whole may separate into familiar logarithms and powers once its denominator is factored.",
    derivation: "For 1/[x(x + 1)], write A/x + B/(x + 1). Matching the numerator gives A = 1 and B = −1. Then integrate as ∫(1/x − 1/(x + 1))dx = ln|x| − ln|x + 1| + C.",
    example: "∫₁∞ 1/x² dx = limᵦ→∞ ∫₁ᵇ x⁻² dx = limᵦ→∞ (1 − 1/b) = 1. This improper integral converges.",
    formula: "1/[x(x + 1)] = 1/x − 1/(x + 1)  ·  an improper integral is defined by a limit",
    jee: "Factor the denominator completely, including repeated and irreducible quadratic factors. For improper integrals, evaluate the limit—not the infinity symbol.",
    coachingQuestion: "Why does ∫₁∞ 1/x dx diverge, while ∫₁∞ 1/x² dx converges?",
    videoSearch: "Mohit Tyagi JEE partial fractions improper integrals",
    videos: ["Mohit Tyagi", "Physics Wallah"]
  },
  {
    title: "Areas, solids & accumulation",
    subtitle: "An integral adds up more than flat pictures. It can add up a journey, a volume, or an average.",
    unit: "CALCULUS IN ACTION",
    concepts: ["area between curves", "volumes of revolution", "average value", "distance and work"],
    prerequisite: "Chapter 12 · Adding up little pieces · Chapter 13 · Two ideas become one",
    plain: "An integral accumulates lots of tiny contributions into one total: area, volume, distance, work, or average value.",
    why: "Real quantities are rarely constant. Calculus lets us add up a moving object's changing speed, a growing cross-section, or a variable force along a path.",
    derivation: "The graph y = x from 0 to 4 makes a triangle. Integrating its height gives ∫₀⁴ x dx = [x²/2]₀⁴ = 8 square units. Each thin vertical strip contributes approximately x·dx.",
    example: "Rotate y = x around the x-axis from 0 to a. Circular cross-sections have area πx², so V = ∫₀ᵃ πx² dx = πa³/3.",
    formula: "area = ∫(top − bottom) dx  ·  disk volume = π∫[radius]² dx  ·  average f = (1/(b − a))∫ₐᵇ f(x)dx",
    jee: "Sketch the region before choosing bounds. For volumes, write the cross-sectional area and say which direction the slices travel.",
    coachingQuestion: "Why does the volume integral square the radius of each thin circular disk?",
    videoSearch: "Mohit Tyagi JEE area under curve volume of revolution integration",
    videos: ["Mohit Tyagi", "Physics Wallah"]
  },
  {
    title: "A quick glance at infinitely many terms",
    subtitle: "Some infinite sums have a finite total. Some grow without end.",
    unit: "LOOKING FURTHER",
    concepts: ["sequences", "series", "geometric series", "Taylor expansion"],
    prerequisite: "Chapter 03 · Getting close: limits · Chapter 06 · The derivative toolkit",
    plain: "A sequence lists terms; a series adds them up. Limits help us check whether their terms settle down and whether their total converges.",
    why: "Taylor series build a complicated curve out of an endless polynomial-like sum. They connect local derivatives to approximation, prediction, and advanced calculus.",
    derivation: "Let S = 1 + r + r² + … for |r| < 1. Then rS = r + r² + r³ + …. Subtract: S − rS = 1, so S = 1/(1 − r). The shrinking tail is why an infinite number of terms can still have a finite sum.",
    example: "The Taylor series for eˣ starts 1 + x + x²/2! + x³/3! + … . At x = 0, each term gives information from its derivatives.",
    formula: "Σₙ₌₀∞ arⁿ = a/(1 − r) when |r| < 1  ·  f(x) ≈ Σ f⁽ⁿ⁾(a)(x − a)ⁿ/n!",
    jee: "Use the term test first: if a series' terms do not approach zero, the series cannot converge. Learn convergence tests before manipulating infinite sums.",
    coachingQuestion: "What happens to the geometric-series formula when the absolute value of r is greater than or equal to 1?",
    videoSearch: "3Blue1Brown Taylor series intuition calculus",
    videos: ["3Blue1Brown", "Khan Academy"]
  },
  {
    title: "Differential equations, all together",
    subtitle: "A rate-of-change rule, one initial condition, and calculus all in one place.",
    unit: "LOOKING FURTHER",
    concepts: ["differential equations", "separable & linear equations", "initial conditions", "JEE mixed-problem strategy"],
    prerequisite: "Chapter 11 · Walking backwards: antiderivatives · Chapter 13 · Two ideas become one",
    plain: "A differential equation gives us a derivative and asks for the original function. An initial condition chooses one curve from the whole family of possibilities.",
    why: "Population growth, cooling, motion, and chemical change can all be described by equations that relate a quantity to its rate of change. At the finish line, JEE mixed problems ask you to recognise which quantity is changing, then connect it to the right calculus idea.",
    derivation: "If dy/dx = 2x, integrate both sides: y = x² + C. If y = 3 when x = 0, then C = 3. So the particular curve is y = x² + 3; when x = 2, y = 7. For a linear equation y′ + P(x)y = Q(x), an integrating factor turns the left side into one product derivative.",
    example: "Exponential growth satisfies dy/dt = ky. Its solutions are y = Aeᵏᵗ, since differentiating that curve gives kAeᵏᵗ = ky. For y′ + y = 0, multiply by eˣ to get (eˣy)′ = 0, hence y = Ce⁻ˣ.",
    formula: "dy/dx = g(x)  ⟹  y = ∫g(x)dx + C  ·  integrating factor = e^(∫P(x)dx)",
    jee: "For separable equations, collect all y terms with dy and all x terms with dx, integrate, then apply the initial condition. For a first-order linear equation, calculate e^(∫P dx) before integrating both sides. In a mixed problem, first sketch the interval or graph, say what is fixed, then check your result against the domain and endpoints.",
    coachingQuestion: "Why does the initial condition y(0) = 3 tell us the value of the integration constant?",
    videoSearch: "Mohit Tyagi JEE differential equations separable variables",
    videos: ["Mohit Tyagi", "Physics Wallah"]
  }
];

window.CALCULUS_FORMULA_DECK = [
  {
    syllabus: "JEE foundation · coordinates, algebra & rates",
    worked: ["Δy = 8 − 2 = 6 and Δx = 4 − 1 = 3.", "m = Δy/Δx = 6/3 = 2.", "The line through (1, 2) is y − 2 = 2(x − 1), so y = 2x."],
    formulas: [
      ["Slope between two points", "m = (y₂ − y₁)/(x₂ − x₁)", "Change in height divided by change in horizontal position."],
      ["Straight-line form", "y − y₁ = m(x − x₁)", "Use one known point and the slope to write the line."],
      ["Distance in the plane", "d = √((x₂ − x₁)² + (y₂ − y₁)²)", "The Pythagorean theorem measures the gap between two coordinates."],
      ["Average rate of change", "[f(b) − f(a)]/(b − a)", "This is the slope of the secant joining the graph's endpoints."]
    ]
  },
  {
    syllabus: "JEE foundation · functions, domain, range & graphs",
    worked: ["For f(x) = √(x − 2), the quantity under the root must be nonnegative.", "x − 2 ≥ 0, therefore x ≥ 2.", "The domain is [2, ∞); substituting x = 6 gives f(6) = 2."],
    formulas: [
      ["Composition", "(f ∘ g)(x) = f(g(x))", "Apply the inside function first; then feed that answer to the outside function."],
      ["Even-function test", "f(−x) = f(x)", "An even graph mirrors across the y-axis."],
      ["Odd-function test", "f(−x) = −f(x)", "An odd graph has 180° rotational symmetry about the origin."],
      ["Domain checks", "√g(x): g(x) ≥ 0 · 1/g(x): g(x) ≠ 0 · ln g(x): g(x) > 0", "Intersect every restriction; do not check only one part of a composite expression."]
    ]
  },
  {
    syllabus: "JEE Main & Advanced · limits and standard forms",
    worked: ["Factor x² − 1 = (x − 1)(x + 1).", "For x ≠ 1, cancel the common factor; the nearby expression is x + 1.", "limₓ→₁ (x² − 1)/(x − 1) = limₓ→₁ (x + 1) = 2."],
    formulas: [
      ["Sine limit (radians)", "limₓ→₀ (sin x)/x = 1", "Angles must be measured in radians for this standard result."],
      ["Tangent limit", "limₓ→₀ (tan x)/x = 1", "Rewrite tan x as sin x / cos x."],
      ["Exponential limit", "limₓ→₀ (eˣ − 1)/x = 1", "More generally, limₓ→₀ (aˣ − 1)/x = ln a for a > 0."],
      ["Logarithm limit", "limₓ→₀ ln(1 + x)/x = 1", "Check the inside remains positive near the approach point."],
      ["First-order approximation", "(1 + x)ᵅ = 1 + αx + o(x)", "A small-x expansion is useful only after checking the limiting scale."]
    ]
  },
  {
    syllabus: "JEE Main & Advanced · continuity and differentiability",
    worked: ["At x = 2, f(2) = 4 for f(x) = x².", "limₓ→₂⁻ f(x) = limₓ→₂⁺ f(x) = 4.", "Both one-sided limits equal f(2), so f is continuous at 2."],
    formulas: [
      ["Continuity at a", "limₓ→ₐ f(x) = f(a)", "The limit and actual function value must both exist and agree."],
      ["Left and right limits", "limₓ→ₐ⁻ f(x) = limₓ→ₐ⁺ f(x)", "A two-sided limit exists only when both one-sided limits agree."],
      ["Differentiability implies continuity", "f differentiable at a ⇒ f continuous at a", "The converse is false: |x| is continuous but not differentiable at 0."],
      ["Piecewise-function check", "LHL = RHL = f(a)", "Solve for unknown constants with all three conditions, not just the limit."]
    ]
  },
  {
    syllabus: "JEE Main & Advanced · derivative by first principles",
    worked: ["Let f(x) = x². Then f(x + h) = x² + 2xh + h².", "[f(x + h) − f(x)]/h = (2xh + h²)/h = 2x + h.", "Let h → 0: f′(x) = 2x; at x = 3 the tangent slope is 6."],
    formulas: [
      ["Derivative definition", "f′(x) = limₕ→₀ [f(x + h) − f(x)]/h", "Subtract before cancelling; h is nonzero inside the limit."],
      ["Derivative at a point", "f′(a) = limₓ→ₐ [f(x) − f(a)]/(x − a)", "This is the slope of the tangent at (a, f(a))."],
      ["Position, velocity, acceleration", "v(t) = s′(t) · a(t) = v′(t) = s′′(t)", "Differentiate position once for velocity and again for acceleration."],
      ["Tangent line", "y − f(a) = f′(a)(x − a)", "The derivative supplies the tangent's slope."]
    ]
  },
  {
    syllabus: "JEE Main & Advanced · standard derivatives and rules",
    worked: ["Differentiate term by term: d(3x⁴ − 2x + 7)/dx = 12x³ − 2.", "For x = 1, the slope is 12(1)³ − 2 = 10.", "For y = x² sin x, use product rule: y′ = 2x sin x + x² cos x."],
    formulas: [
      ["Power rule", "d(xⁿ)/dx = nxⁿ⁻¹", "For n = −1, use d(ln|x|)/dx = 1/x."],
      ["Product rule", "(uv)′ = u′v + uv′", "Differentiate one factor at a time; keep the other unchanged."],
      ["Quotient rule", "(u/v)′ = (u′v − uv′)/v²", "The denominator is squared; reverse the numerator order and the sign changes."],
      ["Exponential & logarithmic", "(eˣ)′ = eˣ · (aˣ)′ = aˣ ln a · (ln x)′ = 1/x", "The logarithm rule requires x > 0."],
      ["Inverse trigonometric", "(sin⁻¹x)′ = 1/√(1 − x²) · (tan⁻¹x)′ = 1/(1 + x²)", "Use the principal domain and its sign when applying inverse-trig rules."]
    ]
  },
  {
    syllabus: "JEE Main & Advanced · chain rule and composite functions",
    worked: ["Write y = (3x + 1)² as an outside square and an inside 3x + 1.", "Differentiate the outside: 2(3x + 1). Differentiate the inside: 3.", "Multiply: dy/dx = 6(3x + 1)."],
    formulas: [
      ["Chain rule", "d[f(g(x))]/dx = f′(g(x))g′(x)", "Differentiate outside first, then multiply by the derivative of the inside."],
      ["Power of a function", "d([g(x)]ⁿ)/dx = n[g(x)]ⁿ⁻¹g′(x)", "The final g′(x) is the factor most often missed."],
      ["Log of a function", "d(ln|g(x)|)/dx = g′(x)/g(x)", "The denominator is the inside; the numerator is its derivative."],
      ["Exponential of a function", "d(eᵍ(x))/dx = eᵍ⁽ˣ⁾g′(x)", "Keep the exponential and multiply by the inner rate."]
    ]
  },
  {
    syllabus: "JEE Main & Advanced · implicit, inverse, parametric & logarithmic differentiation",
    worked: ["Differentiate x² + y² = 25 with respect to x: 2x + 2y(dy/dx) = 0.", "Rearrange to dy/dx = −x/y.", "At (3, 4), the tangent slope is −3/4."],
    formulas: [
      ["Implicit differentiation", "d(yⁿ)/dx = nyⁿ⁻¹(dy/dx)", "Treat y as a function of x and apply the chain rule."],
      ["Parametric slope", "dy/dx = (dy/dt)/(dx/dt)", "Valid where dx/dt ≠ 0."],
      ["Inverse-function rule", "(f⁻¹)′(y) = 1/f′(x), where y = f(x)", "The function and its inverse swap input and output."],
      ["Logarithmic differentiation", "y = u(x)ᵛ⁽ˣ⁾ ⇒ y′/y = v′ln u + vu′/u", "Take ln|y| first; useful when both base and exponent vary."],
      ["Inverse-trig derivative", "(cos⁻¹x)′ = −1/√(1 − x²) · (cot⁻¹x)′ = −1/(1 + x²)", "Keep the principal-value sign conventions straight."]
    ]
  },
  {
    syllabus: "JEE Main & Advanced · monotonicity, tangents, normals & curve sketching",
    worked: ["For f(x) = x³ − 3x, f′(x) = 3(x² − 1).", "f′ changes + to − at x = −1 (local maximum), then − to + at x = 1 (local minimum).", "f′′(x) = 6x; the concavity changes at x = 0, an inflection point."],
    formulas: [
      ["Increasing / decreasing", "f′(x) > 0 ⇒ increasing · f′(x) < 0 ⇒ decreasing", "Test the derivative's sign on intervals split by critical points."],
      ["Second-derivative test", "f′(a) = 0: f′′(a) < 0 ⇒ max · f′′(a) > 0 ⇒ min", "If f′′(a) = 0, the test is inconclusive."],
      ["Tangent and normal slopes", "mₜ = f′(a) · mₙ = −1/f′(a)", "For a horizontal tangent the normal is vertical."],
      ["Concavity", "f′′(x) > 0 ⇒ concave up · f′′(x) < 0 ⇒ concave down", "An inflection point requires a change of concavity, not merely f′′ = 0."],
      ["Linear approximation", "f(a + h) ≈ f(a) + hf′(a)", "For small h, the tangent estimates the nearby curve value."]
    ]
  },
  {
    syllabus: "JEE Main & Advanced · Rolle, Lagrange MVT, extrema & related rates",
    worked: ["A rectangle with perimeter 20 has sides x and 10 − x.", "A(x) = x(10 − x); A′(x) = 10 − 2x = 0 gives x = 5.", "Check 0 < x < 10 and the endpoints: the maximum area is A(5) = 25."],
    formulas: [
      ["Rolle's theorem", "f(a) = f(b) ⇒ ∃c ∈ (a,b): f′(c) = 0", "Requires continuity on [a,b] and differentiability on (a,b)."],
      ["Lagrange mean value theorem", "f′(c) = [f(b) − f(a)]/(b − a)", "A tangent is parallel to the secant for at least one interior point."],
      ["Critical points", "f′(x) = 0 or f′(x) does not exist", "Only points inside the allowed domain can be critical points."],
      ["Absolute extrema on [a,b]", "Compare f(a), f(b), and f(c) at interior critical points", "A stationary point alone does not prove a maximum or minimum."],
      ["Related rates", "Differentiate the constraint with respect to t", "Use chain rule; substitute the instant's values only after differentiating."]
    ]
  },
  {
    syllabus: "JEE Main & Advanced · indefinite integration and standard forms",
    worked: ["Apply the power rule backwards: ∫3x² dx = 3x³/3.", "Add the arbitrary constant because every constant differentiates to zero.", "∫3x² dx = x³ + C; differentiate to check."],
    formulas: [
      ["Power integrals", "∫xⁿ dx = xⁿ⁺¹/(n + 1) + C, n ≠ −1", "Increase the exponent, then divide by the new exponent."],
      ["Logarithmic form", "∫dx/x = ln|x| + C", "The absolute value covers both positive and negative x intervals."],
      ["Exponential & trig", "∫eˣdx = eˣ + C · ∫sin x dx = −cos x + C · ∫cos x dx = sin x + C", "Differentiate each answer to verify its sign."],
      ["Quadratic denominator", "∫dx/(a² + x²) = (1/a)tan⁻¹(x/a) + C", "For a > 0; factor out a² first."],
      ["Square-root form", "∫dx/√(a² − x²) = sin⁻¹(x/a) + C", "For a > 0 and |x| < a."]
    ]
  },
  {
    syllabus: "JEE Main & Advanced · definite integrals as limits of sums",
    worked: ["For f(x) = x on [0, 1], use right endpoints i/n and width 1/n.", "Sₙ = Σᵢ₌₁ⁿ (i/n)(1/n) = (1/n²)·n(n + 1)/2.", "As n → ∞, Sₙ → 1/2, which equals ∫₀¹ x dx."],
    formulas: [
      ["Riemann sum definition", "∫ₐᵇ f(x)dx = limₙ→∞ Σᵢ₌₁ⁿ f(xᵢ*)Δx", "The sample xᵢ* may be a left endpoint, right endpoint, or point in the strip."],
      ["Equal strip width", "Δx = (b − a)/n", "When n grows, each strip becomes thinner."],
      ["Signed area", "f(x) < 0 ⇒ its contribution to ∫ f(x)dx is negative", "Geometric area is nonnegative; split at axis crossings when needed."],
      ["Power sums", "Σᵢ₌₁ⁿ i = n(n + 1)/2 · Σᵢ₌₁ⁿ i² = n(n + 1)(2n + 1)/6", "These sums make polynomial Riemann sums manageable."]
    ]
  },
  {
    syllabus: "JEE Main & Advanced · Fundamental Theorem & definite-integral properties",
    worked: ["An antiderivative of 2x is F(x) = x².", "Evaluate at the bounds: F(3) − F(0) = 9 − 0.", "Therefore ∫₀³ 2x dx = 9."],
    formulas: [
      ["Fundamental Theorem", "∫ₐᵇ f(x)dx = F(b) − F(a), where F′ = f", "Evaluate the upper endpoint, then subtract the lower endpoint."],
      ["Reversing bounds", "∫ᵦₐ f(x)dx = −∫ₐᵇ f(x)dx", "Switching orientation changes the sign."],
      ["Even / odd symmetry", "f even: ∫₋ₐᵃ f = 2∫₀ᵃ f · f odd: ∫₋ₐᵃ f = 0", "Check the symmetry before doing algebra."],
      ["Reflection property", "∫₀ᵃ f(x)dx = ∫₀ᵃ f(a − x)dx", "Add the two forms to simplify symmetric expressions."],
      ["Leibniz rule", "d/dx ∫ₐˣ f(t)dt = f(x)", "The dummy variable t avoids confusing the inside variable with the limit."]
    ]
  },
  {
    syllabus: "JEE Main & Advanced · substitution and change of variables",
    worked: ["Set u = x², so du = 2x dx.", "∫₀¹ 2x cos(x²)dx becomes ∫₀¹ cos u du; the bounds remain 0 and 1.", "Evaluate: [sin u]₀¹ = sin 1."],
    formulas: [
      ["Reverse chain rule", "∫f(g(x))g′(x)dx = ∫f(u)du, u = g(x)", "Look for the inside function and its derivative together."],
      ["Definite substitution", "x = a → u = g(a) · x = b → u = g(b)", "Change both bounds; do not substitute back into an integral in u."],
      ["Scaled logarithm", "∫g′(x)/g(x) dx = ln|g(x)| + C", "This is a common substitution pattern in JEE integrals."],
      ["Scaled exponential", "∫eᵍ⁽ˣ⁾g′(x)dx = eᵍ⁽ˣ⁾ + C", "The derivative of the exponent is the needed multiplier."]
    ]
  },
  {
    syllabus: "JEE Main & Advanced · integration by parts & reduction",
    worked: ["Choose u = x and dv = eˣdx, so du = dx and v = eˣ.", "∫xeˣdx = xeˣ − ∫eˣdx.", "So ∫xeˣdx = eˣ(x − 1) + C; differentiate to check."],
    formulas: [
      ["Integration by parts", "∫u dv = uv − ∫v du", "Choose u to become simpler when differentiated."],
      ["Definite by parts", "∫ₐᵇu dv = [uv]ₐᵇ − ∫ₐᵇv du", "Keep the same limits on the remaining definite integral."],
      ["Reduction pattern", "Iₙ = ∫xⁿeˣdx = xⁿeˣ − nIₙ₋₁", "Repeated parts lowers the power until the integral is elementary."],
      ["Choice guide", "ILATE: inverse trig → log → algebraic → trig → exponential", "A mnemonic, not a law; choose the split that actually simplifies the integral."]
    ]
  },
  {
    syllabus: "JEE Main & Advanced · trigonometric derivatives, identities & integrals",
    worked: ["Use sin²x = (1 − cos 2x)/2.", "∫sin²x dx = x/2 − (1/2)∫cos 2x dx.", "Integrate cos 2x with its inner factor: x/2 − sin 2x/4 + C."],
    formulas: [
      ["Trigonometric derivatives", "(sin x)′ = cos x · (cos x)′ = −sin x · (tan x)′ = sec²x", "The angle x is in radians."],
      ["Reciprocal trig derivatives", "(cot x)′ = −csc²x · (sec x)′ = sec x tan x · (csc x)′ = −csc x cot x", "Keep track of negative signs."],
      ["Pythagorean identities", "sin²x + cos²x = 1 · 1 + tan²x = sec²x", "Use identities to reduce powers before integrating."],
      ["Power reduction", "sin²x = (1 − cos 2x)/2 · cos²x = (1 + cos 2x)/2", "Useful for even powers of sine or cosine."],
      ["Common trig integrals", "∫tan x dx = ln|sec x| + C · ∫sec²x dx = tan x + C", "Check by differentiation, especially for tangent's logarithm."]
    ]
  },
  {
    syllabus: "JEE Main & Advanced · partial fractions & improper integrals",
    worked: ["Split 1/[x(x + 1)] = 1/x − 1/(x + 1).", "Integrate: ln|x| − ln|x + 1|.", "Combine: ln|x/(x + 1)| + C; the derivative recovers the original fraction."],
    formulas: [
      ["Distinct linear factors", "1/[x(x + 1)] = 1/x − 1/(x + 1)", "Factor first, then solve for unknown numerators."],
      ["Repeated linear factor", "A/(x − a) + B/(x − a)² + …", "Include every power up to the factor's multiplicity."],
      ["Improper-integral limit", "∫ₐ∞ f(x)dx = limᵦ→∞ ∫ₐᵇ f(x)dx", "The integral converges only if this finite limit exists."],
      ["p-integral test", "∫₁∞ dx/xᵖ converges ⇔ p > 1", "At a finite singularity, split at the singular point and test both sides."]
    ]
  },
  {
    syllabus: "JEE Main & Advanced · area under / between curves & accumulation",
    worked: ["On 0 ≤ x ≤ 4, y = x lies above the x-axis.", "A = ∫₀⁴ x dx = [x²/2]₀⁴.", "A = 8 square units."],
    formulas: [
      ["Area above the x-axis", "A = ∫ₐᵇ f(x)dx, f(x) ≥ 0", "If the graph crosses the axis, split the interval and take positive areas."],
      ["Area between curves", "A = ∫ₐᵇ (upper − lower)dx", "Find intersection points first; the top and bottom can switch."],
      ["Average value", "f̄ = (1/(b − a))∫ₐᵇ f(x)dx", "The height of a constant rectangle with the same accumulated area."],
      ["Disk volume (extension)", "V = π∫ₐᵇ [R(x)]²dx", "Use cross-sections perpendicular to the axis of rotation."]
    ]
  },
  {
    syllabus: "JEE-adjacent extension · sequences, series & local approximations",
    worked: ["For 1 + 1/2 + 1/4 + …, a = 1 and r = 1/2.", "Since |r| < 1, S = a/(1 − r) = 1/(1 − 1/2).", "The sum is 2. This is an enrichment link to limits, not a JEE calculus prerequisite."],
    formulas: [
      ["Geometric-series sum", "Σₙ₌₀∞ arⁿ = a/(1 − r), |r| < 1", "The condition |r| < 1 is essential."],
      ["Taylor polynomial", "f(x) ≈ Σₙ₌₀ᴺ [f⁽ⁿ⁾(a)/n!](x − a)ⁿ", "A local approximation about x = a; not a replacement for checking error."],
      ["First terms near zero", "eˣ ≈ 1 + x + x²/2! · sin x ≈ x − x³/3!", "Useful to see why standard limits have their values."]
    ]
  },
  {
    syllabus: "JEE Main & Advanced · first-order differential equations",
    worked: ["Separate dy/dx = 2x: dy = 2x dx.", "Integrate: y = x² + C.", "Use y(0) = 3 to get C = 3; hence y(2) = 7."],
    formulas: [
      ["Separable equation", "dy/dx = g(x)h(y) ⇒ dy/h(y) = g(x)dx", "Separate variables, integrate both sides, then use the initial condition."],
      ["First-order linear equation", "y′ + P(x)y = Q(x)", "This is the standard linear form."],
      ["Integrating factor", "IF = e^(∫P(x)dx) · (IF·y)′ = IF·Q(x)", "Multiply the whole equation by the integrating factor."],
      ["Initial condition", "y(x₀) = y₀", "Substitute this point after finding the general solution to determine C."]
    ]
  }
];

window.CALCULUS_CHANNELS = [
  {
    name: "3Blue1Brown",
    kind: "Visual intuition",
    description: "Beautiful visual explanations of slopes, accumulation, chain rules, and Taylor series.",
    query: "3Blue1Brown essence of calculus",
    chapters: "03, 05, 07, 12, 19"
  },
  {
    name: "Mohit Tyagi",
    kind: "JEE theory & worked problems",
    description: "Long-form Indian entrance exam preparation, with dedicated calculus playlists.",
    query: "Mohit Tyagi JEE calculus limits derivatives integration",
    chapters: "All chapters; particularly 03–18, 20"
  },
  {
    name: "Physics Wallah",
    kind: "Guided JEE practice",
    description: "Structured JEE mathematics lessons, revision sessions, and question walkthroughs.",
    query: "Physics Wallah JEE mathematics calculus playlist",
    chapters: "All chapters; particularly 05–18"
  },
  {
    name: "Khan Academy",
    kind: "Slow-build foundations",
    description: "Free bite-sized practice from graphs and limits through integrals and differential equations.",
    query: "Khan Academy calculus limits derivatives integrals",
    chapters: "01–20"
  }
];
