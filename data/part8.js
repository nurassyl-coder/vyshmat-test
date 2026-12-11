window.QUESTIONS_PARTS = window.QUESTIONS_PARTS || [];
window.QUESTIONS_PARTS.push([
  // ==================== PAGE 120-121 ====================
  {
    topic: "integrals",
    q: "$\\int [f(x) + g(x)]dx = $",
    variants: [
      "$\\int f(x) \\cdot g(x)dx + C$",
      "$\\int f(x)dx \\cdot \\int g(x)dx + C$",
      "$\\int f(x)dx + \\int g(x)dx$",
      "$f'(x) + g'(x)$",
      "$\\int f(x)dx - \\int g(x)dx$"
    ],
    correct: 2
  },
  {
    topic: "integrals",
    q: "Егер $\\int f(x)dx = F(x) + C$, онда $\\int f(ax)dx = $",
    variants: [
      "$aF(ax) + C$",
      "$aF(x) + C$",
      "$\\frac{1}{a}F(x) + C$",
      "$\\frac{1}{a}F(ax) + C$",
      "$\\frac{1}{a}F\\left(\\frac{x}{a}\\right) + C$"
    ],
    correct: 3
  },
  {
    topic: "integrals",
    q: "Егер $\\int f(x)dx = F(x) + C$, онда $\\int f(x + b)dx = $",
    variants: [
      "$F(x - b) + C$",
      "$F(x) + C$",
      "$F(x + b) + C$",
      "$\\frac{1}{b}F(x) + C$",
      "$bF(x + b) + C$"
    ],
    correct: 2
  },
  {
    topic: "integrals",
    q: "Егер $\\int f(x)dx = F(x) + C$, онда $\\int f(ax + b)dx = $",
    variants: [
      "$F(ax + b) + C$",
      "$\\frac{1}{a}F(x) + C$",
      "$\\frac{1}{a}F(ax + b) + C$",
      "$F(x) + C$",
      "$abF(ax + b) + C$"
    ],
    correct: 2
  },
  // ==================== PAGE 122 ====================
  {
    topic: "integrals",
    q: "Анықталмаған интегралдың туындысы $\\left(\\int f(x)dx\\right)' = $",
    variants: ["$F(x) + C$", "$f(x) + C$", "$f'(x)$", "$f'(x) + C$", "$f(x)$"],
    correct: 4
  },
  {
    topic: "integrals",
    q: "Егер $m \\neq -1$, онда $\\int x^m dx = $",
    variants: [
      "$x^{m+1} + C$",
      "$\\frac{x^{m-1}}{m - 1} + C$",
      "$mx^{m-1} + C$",
      "$\\frac{x^{m+1}}{m + 1} + C$",
      "$\\frac{x^m}{\\ln x} + C$"
    ],
    correct: 3
  },
  {
    topic: "integrals",
    q: "Егер $a > 0, a \\neq 1$, онда $\\int a^x dx = $",
    variants: [
      "$a^{x+1} + C$",
      "$\\frac{a^{x+1}}{x + 1} + C$",
      "$\\frac{a^x}{\\ln a} + C$",
      "$a^x + C$",
      "$\\frac{a^{x-1}}{x - 1} + C$"
    ],
    correct: 2
  },
  // ==================== PAGE 123 ====================
  {
    topic: "integrals",
    q: "Егер $|x| \\neq |a|$, онда $\\int \\frac{dx}{x^2 - a^2} = $",
    variants: [
      "$\\frac{1}{a}\\operatorname{arctg}\\frac{x}{a} + C$",
      "$\\frac{1}{a}\\arcsin\\frac{x}{a} + C$",
      "$\\frac{1}{a}\\arccos\\frac{x}{a} + C$",
      "$-\\frac{1}{a}\\arcsin\\frac{x}{a} + C$",
      "$\\frac{1}{2a}\\ln\\left|\\frac{x - a}{x + a}\\right| + C$"
    ],
    correct: 4
  },
  {
    topic: "integrals",
    q: "Егер $|x| < |a|$, онда $\\int \\frac{dx}{\\sqrt{a^2 - x^2}} = $",
    variants: [
      "$\\arcsin\\frac{x}{a} + C$",
      "$\\arccos x + C$",
      "$\\operatorname{arctg}\\frac{x}{a} + C$",
      "$\\arcsin x + C$",
      "$\\frac{1}{2a}\\ln\\left|\\frac{x - a}{x + a}\\right| + C$"
    ],
    correct: 0
  },
  // ==================== PAGE 124 ====================
  {
    topic: "integrals",
    q: "Егер $u(x), v(x)$ – дифференциалданатын функциялар, онда $\\int u\\,dv = $",
    variants: [
      "$\\int v\\,du + C$",
      "$uv + \\int v\\,du + C$",
      "$u \\int dv + C$",
      "$uv - \\int v\\,du + C$",
      "$uv - \\int u\\,dv + C$"
    ],
    correct: 3
  },
  {
    topic: "integrals",
    q: "$F(x)$ – $f(x)$ функциясының $[a, b]$ кесіндісіндегі алғашқы функциясы және осы аралықта дифференциалданатын болса, онда:",
    variants: [
      "$F'(x) = C, \\; \\forall x \\in [a, b]$",
      "$F'(x) = f'(x), \\; \\forall x \\in [a, b]$",
      "$F(x) = f'(x), \\; \\forall x \\in [a, b]$",
      "$F'(x) = f(x), \\; \\forall x \\in [a, b]$",
      "$F'(x) = 0, \\; \\forall x \\in [a, b]$"
    ],
    correct: 3
  },
  {
    topic: "integrals",
    q: "$\\int dF(x) = $",
    variants: ["$F'(x)$", "$F(x) + C$", "$C$", "$1$", "$-F(x) + C$"],
    correct: 1
  },
  {
    topic: "integrals",
    q: "$\\int k \\cdot f(x)dx = $",
    variants: [
      "$k f(x)$",
      "$k \\int f(x)dx + C$",
      "$k^2 f(x)$",
      "$\\frac{1}{k} \\int k f(x)dx + C$",
      "$\\int f(x)dx + C$"
    ],
    correct: 1
  },
  // ==================== PAGE 125 ====================
  {
    topic: "integrals",
    q: "$\\int [f(x) + g(x)]dx = $",
    variants: [
      "$\\int f(x)dx + \\int g(x)dx$",
      "$\\int f(x) \\cdot g(x)dx$",
      "$\\int f(x)dx \\cdot \\int g(x)dx$",
      "$f(x) + g(x)$",
      "$f'(x) + g'(x)$"
    ],
    correct: 0
  },
  {
    topic: "integrals",
    q: "Егер $a > 0, a \\neq 1$, онда $\\int a^x dx = $",
    variants: [
      "$\\frac{a^x}{\\ln a} + C$",
      "$a^x + C$",
      "$\\frac{a^{x+1}}{x + 1} + C$",
      "$a^{x-1} + C$",
      "$\\frac{a^{x-1}}{x - 1} + C$"
    ],
    correct: 0
  },
  {
    topic: "integrals",
    q: "$\\int \\frac{dx}{x^2 + a^2} = $",
    variants: [
      "$\\operatorname{arctg}\\frac{x}{a} + C$",
      "$\\frac{1}{a}\\operatorname{arctg}\\frac{x}{a} + C$",
      "$a \\cdot \\operatorname{arctg} x + C$",
      "$\\frac{1}{a}\\operatorname{arctg} x + C$",
      "$a \\cdot \\operatorname{arcctg}\\frac{x}{a} + C$"
    ],
    correct: 1
  },
  // ==================== PAGE 126 ====================
  {
    topic: "integrals",
    q: "$\\int \\frac{dx}{\\cos^2 x} = $",
    variants: [
      "$\\operatorname{ctg} x + C$",
      "$-\\operatorname{ctg} x + C$",
      "$\\operatorname{tg}^2 x + C$",
      "$\\operatorname{tg} x + C$",
      "$-\\operatorname{ctg}^2 x + C$"
    ],
    correct: 3
  },
  {
    topic: "integrals",
    q: "$\\int \\frac{dx}{\\sin^2 x} = $",
    variants: [
      "$-\\operatorname{tg} x + C$",
      "$-\\operatorname{ctg} x + C$",
      "$\\operatorname{tg} x + C$",
      "$\\operatorname{ctg} x + C$",
      "$\\operatorname{arcctg} x + C$"
    ],
    correct: 1
  },
  {
    topic: "integrals",
    q: "$\\int \\frac{dx}{\\sqrt{x}} = $",
    variants: [
      "$\\sqrt{x} + C$",
      "$x + C$",
      "$2\\sqrt{x} + C$",
      "$\\frac{2}{3}\\sqrt{x^3} + C$",
      "$-\\sqrt{x} + C$"
    ],
    correct: 2
  },
  // ==================== PAGE 127 ====================
  {
    topic: "integrals",
    q: "$\\int \\frac{dx}{x} = $",
    variants: [
      "$x + C$",
      "$\\sqrt{x} + C$",
      "$\\frac{1}{x} + C$",
      "$-\\frac{1}{x^2} + C$",
      "$\\ln|x| + C$"
    ],
    correct: 4
  },
  {
    topic: "integrals",
    q: "$\\int \\frac{dx}{\\sqrt{x^2 \\pm a^2}} = $",
    variants: [
      "$\\ln\\left|x + \\sqrt{x^2 \\pm a^2}\\right| + C$",
      "$\\ln\\sqrt{x^2 \\pm a^2} + C$",
      "$\\frac{1}{a}\\operatorname{arctg}\\frac{x}{a} + C$",
      "$\\arcsin\\frac{x}{a} + C$",
      "$\\frac{1}{2a}\\ln\\left|\\frac{x - a}{x + a}\\right| + C$"
    ],
    correct: 0
  },
  {
    topic: "integrals",
    q: "$\\int (\\sin^2 3x + \\cos^2 3x)dx$",
    variants: [
      "$x + c$",
      "$\\sin 3x + \\cos 3x + c$",
      "$-\\sin 3x + \\cos 3x + c$",
      "$x + 3 + c$",
      "$c$"
    ],
    correct: 0
  },
  // ==================== PAGE 128 ====================
  {
    topic: "integrals",
    q: "$\\int \\frac{4^x dx}{2^x} = $",
    variants: [
      "$\\frac{2^x}{\\ln 2} + c$",
      "$2^x \\ln 2 + c$",
      "$-2^x + c$",
      "$2^x + c$",
      "$-2^x \\ln 2 + c$"
    ],
    correct: 0
  },
  {
    topic: "integrals",
    q: "$\\int \\frac{x^2 + 2x + 1}{(x + 1)^3}dx = $",
    variants: [
      "$\\ln(x + 1) + c$",
      "$(x + 1)^2 + c$",
      "$(x + 1)^3 + c$",
      "$c - (x + 1)^2$",
      "$x + c$"
    ],
    correct: 0
  },
  {
    topic: "integrals",
    q: "$\\int \\frac{x^2 + 4x + 4}{(x + 2)^4}dx = $",
    variants: [
      "$c + \\frac{1}{x + 2}$",
      "$c - \\frac{1}{x + 2}$",
      "$c - \\frac{1}{(x + 2)^2}$",
      "$c - \\frac{1}{(x + 2)^4}$",
      "$c + \\frac{1}{\\sqrt{x + 2}}$"
    ],
    correct: 1
  },
  // ==================== PAGE 129 ====================
  {
    topic: "integrals",
    q: "Есепте: $\\int (3x^2 - 2x + 1)dx$",
    variants: [
      "$-x^3 + x^2 - x + C$",
      "$x^3 + x^2 - x + C$",
      "$x^3 + x^2 + x + C$",
      "$x^4 + x^6 + x^7 + C$",
      "$x^3 - x^2 + x + C$"
    ],
    correct: 4
  },
  {
    topic: "integrals",
    q: "$\\int \\sin 4x \\cos 4x\\,dx = $",
    variants: [
      "$C - \\frac{\\cos 8x}{16}$",
      "$C + \\frac{\\cos 8x}{16}$",
      "$C - \\frac{\\cos^2 4x}{4}$",
      "$C - \\frac{\\sin^2 4x}{4}$",
      "$C + \\sin 4z \\cos 4z$"
    ],
    correct: 0
  },
  {
    topic: "integrals",
    q: "$\\int \\frac{\\sin\\sqrt{x}}{\\sqrt{x}}dx = $",
    variants: [
      "$C + 2\\cos\\sqrt{x}$",
      "$C - \\cos 2\\sqrt{x}$",
      "$C - 2\\cos\\sqrt{x}$",
      "$C + \\cos 2\\sqrt{x}$",
      "$C + \\sin\\sqrt{x}$"
    ],
    correct: 2
  },
  // ==================== PAGE 130 ====================
  {
    topic: "integrals",
    q: "$\\int \\frac{e^{-\\sqrt{x}}}{\\sqrt{x}}dx = $",
    variants: [
      "$C + 2e^{\\sqrt{x}}$",
      "$C - 2e^{\\sqrt{x}}$",
      "$C - 2e^{-\\sqrt{x}}$",
      "$C + 2e^{-\\sqrt{x}}$",
      "$Ce^{\\sqrt{x}}$"
    ],
    correct: 2
  },
  {
    topic: "integrals",
    q: "Табыңыз: $\\int (2x + 1)\\cos(x^2 + x)dx$",
    variants: [
      "$\\sin(x^2 - x) + C$",
      "$\\cos(x^2 + x) + C$",
      "$\\cos(x^2 - x) + C$",
      "$\\sin(x^2 + x) + C$",
      "$C - \\cos(x^2 - x)$"
    ],
    correct: 3
  },
  {
    topic: "integrals",
    q: "$\\int \\frac{e^{\\operatorname{ctg} x}}{\\sin^2 x}dx = $",
    variants: [
      "$C + e^{\\operatorname{ctg} x}$",
      "$C - e^{-\\operatorname{ctg} x}$",
      "$C - e^{-\\sin x}$",
      "$C - e^{\\operatorname{ctg} x}$",
      "$C - e^{\\cos x}$"
    ],
    correct: 3
  },
  // ==================== PAGE 131 ====================
  {
    topic: "integrals",
    q: "Есепте: $\\int_1^e \\frac{\\ln^2 x}{x}dx$:",
    variants: ["1.", "–1/3.", "2/3.", "–2/3.", "1/3."],
    correct: 4
  },
  {
    topic: "integrals",
    q: "Есепте: $\\int_0^1 x e^{-x} dx$:",
    variants: [
      "$\\frac{e - 1}{e}$.",
      "$\\frac{e}{2}$.",
      "$e - 1$.",
      "$e - 2$.",
      "$\\frac{e - 2}{e}$."
    ],
    correct: 4 // [-xe^-x - e^-x]_0^1 = (-1/e - 1/e) - (0 - 1) = 1 - 2/e = (e-2)/e
  },
  {
    topic: "integrals",
    q: "Анықталмаған интегралды тап: $\\int \\frac{dx}{1 - 10x}$.",
    variants: [
      "$-\\frac{\\ln|1 - 10x|}{10} + C$.",
      "$\\ln|1 - 10x| + C$.",
      "$\\frac{1}{(1 - 10x)^2}$.",
      "$-\\frac{10}{1 - 10x} + C$.",
      "$\\ln\\frac{1}{(1 - 10x)} + C$."
    ],
    correct: 0
  },
  {
    topic: "integrals",
    q: "$x = 5, y = 0, y = x^2$ сызықтарымен шектелген фигураның ауданын тап:",
    variants: ["$\\frac{125}{3}$.", "$\\frac{120}{3}$.", "125.", "1/3.", "120."],
    correct: 0
  },
  // ==================== PAGE 132 ====================
  {
    topic: "integrals",
    q: "$x = 0, x = \\pi, y = 0, y = \\sin x$ сызықтарымен шектелген фигураның ауданын тап:",
    variants: ["2.", "1.", "–1.", "0.", "–2."],
    correct: 0
  },
  {
    topic: "integrals",
    q: "$\\int_1^2 (3x^2 - 2x + 6)dx = $",
    variants: ["10.", "$2\\frac{3}{4}$.", "2.", "3.", "4."],
    correct: 0 // [x^3 - x^2 + 6x]_1^2 = (8-4+12) - (1-1+6) = 16 - 6 = 10
  },
  {
    topic: "integrals",
    q: "$\\int_1^2 (1 - 2x - x^2)dx = $",
    variants: ["$2\\frac{3}{4}$.", "2.", "3.", "$-4\\frac{1}{3}$.", "4."],
    correct: 3 // [x - x^2 - x^3/3]_1^2 = (2-4-8/3) - (1-1-1/3) = -14/3 + 1/3 = -13/3 = -4 1/3
  },
  // ==================== PAGE 133 ====================
  {
    topic: "integrals",
    q: "$\\int_{-1}^2 (x^2 - 6x + 9)dx = $",
    variants: ["$2\\frac{3}{4}$.", "21.", "2.", "3.", "4."],
    correct: 1 // [(x-3)^3/3]_-1^2 = (-1/3) - (-64/3) = 63/3 = 21
  },
  {
    topic: "integrals",
    q: "$\\int_0^{\\pi/4} \\sin 2x\\,dx = $",
    variants: ["$2\\frac{3}{4}$.", "2.", "0,5.", "3.", "4."],
    correct: 2 // [-1/2 cos 2x]_0^(pi/4) = 0 - (-1/2) = 0.5
  },
  {
    topic: "integrals",
    q: "$\\int_0^{\\pi/3} \\frac{dx}{\\cos^2 x} = $",
    variants: ["$2\\frac{3}{4}$.", "2.", "3.", "4.", "$\\sqrt{3}$."],
    correct: 4
  },
  // ==================== PAGE 134 ====================
  {
    topic: "integrals",
    q: "$\\int_0^8 x \\sqrt[3]{x}\\,dx = $",
    variants: ["$54\\frac{6}{7}$.", "$2\\frac{3}{4}$.", "2.", "3.", "4."],
    correct: 0 // [3/7 x^(7/3)]_0^8 = 3/7 * 128 = 384/7 = 54 6/7
  },
  {
    topic: "integrals",
    q: "$\\int_1^4 \\left(2x - \\frac{2}{\\sqrt{x}}\\right)dx = $",
    variants: ["11.", "$2\\frac{3}{4}$.", "2.", "3.", "4."],
    correct: 0 // [x^2 - 4*sqrt(x)]_1^4 = (16-8) - (1-4) = 8 - (-3) = 11
  },
  {
    topic: "integrals",
    q: "$\\int_{-1}^0 \\sqrt{x + 1}\\,dx = $",
    variants: ["$2\\frac{3}{4}$.", "$\\frac{2}{3}$.", "2.", "3.", "4."],
    correct: 1
  },
  // ==================== PAGE 135 ====================
  {
    topic: "integrals",
    q: "$\\int_0^2 (1 + x)^2 dx = $",
    variants: ["$2\\frac{3}{4}$.", "$8\\frac{2}{3}$.", "2.", "3.", "4."],
    correct: 1 // [(1+x)^3/3]_0^2 = 27/3 - 1/3 = 26/3 = 8 2/3
  },
  {
    topic: "integrals",
    q: "$\\int_{0{,}5}^1 (4x - 3)^4 dx = $",
    variants: ["$\\frac{1}{10}$.", "$2\\frac{3}{4}$.", "2.", "3.", "4."],
    correct: 0 // [1/20 (4x-3)^5]_0.5^1 = 1/20 (1 - (-1)) = 2/20 = 1/10
  }
]);
