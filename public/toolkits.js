window.CALCULATOR_TOOLKITS = [
  {
    id: "sets", title: "Sets & relations", family: "STARTING TOOLS", level: "FIRST STEPS",
    intro: "Before numbers get complicated, learn how to collect them, compare groups, and describe a rule connecting one group to another.",
    plain: "A set is a clearly described collection. If A is the even numbers below 10 and B is the numbers below 6, then A ∩ B keeps only the members they share.",
    formulas: [["Union", "A ∪ B", "Everything in A, B, or both."], ["Intersection", "A ∩ B", "Only the members shared by both sets."], ["Complement", "A′ = U \\ A", "Members of the universal set that are not in A."], ["Cartesian product", "A × B = {(a,b)}", "All ordered pairs with first entry from A and second from B."]],
    use: "Sets make domain and range precise, organise probability, and keep case-based algebra from losing or double-counting solutions.",
    mission: "If A = {1, 2, 3} and B = {3, 4}, how many elements are in A ∪ B?",
    answers: ["4"], hint: "Count 1, 2, 3, 4 once each; the shared 3 is not counted twice.",
    search: "JEE sets relations functions basics", lab: "sets"
  },
  {
    id: "number-fluency", title: "Fractions, signs & powers", family: "STARTING TOOLS", level: "FIRST STEPS",
    intro: "Get comfortable with the small moves that keep long solutions tidy: signs, fractions, brackets, factors, and powers.",
    plain: "A negative sign tells you direction, not danger. Fractions are division written compactly, and powers are repeated multiplication with useful shortcuts.",
    formulas: [["Power of a product", "(ab)ⁿ = aⁿbⁿ", "Apply the exponent to each factor."], ["Quotient of powers", "aᵐ/aⁿ = aᵐ⁻ⁿ", "For a ≠ 0, subtract the exponents."], ["Difference of squares", "a² − b² = (a − b)(a + b)", "A fast factorisation pattern."], ["Fraction addition", "a/b + c/d = (ad + bc)/bd", "Find a common denominator before adding."]],
    use: "These are the quiet steps behind limits, derivatives, logarithms, trigonometric identities, and almost every JEE calculation.",
    mission: "Simplify 2³ × 2⁴ to a single power of 2. What is the exponent?",
    answers: ["7"], hint: "When multiplying powers with the same base, add the exponents.",
    search: "JEE algebra basics fractions indices", lab: "powers"
  },
  {
    id: "functions", title: "Functions & graphs", family: "STARTING TOOLS", level: "BUILD A MODEL",
    intro: "Treat a function as a rule that turns a permitted input into exactly one output. Then read the rule as a graph and as a machine.",
    plain: "For f(x) = 2x − 3, the input 4 comes out as 5. A graph puts every input-output pair on a picture, so a formula becomes something you can see.",
    formulas: [["Function value", "y = f(x)", "Substitute the input everywhere x appears."], ["Composition", "(f ∘ g)(x) = f(g(x))", "Feed the output of g into f."], ["Inverse check", "f⁻¹(f(x)) = x", "An inverse undoes a one-to-one function."], ["Even / odd", "f(−x) = f(x) / f(−x) = −f(x)", "Even graphs mirror across y; odd graphs rotate around the origin."]],
    use: "Domain and range checks are essential before limits or inverse functions; graph shape helps you spot roots, signs, and impossible values.",
    mission: "For f(x) = 2x − 3, find f(4).",
    answers: ["5"], hint: "Replace x by 4: 2 × 4 − 3.",
    search: "JEE functions domain range graphs basics", lab: "functions"
  },
  {
    id: "quadratics", title: "Quadratics & polynomials", family: "ALGEBRA WORKSHOP", level: "ROOT FINDER",
    intro: "A quadratic is a curved graph with a predictable turning point. Its roots, factors, and discriminant tell the same story in different ways.",
    plain: "For x² − 5x + 6, find two numbers that multiply to 6 and add to 5: 2 and 3. So the expression factors as (x − 2)(x − 3), and its roots are 2 and 3.",
    formulas: [["Quadratic roots", "x = (−b ± √(b²−4ac))/(2a)", "Use for ax² + bx + c = 0, with a ≠ 0."], ["Discriminant", "D = b² − 4ac", "D > 0: two real roots; D = 0: one repeated root; D < 0: no real roots."], ["Sum & product", "α + β = −b/a; αβ = c/a", "Read these directly from the coefficients."], ["Vertex coordinate", "xᵥ = −b/(2a)", "The parabola turns at its axis of symmetry."]],
    use: "Quadratic inequalities, tangent intersections, maxima and minima, and many calculus problems become simpler when you can read a parabola.",
    mission: "The roots of x² − 5x + 6 = 0 are 2 and ___. Give the larger root.",
    answers: ["3"], hint: "The roots add to 5 and multiply to 6.",
    search: "JEE quadratic equations roots discriminant graphs", lab: "quadratics"
  },
  {
    id: "inequalities", title: "Inequalities & intervals", family: "ALGEBRA WORKSHOP", level: "SIGN READER",
    intro: "An equation asks where two things are equal. An inequality asks across which stretches one stays bigger, smaller, or allowed.",
    plain: "Solve 3x − 2 > 7 just like an equation: add 2, then divide by 3. The answer is x > 3. On a number line, that is every point to the right of 3, not 3 itself.",
    formulas: [["Positive scaling", "a < b ⇒ ka < kb  (k > 0)", "Multiplying by a positive number keeps the inequality sign."], ["Negative scaling", "a < b ⇒ ka > kb  (k < 0)", "Multiplying or dividing by a negative flips the sign."], ["Interval", "x > a  ↔  (a, ∞)", "A round bracket means the endpoint is not included."], ["Sign chart", "Factor → mark roots → test intervals", "A product can change sign only at a zero or undefined point."]],
    use: "Intervals describe function domains and solution sets; sign charts are a reliable way to solve rational and polynomial inequalities.",
    mission: "Solve 3x − 2 > 7 for the smallest integer x.",
    answers: ["4"], hint: "First solve the strict inequality; then choose the first integer greater than 3.",
    search: "JEE inequalities intervals sign method basics", lab: "inequalities"
  },
  {
    id: "exponents-logs", title: "Exponents & logarithms", family: "ALGEBRA WORKSHOP", level: "INVERSE THINKER",
    intro: "Powers build numbers by repeated multiplication. A logarithm asks the reverse question: which exponent made this number?",
    plain: "Since 2⁵ = 32, log₂(32) = 5. The base, the result, and the exponent are three ways of recording one relationship.",
    formulas: [["Definition", "logₐ x = y ⇔ aʸ = x", "For real logs: a > 0, a ≠ 1, and x > 0."], ["Product", "logₐ(xy) = logₐ x + logₐ y", "The log of a product becomes a sum."], ["Change of base", "logₐ x = log_b x / log_b a", "Convert to a base your calculator or working can handle."], ["Power", "logₐ(xʳ) = r logₐ x", "For real-valued expressions, keep domain restrictions in view."]],
    use: "Logs turn products into sums, solve exponential equations, and appear in growth, decay, pH, and JEE equations with hidden exponents.",
    mission: "Evaluate log₂(32).",
    answers: ["5"], hint: "Ask: 2 to which power equals 32?",
    search: "JEE logarithms exponents laws basics", lab: "logs"
  },
  {
    id: "trigonometry", title: "Trigonometry & the unit circle", family: "SHAPE AND ANGLE", level: "ANGLE READER",
    intro: "Trigonometry connects an angle to a point on a circle. It starts with triangles and grows into a precise language for cycles and waves.",
    plain: "On a unit circle, the point at angle θ has coordinates (cos θ, sin θ). At 30°, those coordinates are (√3/2, 1/2).",
    formulas: [["Right triangle", "sin θ = opposite/hypotenuse", "For an acute angle in a right triangle."], ["Pythagorean identity", "sin²θ + cos²θ = 1", "A consequence of x² + y² = 1 on the unit circle."], ["Tangent", "tan θ = sin θ/cos θ", "Defined when cos θ ≠ 0."], ["Angle addition", "sin(A ± B) = sin A cos B ± cos A sin B", "Expand a combined angle into familiar pieces."]],
    use: "Trigonometric functions model rotation and periodic motion. Their identities simplify limits, derivatives, integrals, and JEE equations.",
    mission: "What is sin 30°? Enter the exact fraction.",
    answers: ["1/2", "0.5"], hint: "A 30–60–90 triangle has side ratio 1 : √3 : 2.",
    search: "JEE trigonometry unit circle identities basics", lab: "trig"
  },
  {
    id: "coordinate-geometry", title: "Coordinate geometry", family: "SHAPE AND ANGLE", level: "GRAPH MAKER",
    intro: "Coordinates turn geometry into arithmetic. A point becomes a pair of numbers; a line becomes an equation you can calculate with.",
    plain: "Between (−1, 2) and (3, 10), height rises by 8 while x moves by 4. The line's slope is 8/4 = 2.",
    formulas: [["Distance", "d = √((x₂−x₁)² + (y₂−y₁)²)", "Pythagoras measures the straight-line gap."], ["Slope", "m = (y₂−y₁)/(x₂−x₁)", "For a vertical line, the slope is undefined."], ["Point-slope form", "y − y₁ = m(x − x₁)", "A line through (x₁,y₁) with slope m."], ["Circle", "(x−h)² + (y−k)² = r²", "Centre (h,k), radius r."]],
    use: "Line and circle geometry gives calculus a picture-language for tangents, intersections, distances, and changing curves.",
    mission: "Find the slope through (−1, 2) and (3, 10).",
    answers: ["2"], hint: "Divide the change in y by the change in x.",
    search: "JEE coordinate geometry straight lines circle basics", lab: "coordinate"
  },
  {
    id: "sequences", title: "Sequences & series", family: "PATTERN ENGINE", level: "PATTERN SPOTTER",
    intro: "A sequence is an ordered list. A series is what you get when you add the terms. Look for the rule before reaching for a formula.",
    plain: "In 3, 5, 7, 9, … each term adds 2. It is an arithmetic progression: start at 3 and take equal steps.",
    formulas: [["AP term", "aₙ = a + (n−1)d", "a is the first term; d is the common difference."], ["AP sum", "Sₙ = n/2 [2a + (n−1)d]", "Also Sₙ = n(a₁ + aₙ)/2."], ["GP term", "aₙ = arⁿ⁻¹", "r is the common ratio."], ["Finite GP sum", "Sₙ = a(rⁿ−1)/(r−1)", "For r ≠ 1; equivalent forms depend on the sign of r−1."]],
    use: "Sequences model repeated change, and their sums appear in binomial expansions, probability, and approximation methods.",
    mission: "An AP starts at 3 and adds 2 each time. What is its 10th term?",
    answers: ["21"], hint: "The 10th term is 3 + 9 × 2.",
    search: "JEE sequences series AP GP basics", lab: "sequences"
  },
  {
    id: "binomial", title: "Binomial theorem", family: "PATTERN ENGINE", level: "EXPANSION BUILDER",
    intro: "Multiplying (a + b) again and again creates a predictable row of coefficients. The binomial theorem lets us jump straight to a term.",
    plain: "(a + b)³ has coefficients 1, 3, 3, 1. The middle coefficient 3 counts the different ways one of the three factors can contribute b.",
    formulas: [["Expansion", "(a+b)ⁿ = Σᵣ₌₀ⁿ ⁿCᵣ aⁿ⁻ʳbʳ", "The index r counts how many b choices are made."], ["Coefficient", "ⁿCᵣ = n!/[r!(n−r)!]", "Choose r positions from n; 0 ≤ r ≤ n."], ["General term", "Tᵣ₊₁ = ⁿCᵣ aⁿ⁻ʳbʳ", "The power of b is r, but the term number is r + 1."], ["Symmetry", "ⁿCᵣ = ⁿCₙ₋ᵣ", "Choosing r items is the same as choosing which n−r to leave out."]],
    use: "Expansion coefficients, a chosen term, and middle terms are common JEE tasks; the coefficient formula is also the language of combinations.",
    mission: "What is the coefficient of a⁴b² in (a + b)⁶?",
    answers: ["15"], hint: "Choose the two factors that contribute b: ⁶C₂.",
    search: "JEE binomial theorem general term coefficient basics", lab: "binomial"
  },
  {
    id: "complex", title: "Complex numbers", family: "PATTERN ENGINE", level: "PLANE EXPLORER",
    intro: "When a square root of a negative number appears, extend the number line into a plane. Real and imaginary parts become coordinates.",
    plain: "The number 3 + 4i is the point (3, 4). Its distance from the origin is 5, because √(3² + 4²) = 5.",
    formulas: [["Imaginary unit", "i² = −1", "Powers repeat every four: i, −1, −i, 1."], ["Modulus", "|a+bi| = √(a²+b²)", "Distance of the complex point from the origin."], ["Conjugate", "overline(a+bi) = a−bi", "(a+bi)(a−bi) = a²+b²."], ["Polar form", "z = r(cos θ + i sin θ)", "r is the modulus and θ is an argument."]],
    use: "The complex plane makes roots, rotations, and polynomial solutions geometric. JEE questions often mix modulus, conjugates, and arguments.",
    mission: "Find the modulus of 3 + 4i.",
    answers: ["5"], hint: "Treat 3 and 4 as perpendicular coordinates and use Pythagoras.",
    search: "JEE complex numbers modulus conjugate argand plane basics", lab: "complex"
  },
  {
    id: "counting", title: "Counting & arrangements", family: "CHANCE AND CHOICE", level: "CHOICE COUNTER",
    intro: "Before calculating a probability, count the outcomes carefully. Ask whether order matters and whether anything can be reused.",
    plain: "Arrange five different books on a shelf: there are 5 choices for the first place, then 4, then 3, 2, 1. That gives 5! = 120 orders.",
    formulas: [["Factorial", "n! = n(n−1)…2·1", "Also 0! = 1, the empty arrangement."], ["Permutation", "ⁿPᵣ = n!/(n−r)!", "Choose r objects and order them."], ["Combination", "ⁿCᵣ = n!/[r!(n−r)!]", "Choose r objects when order does not matter."], ["Connection", "ⁿPᵣ = ⁿCᵣ · r!", "Choose the group, then arrange the group."]],
    use: "A clear count of equally likely outcomes is the foundation of probability, and combinations appear again in binomial coefficients.",
    mission: "How many ways can five different books be arranged in a row?",
    answers: ["120"], hint: "Multiply 5 × 4 × 3 × 2 × 1.",
    search: "JEE permutations combinations counting principle basics", lab: "counting"
  },
  {
    id: "probability", title: "Probability", family: "CHANCE AND CHOICE", level: "CHANCE CHECKER",
    intro: "Probability compares favourable outcomes with all equally likely outcomes. First describe the sample space; only then count.",
    plain: "Flip two fair coins. The equally likely outcomes are HH, HT, TH, TT. Only one is two heads, so its probability is 1/4.",
    formulas: [["Equally likely outcomes", "P(E) = favourable/total", "Use only when the outcomes really are equally likely."], ["Complement", "P(E′) = 1 − P(E)", "Sometimes it is easier to count what does not happen."], ["Addition", "P(A∪B) = P(A)+P(B)−P(A∩B)", "Subtract the overlap so it is not counted twice."], ["Independent events", "P(A∩B) = P(A)P(B)", "Independence means one event does not change the other's probability."]],
    use: "JEE probability combines careful counting with conditional probability, independence, and complementary events.",
    mission: "Two fair coins are tossed. What is the probability of two heads?",
    answers: ["1/4", "0.25"], hint: "Only HH works among HH, HT, TH, TT.",
    search: "JEE probability sample space conditional probability basics", lab: "probability"
  },
  {
    id: "matrices", title: "Matrices & determinants", family: "STRUCTURE LAB", level: "TRANSFORMER",
    intro: "A matrix is a tidy rectangle of numbers. It can encode a system of equations or describe how points are stretched and turned.",
    plain: "For a 2 × 2 matrix, the determinant ad − bc tells us whether its rows describe an invertible transformation. If it is zero, information has collapsed onto a line.",
    formulas: [["2 × 2 determinant", "|a b; c d| = ad − bc", "Keep the diagonal products in order."], ["Matrix product", "(AB)ᵢⱼ = Σₖ AᵢₖBₖⱼ", "Columns of the first matrix must match rows of the second."], ["Inverse", "A⁻¹ = adj(A)/det(A)", "A square matrix has an inverse when det(A) ≠ 0."], ["Identity", "AI = IA = A", "The identity matrix is the matrix version of multiplying by 1."]],
    use: "Matrices organise simultaneous linear equations and geometric transformations; determinants test whether a system has a unique inverse solution.",
    mission: "Find the determinant of [[2, 1], [3, 2]].",
    answers: ["1"], hint: "Multiply the main diagonal, subtract the other diagonal: 2 × 2 − 1 × 3.",
    search: "JEE matrices determinants inverse basics", lab: "matrices"
  },
  {
    id: "vectors", title: "Vectors & dot products", family: "STRUCTURE LAB", level: "DIRECTION FINDER",
    intro: "A scalar tells you how much. A vector tells you how much and in which direction. Arrows make both pieces visible.",
    plain: "The vector (3, 4) moves 3 across and 4 up. Its length is 5. Two vectors' dot product tells us whether they point together, across, or against each other.",
    formulas: [["Magnitude", "|a| = √(a₁²+a₂²+a₃²)", "The 3D Pythagorean theorem."], ["Dot product", "a·b = a₁b₁+a₂b₂+a₃b₃", "Also |a||b|cos θ."], ["Perpendicular test", "a·b = 0", "Non-zero perpendicular vectors have zero dot product."], ["Projection", "comp_b(a) = (a·b)/|b|", "The signed length of a along b."]],
    use: "Vectors describe direction and position in mechanics and 3D geometry. Dot products turn angle and perpendicular questions into arithmetic.",
    mission: "Calculate (1, 2, 0) · (2, −1, 4).",
    answers: ["0"], hint: "Multiply matching coordinates and add: 1×2 + 2×(−1) + 0×4.",
    search: "JEE vectors dot product magnitude basics", lab: "vectors"
  },
  {
    id: "3d-geometry", title: "Three-dimensional geometry", family: "STRUCTURE LAB", level: "SPACE NAVIGATOR",
    intro: "Add a z-coordinate to the familiar x-y plane. A point now sits in space, and distances follow directly from three-dimensional Pythagoras.",
    plain: "The point (1, 2, 2) is one step across, two up, and two forward. Its distance from the origin is √(1 + 4 + 4) = 3.",
    formulas: [["Distance", "d = √((Δx)²+(Δy)²+(Δz)²)", "Apply Pythagoras along three perpendicular directions."], ["Direction ratios", "a:b:c", "Proportional changes along x, y, and z."], ["Direction cosines", "l²+m²+n² = 1", "Cosines of a line's angles with the coordinate axes."], ["Plane", "ax+by+cz+d = 0", "(a,b,c) is normal to the plane."]],
    use: "3D coordinates are used to describe points, lines, planes, angles, and distances in spatial JEE problems.",
    mission: "Find the distance of (1, 2, 2) from the origin.",
    answers: ["3"], hint: "Square each coordinate, add, then take the square root.",
    search: "JEE 3D geometry distance direction cosines basics", lab: "3d"
  },
  {
    id: "conics", title: "Conic sections", family: "STRUCTURE LAB", level: "ORBIT DRAWER",
    intro: "A circle, parabola, ellipse, and hyperbola are different paths cut from a cone. Their equations let you read the shape without drawing every point.",
    plain: "The circle x² + y² = 25 contains all points exactly 5 units from the origin. Its radius is 5 because squaring the radius gives 25.",
    formulas: [["Circle", "(x−h)²+(y−k)² = r²", "Centre (h,k), radius r."], ["Parabola", "y² = 4ax", "Focus (a,0); directrix x = −a."], ["Ellipse", "x²/a² + y²/b² = 1", "For a ≥ b, c² = a²−b² and the foci are ±c on x."], ["Hyperbola", "x²/a² − y²/b² = 1", "For this orientation, c² = a²+b²."]],
    use: "Conics connect algebra and geometry; learn each standard form with its focus, directrix, axes, and eccentricity.",
    mission: "The circle x² + y² = 25 has what radius?",
    answers: ["5"], hint: "Compare the equation with x² + y² = r².",
    search: "JEE conic sections circle parabola ellipse hyperbola basics", lab: "conics"
  }
];
