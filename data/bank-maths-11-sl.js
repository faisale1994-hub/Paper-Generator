/* Paper Generator — Short & Long questions: Maths Class 11.
   Hand-written from the textbook chapters (same chapter scheme as the MCQ bank).
   short: 2-mark questions, each tagged with its exercise as {"q": …, "e": "<exercise>"} (same tag scheme as the MCQ bank). long: {a, b} two parts, 4+4 marks. */
window.PG_SL = window.PG_SL || {};
window.PG_SL['maths-11'] = {
1: { /* Complex Numbers */
  short: [
    {"q": "Simplify: (3 + 2i) + (5 − 4i), and write the result in the form a + bi.", "e": "1.1"},
    {"q": "Multiply (2 + 3i)(1 − i) and express the answer in the form a + bi.", "e": "1.1"},
    {"q": "Find the conjugate and the modulus of z = 3 − 4i.", "e": "1.1"},
    {"q": "Express 1/(1 + i) in the form a + bi.", "e": "1.1"},
    {"q": "Find the multiplicative inverse of z = 2 + i.", "e": "1.1"},
    {"q": "If z = −1 + √3 i, find |z| and arg(z).", "e": "1.5"},
    {"q": "Show that (1 + i)² is a purely imaginary number.", "e": "1.1"},
    {"q": "Find the values of x and y if (x + yi)(2 − i) = 7 + 4i.", "e": "1.2"},
    {"q": "Write the complex number z = 1 − i in polar (trigonometric) form.", "e": "1.5"},
    {"q": "Simplify i¹³ + i²⁷ + i⁴⁰.", "e": "1.1"},
    {"q": "Find the square roots of −16.", "e": "1.2"},
    {"q": "If z₁ = 4 + 3i and z₂ = 2 − i, compute z₁/z₂.", "e": "1.1"},
    {"q": "Find the square roots of 5 + 12i.", "e": "1.2"},
    {"q": "Solve the equation z² + 4z + 13 = 0 in the complex number system.", "e": "1.3"},
    {"q": "Factorise z² − 2z + 5 into linear factors over the complex numbers.", "e": "1.3"},
    {"q": "If 3 + i is one root of z² − 6z + k = 0, find the other root and the value of k.", "e": "1.3"},
    {"q": "If ω is a complex cube root of unity, show that 1 + ω + ω² = 0.", "e": "1.4"},
    {"q": "If ω is a complex cube root of unity, find the value of ω¹⁰⁰ + ω²⁰⁰.", "e": "1.4"},
    {"q": "If ω is a complex cube root of unity, prove that (1 − ω + ω²)(1 + ω − ω²) = 4.", "e": "1.4"},
    {"q": "Express the complex number z = −1 − i in polar (trigonometric) form.", "e": "1.5"}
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
    {"q": "If f(x) = x² − 3x + 2, find f(−2) and f(0).", "e": "2.1"},
    {"q": "Find the domain of f(x) = 1/(x − 3).", "e": "2.1"},
    {"q": "Find the range of f(x) = |x| for x ∈ ℝ.", "e": "2.1"},
    {"q": "If f(x) = 2x + 1 and g(x) = x², find (f ∘ g)(3).", "e": "2.1"},
    {"q": "Determine whether f(x) = x³ is an even or an odd function.", "e": "2.1"},
    {"q": "Find the inverse of f(x) = (x − 1)/2.", "e": "2.1"},
    {"q": "If f(x) = √(x − 1), state its domain and range.", "e": "2.1"},
    {"q": "Show that f(x) = 3x + 5 is a one-to-one function.", "e": "2.1"},
    {"q": "If f(x) = x² and g(x) = x + 4, find (g ∘ f)(x) and (f ∘ g)(x).", "e": "2.1"},
    {"q": "Find f⁻¹(x) for f(x) = 2x − 7 and verify that f(f⁻¹(x)) = x.", "e": "2.1"},
    {"q": "Sketch the graph of y = |x − 2|.", "e": "2.2"},
    {"q": "If f(x + 1) = x² + 3x, find f(2).", "e": "2.1"},
    {"q": "Find the x-intercept and the y-intercept of the graph of y = 3x − 6, and sketch the line.", "e": "2.2"},
    {"q": "Find the point of intersection of the graphs of f(x) = 2x + 1 and g(x) = −x + 7.", "e": "2.2"}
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
    {"q": "Write the quadratic function f(x) = x² − 6x + 5 in the form (x − h)² + k.", "e": "3.1"},
    {"q": "Find the vertex of the parabola y = x² + 4x + 1.", "e": "3.1"},
    {"q": "Find the discriminant of 2x² − 3x + 5 and state the nature of its roots.", "e": "3.1"},
    {"q": "For what value of k does x² + kx + 9 = 0 have equal roots?", "e": "3.1"},
    {"q": "Find the sum and product of the roots of 3x² − 5x − 2 = 0.", "e": "3.1"},
    {"q": "If α and β are the roots of x² − 7x + 10 = 0, find α² + β².", "e": "3.1"},
    {"q": "Form the quadratic equation whose roots are 3 and −4.", "e": "3.1"},
    {"q": "Find the maximum or minimum value of f(x) = −x² + 6x − 2.", "e": "3.1"},
    {"q": "Find the x-intercepts of the graph of y = 2x² − x − 6.", "e": "3.1"},
    {"q": "If one root of x² + px + 12 = 0 is 3, find the other root and the value of p.", "e": "3.1"},
    {"q": "Determine the nature of the roots of x² − 4x + 4 = 0.", "e": "3.1"},
    {"q": "Find the axis of symmetry of the parabola y = −2x² + 8x − 3.", "e": "3.1"},
    {"q": "Solve the equation √(x + 4) = x − 2 and write the solution set.", "e": "3.2"},
    {"q": "Solve the equation x/(x − 1) + (x − 1)/x = 5/2.", "e": "3.2"},
    {"q": "Solve the equation 6/x = x − 1 and write the solution set.", "e": "3.2"}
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
    {"q": "If A = [[2, −1], [3, 4]], find 3A and Aᵀ.", "e": "4.1"},
    {"q": "Find x if [[x, 5], [2, 3]] is a singular matrix.", "e": "4.2"},
    {"q": "If A = [[1, 2], [0, 3]] and B = [[2, 0], [1, 1]], compute AB.", "e": "4.1"},
    {"q": "Find the determinant of [[5, −2], [3, 4]].", "e": "4.2"},
    {"q": "Write the adjoint of A = [[2, 1], [5, 3]].", "e": "4.3"},
    {"q": "If A is a 3×2 matrix and B is a 2×4 matrix, state the order of AB and of BA (if defined).", "e": "4.1"},
    {"q": "Find the inverse of [[4, 7], [2, 6]] if it exists.", "e": "4.3"},
    {"q": "Show that [[1, 2], [2, 4]] has no inverse.", "e": "4.3"},
    {"q": "Evaluate the determinant | 1 2 3; 0 1 4; 5 6 0 |.", "e": "4.2"},
    {"q": "If A = [[a, b], [c, d]], write the condition for A to be invertible.", "e": "4.3"}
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
    {"q": "Resolve (5x + 7)/((x + 1)(x + 2)) into partial fractions.", "e": "5.1"},
    {"q": "Resolve 1/(x(x − 1)) into partial fractions.", "e": "5.1"},
    {"q": "Resolve (3x − 2)/((x − 2)(x + 3)) into partial fractions.", "e": "5.1"},
    {"q": "Resolve x/((x + 1)(x − 1)) into partial fractions.", "e": "5.1"},
    {"q": "Resolve (2x + 1)/(x² − 5x + 6) into partial fractions.", "e": "5.1"},
    {"q": "Resolve 1/(x² − 1) into partial fractions.", "e": "5.1"},
    {"q": "Resolve (3x + 5)/((x − 1)²) into partial fractions.", "e": "5.2"},
    {"q": "Resolve (x + 1)/((x − 2)(x² + 1)) into partial fractions.", "e": "5.2"},
    {"q": "Resolve (2x² + 3)/((x + 1)(x² + 4)) into partial fractions.", "e": "5.2"}
  ],
  long: [
    { a: "Resolve (x² + 3x + 1)/((x − 1)(x − 2)(x − 3)) into partial fractions.", b: "Hence write the fraction as a sum of three simple fractions and verify by recombining." },
    { a: "Resolve (2x² + 5x − 1)/((x + 1)(x − 2)²) into partial fractions.", b: "State the form of partial fractions for (3x + 1)/((x² + 1)(x − 1)) (no need to find all constants)." },
    { a: "Resolve (x³ + 2x + 3)/(x² − 1) into partial fractions (first divide, as the fraction is improper).", b: "Resolve 7/((x − 1)(x² + 4)) into partial fractions." }
  ]
},
6: { /* Sequences and Series */
  short: [
    {"q": "Find the 15th term of the A.P. 2, 5, 8, …", "e": "6.2"},
    {"q": "If the 5th term of an A.P. is 17 and the common difference is 3, find the first term.", "e": "6.2"},
    {"q": "Find the sum of the first 20 terms of the A.P. 3, 7, 11, …", "e": "6.4"},
    {"q": "Find the 8th term of the G.P. 3, 6, 12, …", "e": "6.5"},
    {"q": "Find the sum of the first 6 terms of the G.P. 2, 6, 18, …", "e": "6.7"},
    {"q": "Find the sum to infinity of the G.P. 1, 1/3, 1/9, …", "e": "6.7"},
    {"q": "Insert two arithmetic means between 4 and 16.", "e": "6.3"},
    {"q": "If a = 5, d = −2, find S₁₀ of the A.P.", "e": "6.4"},
    {"q": "If aₙ = 3n − 2, find a₁, a₅ and a₁₀.", "e": "6.1"},
    {"q": "Find the next two terms of the sequence 1, 4, 9, 16, … and write down its nth term.", "e": "6.1"},
    {"q": "A sequence is defined by a₁ = 3 and aₙ₊₁ = 2aₙ − 1. Write its first four terms.", "e": "6.1"},
    {"q": "Which term of the A.P. 5, 11, 17, … is 119?", "e": "6.2"},
    {"q": "Find the A.M. between 7 and 25.", "e": "6.3"},
    {"q": "Insert three arithmetic means between 2 and 26.", "e": "6.3"},
    {"q": "Find the sum of the first 15 terms of the A.P. 4, 9, 14, …", "e": "6.4"},
    {"q": "Find the 6th term of the G.P. 5, 10, 20, …", "e": "6.5"},
    {"q": "Which term of the G.P. 2, 6, 18, … is 486?", "e": "6.5"},
    {"q": "Find the G.M. between 5 and 20.", "e": "6.6"},
    {"q": "Insert two geometric means between 4 and 108.", "e": "6.6"},
    {"q": "If the G.M. between a and 16 is 8, find the value of a.", "e": "6.6"},
    {"q": "Find the sum of the first 5 terms of the G.P. 3, 6, 12, …", "e": "6.7"},
    {"q": "Find the 4th term of the arithmetico-geometric sequence whose A.P. part is 1, 2, 3, … and whose G.P. part is 1, 2, 4, …", "e": "6.8"},
    {"q": "Find the sum of the first three terms of the arithmetico-geometric sequence whose A.P. part is 2, 5, 8, … and whose G.P. part is 3, 6, 12, …", "e": "6.8"},
    {"q": "Find the sum to infinity of the series 1 + 2(1/2) + 3(1/4) + 4(1/8) + …", "e": "6.8"},
    {"q": "Find the 5th term of the H.P. 1/2, 1/4, 1/6, …", "e": "6.9"},
    {"q": "Find the H.M. between 4 and 12.", "e": "6.9"},
    {"q": "Insert one harmonic mean between 3 and 6, and write down the resulting H.P.", "e": "6.9"},
    {"q": "Find the sum of the squares of the first 6 natural numbers.", "e": "6.10"},
    {"q": "Find the sum of the cubes of the first 10 natural numbers: 1³ + 2³ + … + 10³.", "e": "6.10"},
    {"q": "Find the sum of the series 1×2 + 2×3 + 3×4 + … up to 4 terms.", "e": "6.10"},
    {"q": "A clock strikes once at 1 o'clock, twice at 2 o'clock, and so on. How many times does it strike in 12 hours?", "e": "6.11"},
    {"q": "A ball is dropped from a height of 20 m and rebounds to half the height each time. Find the total distance travelled by the ball until it comes to rest.", "e": "6.11"},
    {"q": "A man saves Rs. 200 in the first month and increases his savings by Rs. 50 every month. Find his total savings in one year.", "e": "6.11"}
  ],
  long: [
    { a: "The sum of the first n terms of an A.P. is 3n² + 5n. Find the first term, the common difference and the 10th term.", b: "Find n if the sum of the first n terms is 168." },
    { a: "In a G.P., the 3rd term is 24 and the 6th term is 192. Find the first term, the common ratio and S₈.", b: "Find the sum to infinity of the G.P. 8, 4, 2, …" },
    { a: "If the A.M. between two numbers is 13 and their G.M. is 12, find the two numbers.", b: "Insert three geometric means between 2 and 162." }
  ]
},
7: { /* Permutations and Combinations */
  short: [
    {"q": "Evaluate ⁷P₃ and ⁷C₃.", "e": "7.2"},
    {"q": "In how many ways can 5 students be seated in a row?", "e": "7.2"},
    {"q": "How many 3-digit numbers can be formed from the digits 1–6 without repetition?", "e": "7.2"},
    {"q": "Find n if ⁿC₂ = 21.", "e": "7.4"},
    {"q": "A committee of 3 is to be chosen from 6 men and 4 women. In how many ways can it be formed with exactly 2 men?", "e": "7.4"},
    {"q": "Find the number of diagonals of a hexagon.", "e": "7.4"},
    {"q": "In how many ways can the letters of the word 'MATHS' be arranged?", "e": "7.2"},
    {"q": "If a coin is tossed 3 times, how many outcomes are possible?", "e": "7.1"},
    {"q": "Evaluate 8!/(5! × 3!).", "e": "7.1"},
    {"q": "Simplify (n + 2)!/n! and evaluate the result for n = 4.", "e": "7.1"},
    {"q": "In how many ways can the letters of the word 'BANANA' be arranged?", "e": "7.3"},
    {"q": "Find the number of arrangements of the letters of the word 'LEVEL'.", "e": "7.3"},
    {"q": "How many different numbers can be formed with the digits 1, 1, 2, 3, using all the digits?", "e": "7.3"}
  ],
  long: [
    { a: "In how many ways can a committee of 5 be formed from 7 boys and 5 girls so that it contains at least 3 girls?", b: "In how many of these ways is a particular girl always included?" },
    { a: "Find the number of permutations of the letters of the word 'BOOKKEEPER'.", b: "How many of these permutations begin with B?" },
    { a: "A bag contains 5 red and 4 black balls. Two balls are drawn at random. Find the probability that both are red.", b: "Find the probability that one is red and one is black." }
  ]
},
8: { /* Mathematical Induction and Binomial Theorem */
  short: [
    {"q": "Prove by induction that 1 + 2 + … + n = n(n + 1)/2 for the inductive step (assume true for n = k).", "e": "8.1"},
    {"q": "Find the 5th term in the expansion of (x + 2)⁶.", "e": "8.2"},
    {"q": "Find the coefficient of x³ in (1 + x)⁷.", "e": "8.2"},
    {"q": "Expand (2x − 1)⁴ using the binomial theorem.", "e": "8.2"},
    {"q": "Find the middle term in the expansion of (x + 1/x)⁶.", "e": "8.2"},
    {"q": "State the general term Tᵣ₊₁ in the expansion of (a + b)ⁿ.", "e": "8.2"},
    {"q": "Prove by mathematical induction that 1 + 3 + 5 + … + (2n − 1) = n² for all n ≥ 1.", "e": "8.1"},
    {"q": "Prove by mathematical induction that 1 + 2 + 4 + … + 2ⁿ⁻¹ = 2ⁿ − 1 for all n ≥ 1.", "e": "8.1"},
    {"q": "Write the first four terms in the expansion of (1 + x)^(1/2), stating the condition for which the expansion is valid.", "e": "8.3"},
    {"q": "Find the coefficient of x² in the expansion of (1 − x)⁻².", "e": "8.3"},
    {"q": "State the condition for the validity of the expansion of (1 + 4x)^(1/2), and write its first three terms.", "e": "8.3"},
    {"q": "Using the binomial theorem, find the value of (1.01)³ correct to 4 decimal places.", "e": "8.4"},
    {"q": "Find the approximate value of √101 correct to 3 decimal places, using the binomial theorem.", "e": "8.4"},
    {"q": "Evaluate (0.98)³ approximately, using the first three terms of the binomial expansion.", "e": "8.4"}
  ],
  long: [
    { a: "Prove by mathematical induction that 1² + 2² + … + n² = n(n + 1)(2n + 1)/6 for all n ≥ 1.", b: "Hence find the sum of the squares of the first 10 natural numbers." },
    { a: "Find the term independent of x in the expansion of (x² + 1/x)⁹.", b: "Find the coefficient of x⁴ in (1 − 2x)⁷." },
    { a: "Prove by induction that 7ⁿ − 2ⁿ is divisible by 5 for all n ≥ 1.", b: "Using the binomial theorem, evaluate (1.02)⁵ correct to 3 decimal places." }
  ]
},
9: { /* Division of Polynomials */
  short: [
    {"q": "Divide x³ − 3x² + 5x − 3 by (x − 1) using synthetic division and write the remainder.", "e": "9.1"},
    {"q": "Find the remainder when x⁴ + 2x³ − x + 5 is divided by (x + 2).", "e": "9.2"},
    {"q": "Use the factor theorem to check whether (x − 2) is a factor of x³ − 3x² + 4x − 12.", "e": "9.2"},
    {"q": "If x³ + ax² + bx + 6 has factor (x − 2) and remainder 3 when divided by (x − 1), find a.", "e": "9.2"},
    {"q": "Divide 2x³ − 5x² + x + 2 by (2x − 1) and state the quotient.", "e": "9.1"},
    {"q": "For what value of k is (x + 1) a factor of x³ + kx² − x − 2?", "e": "9.2"},
    {"q": "Divide x⁴ − 3x² + 2 by (x − 1) using synthetic division, and write the quotient and the remainder.", "e": "9.1"}
  ],
  long: [
    { a: "If x³ − 3x² + kx + 4 is divisible by (x − 2), find k, and then factorise the cubic completely.", b: "Hence solve x³ − 3x² + kx + 4 = 0 with the value of k found." },
    { a: "Divide x⁴ − 2x³ + 3x² − 4x + 1 by (x² − 1) and write the result in the form dividend = divisor × quotient + remainder.", b: "Find the remainder when the same polynomial is divided by (x − 1) using the remainder theorem, and verify it from part (a)." },
    { a: "Verify that (x − 2) is a factor of x³ + 3x² − 6x − 8, and factorise the cubic completely.", b: "Find all roots of x³ + 3x² − 6x − 8 = 0." }
  ]
},
10: { /* Trigonometric Identities */
  short: [
    {"q": "If sin θ = 3/5 and θ is acute, find cos θ and tan θ.", "e": "10.1"},
    {"q": "Prove that (1 − cos²θ)/sin θ = sin θ.", "e": "10.1"},
    {"q": "Express sin 75° as a sum of angles and find its exact value.", "e": "10.2"},
    {"q": "If tan θ = 4/3, find the value of (sin θ + cos θ)/(sin θ − cos θ).", "e": "10.1"},
    {"q": "Simplify: (sin θ + cos θ)² + (sin θ − cos θ)².", "e": "10.1"},
    {"q": "Find the exact value of cos 15°.", "e": "10.2"},
    {"q": "If sin α = 1/3 (α acute), find sin 2α.", "e": "10.3"},
    {"q": "Prove that tan θ + cot θ = sec θ cosec θ.", "e": "10.1"},
    {"q": "If tan A = 1/2 and tan B = 1/3, find the value of tan(A + B).", "e": "10.2"},
    {"q": "If cos α = 12/13 and α is acute, find sin 2α and cos 2α.", "e": "10.3"},
    {"q": "Find the value of 2 sin 15° cos 15° without using a calculator.", "e": "10.3"},
    {"q": "Express 2 sin 50° cos 30° as a sum of sines.", "e": "10.4"},
    {"q": "Express sin 70° + sin 30° as a product of trigonometric ratios.", "e": "10.4"},
    {"q": "Find the exact value of sin 75° − sin 15°.", "e": "10.4"}
  ],
  long: [
    { a: "Prove that sin 3θ = 3 sin θ − 4 sin³θ.", b: "Hence find the value of sin 3θ when sin θ = 1/2, without finding θ." },
    { a: "If A + B = 45°, prove that (1 + tan A)(1 + tan B) = 2.", b: "Hence evaluate (1 + tan 10°)(1 + tan 35°)." },
    { a: "Express 3 sin x + 4 cos x in the form R sin(x + α), finding R and α.", b: "Hence find the maximum and minimum values of 3 sin x + 4 cos x." }
  ]
},
11: { /* Trigonometric Functions and their Graphs */
  short: [
    {"q": "State the period and amplitude of y = 3 sin 2x.", "e": "11.2"},
    {"q": "Find the period of y = cos(x/2).", "e": "11.2"},
    {"q": "Sketch one cycle of y = sin x for 0 ≤ x ≤ 2π and mark its maximum and minimum points.", "e": "11.2"},
    {"q": "State the domain and range of y = tan x.", "e": "11.1"},
    {"q": "Find the general solution of sin x = 1/2.", "e": "11.2"},
    {"q": "Find the maximum value of y = 2 + 5 cos x.", "e": "11.3"},
    {"q": "Determine whether f(x) = sin x + cos x is an even function, an odd function, or neither.", "e": "11.1"},
    {"q": "State, with a reason, whether f(x) = tan x is an even or an odd function.", "e": "11.1"},
    {"q": "Find the maximum and minimum values of y = 5 sin x − 12 cos x.", "e": "11.3"},
    {"q": "Find the range of y = 3 − 2 sin x.", "e": "11.3"}
  ],
  long: [
    { a: "Draw the graph of y = 2 sin x for 0 ≤ x ≤ 2π, showing amplitude, period and intercepts.", b: "From the graph, solve 2 sin x = 1 for 0 ≤ x ≤ 2π." },
    { a: "Draw the graph of y = cos 2x for 0 ≤ x ≤ 2π and state its period and range.", b: "How many solutions does cos 2x = 0 have in [0, 2π]?" },
    { a: "Sketch the graph of y = tan x in the interval (−π, π), marking its asymptotes.", b: "State why tan x is not defined at x = π/2 and describe the behaviour of the graph near this value." }
  ]
},
12: { /* Limit and Continuity */
  short: [
    {"q": "Evaluate lim (x→2) (x² − 4)/(x − 2).", "e": "12.2"},
    {"q": "Evaluate lim (x→0) sin 3x / x.", "e": "12.3"},
    {"q": "Evaluate lim (x→3) (2x² − 5x − 3)/(x − 3).", "e": "12.2"},
    {"q": "Evaluate lim (x→∞) (3x² + 2)/(x² − 5).", "e": "12.3"},
    {"q": "Find the value of k so that f(x) = (x² − 9)/(x − 3) for x ≠ 3, and f(3) = k, is continuous at x = 3.", "e": "12.3"},
    {"q": "Evaluate lim (x→0) (eˣ − 1)/x and lim (x→0) (1 − cos x)/x².", "e": "12.3"},
    {"q": "Evaluate lim (n→∞) (3n + 1)/(n + 2).", "e": "12.1"},
    {"q": "Evaluate lim (n→∞) (2n² + 3)/(n² − 1).", "e": "12.1"},
    {"q": "Determine whether the sequence aₙ = (−1)ⁿ has a limit as n → ∞. Give a reason.", "e": "12.1"},
    {"q": "For f(x) = 2x + 1 when x < 1 and f(x) = 5 when x ≥ 1, find the left-hand and right-hand limits of f at x = 1, and state whether lim (x→1) f(x) exists.", "e": "12.2"}
  ],
  long: [
    { a: "Evaluate lim (x→1) (x³ − 1)/(x² − 1).", b: "Evaluate lim (x→0) (√(1 + x) − 1)/x." },
    { a: "Discuss the continuity of f(x) = (x² − 1)/(x − 1) at x = 1. If discontinuous, state the type and how it can be made continuous.", b: "Find lim (x→−2) (x³ + 8)/(x + 2)." },
    { a: "Prove from first principles (ε-definition not required; use standard limits) that lim (x→0) sin x / x = 1 for the case of the squeeze argument outline, and hence evaluate lim (x→0) (sin 5x)/(sin 2x).", b: "Evaluate lim (x→∞) (2x³ − x + 7)/(5x³ + 3x²)." }
  ]
},
13: { /* Differentiation */
  short: [
    {"q": "Find dy/dx if y = x⁵ − 3x³ + 2x.", "e": "13.2"},
    {"q": "Find dy/dx if y = (x² + 1)(x − 3).", "e": "13.2"},
    {"q": "Find dy/dx if y = sin x + eˣ.", "e": "13.2"},
    {"q": "Find dy/dx if y = (3x + 2)/(x − 1).", "e": "13.2"},
    {"q": "If y = x³, find d²y/dx².", "e": "13.2"},
    {"q": "Find dy/dx if y = √(x² + 1).", "e": "13.2"},
    {"q": "If y = ln(x² + 1), find dy/dx.", "e": "13.2"},
    {"q": "Find the equation of the tangent to y = x² at the point (2, 4).", "e": "13.3"},
    {"q": "Differentiate y = x² from first principles, using the definition of the derivative.", "e": "13.1"},
    {"q": "Find, from first principles, the derivative of f(x) = 1/x.", "e": "13.1"},
    {"q": "Using the definition of the derivative, find dy/dx when y = √x.", "e": "13.1"},
    {"q": "A particle moves so that s(t) = t² + 4t, where s is in metres and t in seconds. Find its velocity at t = 3.", "e": "13.3"},
    {"q": "Find the equation of the normal to the curve y = x² at the point (2, 4).", "e": "13.3"}
  ],
  long: [
    { a: "Differentiate y = x³ from first principles (definition of derivative).", b: "Hence find the gradient of the curve y = x³ at x = 2 and the equation of the normal at that point." },
    { a: "Find the maximum and minimum values of f(x) = x³ − 3x² − 9x + 5 using the second derivative test.", b: "Find the points of inflection of f, if any." },
    { a: "If y = e^(2x) sin 3x, find dy/dx.", b: "If x = t² + 1 and y = t³ − t, find dy/dx in terms of t and its value at t = 1." }
  ]
},
14: { /* Vectors in Space */
  short: [
    {"q": "If a = 2i + 3j − k and b = i − j + 4k, find a + b and |a|.", "e": "14.1"},
    {"q": "Find the unit vector in the direction of 6i − 2j + 3k.", "e": "14.1"},
    {"q": "Find a · b if a = (1, 2, 3) and b = (4, −5, 6).", "e": "14.2"},
    {"q": "Find the angle between a = i + j and b = i − j.", "e": "14.2"},
    {"q": "Find a × b for a = 2i + j and b = i + 3k.", "e": "14.3"},
    {"q": "Find the direction cosines of the vector 2i + 2j + k.", "e": "14.1"},
    {"q": "Find the value of λ if a = λi + 2j is perpendicular to b = 3i − j.", "e": "14.2"},
    {"q": "Find the area of the parallelogram whose adjacent sides are a = 3i + j and b = i + 2j.", "e": "14.3"},
    {"q": "Find a unit vector perpendicular to both a = i + j and b = i − j.", "e": "14.3"},
    {"q": "Find the volume of the parallelepiped whose edges are a = 2i + j, b = j + k and c = k + 2i.", "e": "14.4"},
    {"q": "Show that the vectors a = (1, 0, 0), b = (0, 1, 0) and c = (1, 1, 0) are coplanar.", "e": "14.4"},
    {"q": "Find the volume of the tetrahedron whose adjacent edges are a = (2, 1, 0), b = (0, 3, 1) and c = (1, 0, 2).", "e": "14.4"}
  ],
  long: [
    { a: "If a = 3i − j + 2k and b = 2i + 3j − k, find a × b and verify that a × b is perpendicular to both a and b.", b: "Find the area of the parallelogram whose adjacent sides are a and b." },
    { a: "Find the volume of the parallelepiped whose edges are a = i + 2j + 3k, b = 2i − j + k, c = i + j − 2k using the scalar triple product.", b: "Are the vectors a, b, c coplanar? Justify using the result." },
    { a: "Find the projection of a = 4i − 3j + k on b = 2i + j − 2k.", b: "Find a unit vector perpendicular to both a = i + j + k and b = i − j + k." }
  ]
}
};
