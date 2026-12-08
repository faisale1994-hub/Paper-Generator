/* Paper Generator — Short & Long questions: Maths Class 11.
   Hand-written from the textbook chapters (same chapter scheme as the MCQ bank).
   short: 2-mark questions. long: {a, b} two parts, 4+4 marks. */
window.PG_SL = window.PG_SL || {};
window.PG_SL['maths-11'] = {
1: { /* Complex Numbers */
  short: [
    "Simplify: (3 + 2i) + (5 − 4i), and write the result in the form a + bi.",
    "Multiply (2 + 3i)(1 − i) and express the answer in the form a + bi.",
    "Find the conjugate and the modulus of z = 3 − 4i.",
    "Express 1/(1 + i) in the form a + bi.",
    "Find the multiplicative inverse of z = 2 + i.",
    "If z = −1 + √3 i, find |z| and arg(z).",
    "Show that (1 + i)² is a purely imaginary number.",
    "Find the values of x and y if (x + yi)(2 − i) = 7 + 4i.",
    "Write the complex number z = 1 − i in polar (trigonometric) form.",
    "Simplify i¹³ + i²⁷ + i⁴⁰.",
    "Find the square roots of −16.",
    "If z₁ = 4 + 3i and z₂ = 2 − i, compute z₁/z₂."
  ],
  long: [
    { a: "If z = 2 − 3i, verify that z² − 4z + 13 = 0.", b: "Hence or otherwise, find the value of z⁴ − 8z³ + 26z² − 52z + 65." },
    { a: "Express z = −√3 + i in polar form and find z⁶ using De Moivre's theorem.", b: "Find all the cube roots of −8 and show them on an Argand diagram." },
    { a: "Solve the equation z² + (2 − i)z + (3 − 2i) = 0 in the complex number system.", b: "If (1 + i) is one root of z² − 2z + 2 = 0, find the other root and verify the sum and product of roots." },
    { a: "Find the modulus and principal argument of z = (1 + i)(1 + √3 i) / (1 − i).", b: "Express the result in the form a + bi." },
    { a: "Show that |z₁z₂| = |z₁||z₂| for z₁ = 3 + 4i and z₂ = 1 − 2i by direct computation.", b: "If |z| = 1, prove that (1 + z)/(1 − z) is purely imaginary (z ≠ 1)." },
    { a: "Find two complex numbers whose sum is 5 and whose product is 13.", b: "Represent z = 3 + 4i, its conjugate and its negative on the same Argand diagram, and find the modulus of each." }
  ]
},
2: { /* Functions and Graphs */
  short: [
    "If f(x) = x² − 3x + 2, find f(−2) and f(0).",
    "Find the domain of f(x) = 1/(x − 3).",
    "Find the range of f(x) = |x| for x ∈ ℝ.",
    "If f(x) = 2x + 1 and g(x) = x², find (f ∘ g)(3).",
    "Determine whether f(x) = x³ is an even or an odd function.",
    "Find the inverse of f(x) = (x − 1)/2.",
    "If f(x) = √(x − 1), state its domain and range.",
    "Show that f(x) = 3x + 5 is a one-to-one function.",
    "If f(x) = x² and g(x) = x + 4, find (g ∘ f)(x) and (f ∘ g)(x).",
    "Find f⁻¹(x) for f(x) = 2x − 7 and verify that f(f⁻¹(x)) = x.",
    "Sketch the graph of y = |x − 2|.",
    "If f(x + 1) = x² + 3x, find f(2)."
  ],
  long: [
    { a: "If f(x) = (2x + 3)/(x − 1), x ≠ 1, find f⁻¹(x).", b: "Hence solve the equation f(x) = f⁻¹(x)." },
    { a: "Let f(x) = x² − 4x + 3. Write f in the form (x − h)² + k and state the vertex and axis of symmetry of its graph.", b: "Sketch the graph of y = f(x), marking the intercepts." },
    { a: "If f(x) = 3x + 2 and g(x) = x² − 1, find (f ∘ g)(x) and (g ∘ f)(x). Are they equal?", b: "Find the value of x for which (f ∘ g)(x) = 26." },
    { a: "Show that the function f: ℝ → ℝ, f(x) = 5 − 2x is bijective.", b: "Find its inverse and the value of f⁻¹(11)." },
    { a: "Draw the graph of y = x² − 2x − 3 for −2 ≤ x ≤ 4.", b: "From the graph, write the roots of x² − 2x − 3 = 0 and the minimum value of the function." },
    { a: "If f(x) = √(x + 4) and g(x) = x², find the domain of (f ∘ g)(x).", b: "Compute (g ∘ f)(5) and (f ∘ g)(−1)." }
  ]
},
3: { /* Theory of Quadratic Functions */
  short: [
    "Write the quadratic function f(x) = x² − 6x + 5 in the form (x − h)² + k.",
    "Find the vertex of the parabola y = x² + 4x + 1.",
    "Find the discriminant of 2x² − 3x + 5 and state the nature of its roots.",
    "For what value of k does x² + kx + 9 = 0 have equal roots?",
    "Find the sum and product of the roots of 3x² − 5x − 2 = 0.",
    "If α and β are the roots of x² − 7x + 10 = 0, find α² + β².",
    "Form the quadratic equation whose roots are 3 and −4.",
    "Find the maximum or minimum value of f(x) = −x² + 6x − 2.",
    "Find the x-intercepts of the graph of y = 2x² − x − 6.",
    "If one root of x² + px + 12 = 0 is 3, find the other root and the value of p.",
    "Determine the nature of the roots of x² − 4x + 4 = 0.",
    "Find the axis of symmetry of the parabola y = −2x² + 8x − 3."
  ],
  long: [
    { a: "If α and β are the roots of 2x² − 3x − 5 = 0, find the values of 1/α + 1/β and α³ + β³.", b: "Form an equation whose roots are α² and β²." },
    { a: "Find the condition that the roots of ax² + bx + c = 0 are (i) equal, (ii) opposite in sign.", b: "For x² − (k + 2)x + 4 = 0, find k so that the roots are equal." },
    { a: "The graph of y = x² − 2x − 8 is drawn. Find its vertex, axis of symmetry and intercepts, and sketch the graph.", b: "Write the solution set of x² − 2x − 8 < 0 from the graph." },
    { a: "If α and β are roots of x² + 5x + 6 = 0, form the equation whose roots are α + 1 and β + 1.", b: "Also form the equation whose roots are 2α and 2β." },
    { a: "Find the maximum value of the function f(x) = −2x² + 12x − 5 and the value of x at which it occurs.", b: "Find the range of f for x ∈ ℝ." },
    { a: "For what values of m will the equation x² − 2(m + 1)x + m² = 0 have (i) real roots, (ii) equal roots?", b: "If the roots are equal, find them." }
  ]
},
4: { /* Matrices and Determinants */
  short: [
    "If A = [[2, −1], [3, 4]], find 3A and Aᵀ.",
    "Find x if [[x, 5], [2, 3]] is a singular matrix.",
    "If A = [[1, 2], [0, 3]] and B = [[2, 0], [1, 1]], compute AB.",
    "Find the determinant of [[5, −2], [3, 4]].",
    "Write the adjoint of A = [[2, 1], [5, 3]].",
    "If A is a 3×2 matrix and B is a 2×4 matrix, state the order of AB and of BA (if defined).",
    "Find the inverse of [[4, 7], [2, 6]] if it exists.",
    "Show that [[1, 2], [2, 4]] has no inverse.",
    "Evaluate the determinant | 1 2 3; 0 1 4; 5 6 0 |.",
    "If A = [[a, b], [c, d]], write the condition for A to be invertible."
  ],
  long: [
    { a: "Solve the system x + 2y = 7, 3x − y = 4 using the matrix inversion method.", b: "Verify your solution in both equations." },
    { a: "If A = [[2, 3], [1, 4]] and B = [[−1, 2], [5, 0]], find AB and BA. Is AB = BA?", b: "Find (A + B)² and A² + 2AB + B², and comment on the equality." },
    { a: "Use Cramer's rule to solve: 2x + y − z = 3, x − y + z = 0, 3x + 2y + z = 8.", b: "Check the solution by substitution." },
    { a: "Find the inverse of A = [[1, 2, 3], [0, 1, 4], [5, 6, 0]] using the adjoint method.", b: "Verify that A·A⁻¹ = I." },
    { a: "Show that | x y z; x² y² z²; x³ y³ z³ | = xyz(x − y)(y − z)(z − x) for the case x = 1, y = 2, z = 3 by evaluating both sides.", b: "Evaluate | 1 2 3; 2 3 4; 3 4 5 | and explain the result using row/column operations." }
  ]
},
5: { /* Partial Fractions */
  short: [
    "Resolve (5x + 7)/((x + 1)(x + 2)) into partial fractions.",
    "Resolve 1/(x(x − 1)) into partial fractions.",
    "Resolve (3x − 2)/((x − 2)(x + 3)) into partial fractions.",
    "Resolve x/((x + 1)(x − 1)) into partial fractions.",
    "Resolve (2x + 1)/(x² − 5x + 6) into partial fractions.",
    "Resolve 1/(x² − 1) into partial fractions."
  ],
  long: [
    { a: "Resolve (x² + 3x + 1)/((x − 1)(x − 2)(x − 3)) into partial fractions.", b: "Hence write the fraction as a sum of three simple fractions and verify by recombining." },
    { a: "Resolve (2x² + 5x − 1)/((x + 1)(x − 2)²) into partial fractions.", b: "State the form of partial fractions for (3x + 1)/((x² + 1)(x − 1)) (no need to find all constants)." },
    { a: "Resolve (x³ + 2x + 3)/(x² − 1) into partial fractions (first divide, as the fraction is improper).", b: "Resolve 7/((x − 1)(x² + 4)) into partial fractions." }
  ]
},
6: { /* Sequences and Series */
  short: [
    "Find the 15th term of the A.P. 2, 5, 8, …",
    "If the 5th term of an A.P. is 17 and the common difference is 3, find the first term.",
    "Find the sum of the first 20 terms of the A.P. 3, 7, 11, …",
    "Find the 8th term of the G.P. 3, 6, 12, …",
    "Find the sum of the first 6 terms of the G.P. 2, 6, 18, …",
    "Find the sum to infinity of the G.P. 1, 1/3, 1/9, …",
    "Insert two arithmetic means between 4 and 16.",
    "If a = 5, d = −2, find S₁₀ of the A.P."
  ],
  long: [
    { a: "The sum of the first n terms of an A.P. is 3n² + 5n. Find the first term, the common difference and the 10th term.", b: "Find n if the sum of the first n terms is 168." },
    { a: "In a G.P., the 3rd term is 24 and the 6th term is 192. Find the first term, the common ratio and S₈.", b: "Find the sum to infinity of the G.P. 8, 4, 2, …" },
    { a: "If the A.M. between two numbers is 13 and their G.M. is 12, find the two numbers.", b: "Insert three geometric means between 2 and 162." }
  ]
},
7: { /* Permutations and Combinations */
  short: [
    "Evaluate ⁷P₃ and ⁷C₃.",
    "In how many ways can 5 students be seated in a row?",
    "How many 3-digit numbers can be formed from the digits 1–6 without repetition?",
    "Find n if ⁿC₂ = 21.",
    "A committee of 3 is to be chosen from 6 men and 4 women. In how many ways can it be formed with exactly 2 men?",
    "Find the number of diagonals of a hexagon.",
    "In how many ways can the letters of the word 'MATHS' be arranged?",
    "If a coin is tossed 3 times, how many outcomes are possible?"
  ],
  long: [
    { a: "In how many ways can a committee of 5 be formed from 7 boys and 5 girls so that it contains at least 3 girls?", b: "In how many of these ways is a particular girl always included?" },
    { a: "Find the number of permutations of the letters of the word 'BOOKKEEPER'.", b: "How many of these permutations begin with B?" },
    { a: "A bag contains 5 red and 4 black balls. Two balls are drawn at random. Find the probability that both are red.", b: "Find the probability that one is red and one is black." }
  ]
},
8: { /* Mathematical Induction and Binomial Theorem */
  short: [
    "Prove by induction that 1 + 2 + … + n = n(n + 1)/2 for the inductive step (assume true for n = k).",
    "Find the 5th term in the expansion of (x + 2)⁶.",
    "Find the coefficient of x³ in (1 + x)⁷.",
    "Expand (2x − 1)⁴ using the binomial theorem.",
    "Find the middle term in the expansion of (x + 1/x)⁶.",
    "State the general term Tᵣ₊₁ in the expansion of (a + b)ⁿ."
  ],
  long: [
    { a: "Prove by mathematical induction that 1² + 2² + … + n² = n(n + 1)(2n + 1)/6 for all n ≥ 1.", b: "Hence find the sum of the squares of the first 10 natural numbers." },
    { a: "Find the term independent of x in the expansion of (x² + 1/x)⁹.", b: "Find the coefficient of x⁴ in (1 − 2x)⁷." },
    { a: "Prove by induction that 7ⁿ − 2ⁿ is divisible by 5 for all n ≥ 1.", b: "Using the binomial theorem, evaluate (1.02)⁵ correct to 3 decimal places." }
  ]
},
9: { /* Division of Polynomials */
  short: [
    "Divide x³ − 3x² + 5x − 3 by (x − 1) using synthetic division and write the remainder.",
    "Find the remainder when x⁴ + 2x³ − x + 5 is divided by (x + 2).",
    "Use the factor theorem to check whether (x − 2) is a factor of x³ − 3x² + 4x − 12.",
    "If x³ + ax² + bx + 6 has factor (x − 2) and remainder 3 when divided by (x − 1), find a.",
    "Divide 2x³ − 5x² + x + 2 by (2x − 1) and state the quotient.",
    "For what value of k is (x + 1) a factor of x³ + kx² − x − 2?"
  ],
  long: [
    { a: "If x³ − 3x² + kx + 4 is divisible by (x − 2), find k, and then factorise the cubic completely.", b: "Hence solve x³ − 3x² + kx + 4 = 0 with the value of k found." },
    { a: "Divide x⁴ − 2x³ + 3x² − 4x + 1 by (x² − 1) and write the result in the form dividend = divisor × quotient + remainder.", b: "Find the remainder when the same polynomial is divided by (x − 1) using the remainder theorem, and verify it from part (a)." },
    { a: "Verify that (x − 2) is a factor of x³ + 3x² − 6x − 8, and factorise the cubic completely.", b: "Find all roots of x³ + 3x² − 6x − 8 = 0." }
  ]
},
10: { /* Trigonometric Identities */
  short: [
    "If sin θ = 3/5 and θ is acute, find cos θ and tan θ.",
    "Prove that (1 − cos²θ)/sin θ = sin θ.",
    "Express sin 75° as a sum of angles and find its exact value.",
    "If tan θ = 4/3, find the value of (sin θ + cos θ)/(sin θ − cos θ).",
    "Simplify: (sin θ + cos θ)² + (sin θ − cos θ)².",
    "Find the exact value of cos 15°.",
    "If sin α = 1/3 (α acute), find sin 2α.",
    "Prove that tan θ + cot θ = sec θ cosec θ."
  ],
  long: [
    { a: "Prove that sin 3θ = 3 sin θ − 4 sin³θ.", b: "Hence find the value of sin 3θ when sin θ = 1/2, without finding θ." },
    { a: "If A + B = 45°, prove that (1 + tan A)(1 + tan B) = 2.", b: "Hence evaluate (1 + tan 10°)(1 + tan 35°)." },
    { a: "Express 3 sin x + 4 cos x in the form R sin(x + α), finding R and α.", b: "Hence find the maximum and minimum values of 3 sin x + 4 cos x." }
  ]
},
11: { /* Trigonometric Functions and their Graphs */
  short: [
    "State the period and amplitude of y = 3 sin 2x.",
    "Find the period of y = cos(x/2).",
    "Sketch one cycle of y = sin x for 0 ≤ x ≤ 2π and mark its maximum and minimum points.",
    "State the domain and range of y = tan x.",
    "Find the general solution of sin x = 1/2.",
    "Find the maximum value of y = 2 + 5 cos x."
  ],
  long: [
    { a: "Draw the graph of y = 2 sin x for 0 ≤ x ≤ 2π, showing amplitude, period and intercepts.", b: "From the graph, solve 2 sin x = 1 for 0 ≤ x ≤ 2π." },
    { a: "Draw the graph of y = cos 2x for 0 ≤ x ≤ 2π and state its period and range.", b: "How many solutions does cos 2x = 0 have in [0, 2π]?" },
    { a: "Sketch the graph of y = tan x in the interval (−π, π), marking its asymptotes.", b: "State why tan x is not defined at x = π/2 and describe the behaviour of the graph near this value." }
  ]
},
12: { /* Limit and Continuity */
  short: [
    "Evaluate lim (x→2) (x² − 4)/(x − 2).",
    "Evaluate lim (x→0) sin 3x / x.",
    "Evaluate lim (x→3) (2x² − 5x − 3)/(x − 3).",
    "Evaluate lim (x→∞) (3x² + 2)/(x² − 5).",
    "Find the value of k so that f(x) = (x² − 9)/(x − 3) for x ≠ 3, and f(3) = k, is continuous at x = 3.",
    "Evaluate lim (x→0) (eˣ − 1)/x and lim (x→0) (1 − cos x)/x²."
  ],
  long: [
    { a: "Evaluate lim (x→1) (x³ − 1)/(x² − 1).", b: "Evaluate lim (x→0) (√(1 + x) − 1)/x." },
    { a: "Discuss the continuity of f(x) = (x² − 1)/(x − 1) at x = 1. If discontinuous, state the type and how it can be made continuous.", b: "Find lim (x→−2) (x³ + 8)/(x + 2)." },
    { a: "Prove from first principles (ε-definition not required; use standard limits) that lim (x→0) sin x / x = 1 for the case of the squeeze argument outline, and hence evaluate lim (x→0) (sin 5x)/(sin 2x).", b: "Evaluate lim (x→∞) (2x³ − x + 7)/(5x³ + 3x²)." }
  ]
},
13: { /* Differentiation */
  short: [
    "Find dy/dx if y = x⁵ − 3x³ + 2x.",
    "Find dy/dx if y = (x² + 1)(x − 3).",
    "Find dy/dx if y = sin x + eˣ.",
    "Find dy/dx if y = (3x + 2)/(x − 1).",
    "If y = x³, find d²y/dx².",
    "Find dy/dx if y = √(x² + 1).",
    "If y = ln(x² + 1), find dy/dx.",
    "Find the equation of the tangent to y = x² at the point (2, 4)."
  ],
  long: [
    { a: "Differentiate y = x³ from first principles (definition of derivative).", b: "Hence find the gradient of the curve y = x³ at x = 2 and the equation of the normal at that point." },
    { a: "Find the maximum and minimum values of f(x) = x³ − 3x² − 9x + 5 using the second derivative test.", b: "Find the points of inflection of f, if any." },
    { a: "If y = e^(2x) sin 3x, find dy/dx.", b: "If x = t² + 1 and y = t³ − t, find dy/dx in terms of t and its value at t = 1." }
  ]
},
14: { /* Vectors in Space */
  short: [
    "If a = 2i + 3j − k and b = i − j + 4k, find a + b and |a|.",
    "Find the unit vector in the direction of 6i − 2j + 3k.",
    "Find a · b if a = (1, 2, 3) and b = (4, −5, 6).",
    "Find the angle between a = i + j and b = i − j.",
    "Find a × b for a = 2i + j and b = i + 3k.",
    "Find the direction cosines of the vector 2i + 2j + k."
  ],
  long: [
    { a: "If a = 3i − j + 2k and b = 2i + 3j − k, find a × b and verify that a × b is perpendicular to both a and b.", b: "Find the area of the parallelogram whose adjacent sides are a and b." },
    { a: "Find the volume of the parallelepiped whose edges are a = i + 2j + 3k, b = 2i − j + k, c = i + j − 2k using the scalar triple product.", b: "Are the vectors a, b, c coplanar? Justify using the result." },
    { a: "Find the projection of a = 4i − 3j + k on b = 2i + j − 2k.", b: "Find a unit vector perpendicular to both a = i + j + k and b = i − j + k." }
  ]
}
};
