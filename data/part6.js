window.QUESTIONS_PARTS = window.QUESTIONS_PARTS || [];
window.QUESTIONS_PARTS.push([
  // ==================== PAGE 89 ====================
  {
    topic: "limits",
    q: "Бірінші тамаша шекті көрсетіңіз:",
    variants: [
      "$\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$",
      "$\\lim_{x \\to 1} \\frac{\\sin x}{x} = 0$",
      "$\\lim_{x \\to 0} \\frac{\\cos x}{x} = 1$",
      "$\\lim_{x \\to 1} \\frac{\\cos x}{x^2} = 0$",
      "$\\lim_{x \\to 0} \\frac{\\operatorname{tg} x}{x} = 1$"
    ],
    correct: 0
  },
  {
    topic: "limits",
    q: "Екінші тамаша шекті көрсетіңіз:",
    variants: [
      "$\\lim_{x \\to 1} \\frac{\\sin x}{x} = 0$",
      "$\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$",
      "$\\lim_{x \\to \\infty} (1 + x)^{\\frac{1}{x}} = e$",
      "$\\lim_{x \\to 0} (1 + x)^{\\frac{1}{x}} = e$",
      "$\\lim_{x \\to 1} (1 + x)^{\\frac{1}{x}} = 0$"
    ],
    correct: 3
  },
  {
    topic: "limits",
    q: "Екінші тамаша шекті көрсетіңіз:",
    variants: [
      "$\\lim_{x \\to 0} \\left(1 + \\frac{1}{x}\\right)^x = e$",
      "$\\lim_{x \\to 1} (1 + x)^{\\frac{1}{x}} = 1$",
      "$\\lim_{x \\to \\infty} \\left(1 + \\frac{1}{x}\\right)^x = e$",
      "$\\lim_{x \\to 0} \\left(1 + \\frac{1}{x}\\right)^x = 0$",
      "$\\lim_{x \\to 1} \\left(1 + \\frac{1}{x}\\right)^x = 1$"
    ],
    correct: 2
  },
  // ==================== PAGE 90 ====================
  {
    topic: "limits",
    q: "Шекті тап: $\\lim_{n \\to 1} \\frac{n^2 - 1}{n - 1}$:",
    variants: ["0.", "1.", "-1.", "2.", "$\\infty$."],
    correct: 3
  },
  {
    topic: "limits",
    q: "Шекті тап: $\\lim_{x \\to 2} (x^2 + 1)$",
    variants: ["4.", "3.", "5.", "1.", "0."],
    correct: 2
  },
  {
    topic: "limits",
    q: "Шекті тап: $\\lim_{x \\to \\infty} \\frac{5x - 6}{2x + 8}$:",
    variants: ["0.", "$\\infty$.", "5.", "$\\frac{2}{5}$.", "$\\frac{5}{2}$."],
    correct: 4
  },
  // ==================== PAGE 91 ====================
  {
    topic: "limits",
    q: "Шекті тап: $\\lim_{x \\to 0} \\frac{4x}{\\sin 2x} = ?$",
    variants: ["$\\frac{2}{3}$.", "-1.", "7.", "$\\frac{3}{4}$.", "2."],
    correct: 4
  },
  {
    topic: "limits",
    q: "Шекті тап: $\\lim_{x \\to 6} \\frac{x - 6}{x^2 - 36}$:",
    variants: ["$\\frac{1}{12}$.", "1.", "12.", "6.", "-6."],
    correct: 0
  },
  {
    topic: "limits",
    q: "$f(x) = \\varphi^2; \\; \\varphi(x) = x - 1$ функциялары берілсін. $f(\\varphi(x))$ күрделі функциясын құраңыз:",
    variants: ["$x^2 - 1$", "$x^2 - 2x + 1$", "$x^2 \\cdot (x - 1)^2$", "$x^2 + x - 1$", "$x^3 - 1$"],
    correct: 1
  },
  {
    topic: "limits",
    q: "Шекті есептеңіз: $\\lim_{x \\to \\infty} \\frac{x^2 - 4}{5x^2 + 1}$",
    variants: ["1/5", "5", "0", "1", "1/4"],
    correct: 0
  },
  // ==================== PAGE 92 ====================
  {
    topic: "limits",
    q: "Шекті есептеңіз: $\\lim_{x \\to 0} \\frac{\\arcsin x}{x} = $",
    variants: ["0", "1", "1/2", "$e$", "$1/e$"],
    correct: 1
  },
  {
    topic: "limits",
    q: "Шекті есептеңіз: $\\lim_{x \\to \\infty} \\left(\\frac{x + 2}{x}\\right)^x = $",
    variants: ["$e^2$", "$e$", "$\\infty$", "0", "1"],
    correct: 0
  },
  {
    topic: "limits",
    q: "Лопиталь ережесін пайдаланып шекті есептеңіз: $\\lim_{x \\to 1} \\frac{x^2 - 1}{\\ln x}$",
    variants: ["0", "1", "2", "-2", "-1"],
    correct: 2 // 2x / (1/x) = 2x^2 -> 2
  },
  {
    topic: "limits",
    q: "Шекті есептеңіз: $\\lim_{x \\to 2} \\frac{x^2 - 5x + 6}{x^2 - 12x + 20}$",
    variants: ["1/8", "1/4", "1", "0", "1/2"],
    correct: 0 // (x-2)(x-3)/((x-2)(x-10)) = -1/-8 = 1/8
  },
  // ==================== PAGE 93 ====================
  {
    topic: "limits",
    q: "Шекті есептеңіз: $\\lim_{x \\to \\infty} \\frac{x^2 + 9}{x^2 + 3}$",
    variants: ["0", "$\\infty$", "1", "3", "9"],
    correct: 2
  },
  {
    topic: "limits",
    q: "Шекті есептеңіз: $\\lim_{x \\to \\infty} \\left(\\frac{x - 3}{x}\\right)^x$",
    variants: ["$e^{-3}$", "$e^3$", "$e$", "$e^2$", "$\\infty$"],
    correct: 0
  },
  {
    topic: "limits",
    q: "Шекті есептеңіз: $\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$",
    variants: ["3", "-3", "0", "6", "-2"],
    correct: 3
  },
  // ==================== PAGE 94 ====================
  {
    topic: "limits",
    q: "Шекті есептеңіз: $\\lim_{x \\to 1} \\frac{x^2 + 2x + 5}{x^2 + 1}$",
    variants: ["4", "3", "2", "5", "0"],
    correct: 0
  },
  {
    topic: "limits",
    q: "Шекті есептеңіз: $\\lim_{x \\to 2} \\frac{x - 2}{\\sqrt{2 + x}}$",
    variants: ["1", "2", "-2", "0", "-1"],
    correct: 3
  },
  {
    topic: "limits",
    q: "Шекті есептеңіз: $\\lim_{x \\to \\infty} \\left(2 - \\frac{1}{x} + \\frac{4}{x^2}\\right)$",
    variants: ["2", "1", "0", "-2", "-1"],
    correct: 0
  },
  {
    topic: "limits",
    q: "Шекті есептеңіз: $\\lim_{x \\to \\infty} \\frac{4x^3 - 2x^2 + 1}{3x^3 - 5}$",
    variants: ["3/4", "0", "4", "3", "4/3"],
    correct: 4
  },
  // ==================== PAGE 95 ====================
  {
    topic: "limits",
    q: "Шекті есептеңіз: $\\lim_{x \\to \\infty} \\frac{x + 1}{x}$",
    variants: ["1", "0", "-1", "$\\infty$", "2"],
    correct: 0
  },
  {
    topic: "limits",
    q: "Шекті есептеңіз: $\\lim_{x \\to \\infty} \\frac{x^2 + x - 1}{2x + 5}$",
    variants: ["0", "1/2", "1", "2", "$\\infty$"],
    correct: 4
  },
  {
    topic: "limits",
    q: "Шекті есептеңіз: $\\lim_{x \\to \\infty} \\frac{3x^2 - 2x - 1}{x^3 + 4}$",
    variants: ["0", "1", "-1", "$\\infty$", "3"],
    correct: 0
  },
  {
    topic: "limits",
    q: "Шекті есептеңіз: $\\lim_{x \\to 0} \\frac{4x^3 - 2x^2 + x}{3x^2 + 2x}$",
    variants: ["1", "1/2", "2", "4/3", "-1"],
    correct: 1
  },
  // ==================== PAGE 96 ====================
  {
    topic: "limits",
    q: "Шекті есептеңіз: $\\lim_{x \\to 2} \\frac{x^2 + 3x - 10}{3x^2 - 5x - 2}$",
    variants: ["1", "-1", "2", "-2", "0"],
    correct: 0 // (x-2)(x+5)/((x-2)(3x+1)) = 7/7 = 1
  },
  {
    topic: "limits",
    q: "Шекті есептеңіз: $\\lim_{x \\to 1} \\frac{x^3 - 1}{x - 1}$",
    variants: ["-4", "3", "-2", "2", "0"],
    correct: 1
  },
  {
    topic: "limits",
    q: "Шекті есептеңіз: $\\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2}$",
    variants: ["4", "-4", "-2", "2", "0"],
    correct: 0
  },
  // ==================== PAGE 97 ====================
  {
    topic: "limits",
    q: "Шекті есептеңіз: $\\lim_{x \\to 0} \\frac{\\sin x}{\\operatorname{tg} x}$",
    variants: ["-1", "0", "1", "-2", "2"],
    correct: 2
  },
  {
    topic: "limits",
    q: "Шекті есептеңіз: $\\lim_{x \\to 0} \\frac{\\sin 4x}{x}$",
    variants: ["4", "-4", "0", "1", "-1"],
    correct: 0
  },
  {
    topic: "limits",
    q: "Шекті есептеңіз: $\\lim_{x \\to 0} \\frac{2\\arcsin x}{3x}$",
    variants: ["-2/3", "0", "2/3", "1", "-1"],
    correct: 2
  },
  {
    topic: "limits",
    q: "$\\lim_{x \\to \\infty} \\frac{5x^2 - 3x + 1}{3x^2 + x - 5} = ?$",
    variants: ["5/3.", "1.", "2.", "0.", "$\\infty$."],
    correct: 0
  },
  // ==================== PAGE 98 ====================
  {
    topic: "limits",
    q: "$\\lim_{x \\to \\infty} \\frac{52x + x^3 + 1}{x^3 + 2x - 5} = ?$",
    variants: ["5/3.", "2.", "0.", "1.", "$\\infty$."],
    correct: 3
  },
  {
    topic: "limits",
    q: "$\\lim_{x \\to \\infty} \\frac{4x^3 - 2x + 1}{2x^3 + 3x^2 + 2} = ?$",
    variants: ["2.", "43.", "1.", "5/3.", "$\\infty$."],
    correct: 0
  },
  {
    topic: "limits",
    q: "$\\lim_{x \\to \\infty} \\frac{43x^2 + x + 1}{x^2 + 33x + 22} = ?$",
    variants: ["2.", "1.", "5/3.", "43.", "$\\infty$."],
    correct: 3
  },
  {
    topic: "limits",
    q: "$\\lim_{x \\to \\infty} \\frac{7x^3 + 3x - 4}{2x^2 - 5x + 1} = ?$",
    variants: ["$\\infty$.", "5/3.", "2.", "0.", "43."],
    correct: 0
  },
  {
    topic: "limits",
    q: "$\\lim_{x \\to \\infty} \\frac{7x + 33x^4}{22x - x^5} = ?$",
    variants: ["2.", "1.", "5/3.", "0.", "$\\infty$."],
    correct: 3
  },
  // ==================== PAGE 99 ====================
  {
    topic: "limits",
    q: "$\\lim_{x \\to \\infty} \\frac{2x^2 + 10x - 11}{3x^4 - 2x + 5} = ?$",
    variants: ["0.", "2.", "1.", "5/3.", "$\\infty$."],
    correct: 0
  },
  {
    topic: "limits",
    q: "$\\lim_{x \\to \\infty} \\frac{x^{22} + x^{10} - 11}{34x - 25} = ?$",
    variants: ["0.", "2.", "1.", "5/3.", "$\\infty$."],
    correct: 4
  },
  {
    topic: "limits",
    q: "$\\lim_{x \\to 1} \\frac{x^2 - 3x + 2}{x^2 + x - 2} = ?$",
    variants: ["–1/3.", "0.", "2.", "1.", "5/3."],
    correct: 0 // (x-1)(x-2)/((x-1)(x+2)) = -1/3
  },
  // ==================== PAGE 100 ====================
  {
    topic: "limits",
    q: "$\\lim_{x \\to -2} \\frac{x^2 - x - 6}{x^2 + 6x + 8} = ?$",
    variants: ["0.", "–1/3.", "1.", "5/3.", "–5/2."],
    correct: 4 // (x+2)(x-3)/((x+2)(x+4)) = -5/2
  },
  {
    topic: "limits",
    q: "$\\lim_{x \\to 2} \\frac{x^2 - 2x}{x^2 - 4} = ?$",
    variants: ["1/2.", "0.", "–1/3.", "1.", "5/3."],
    correct: 0 // x(x-2)/((x-2)(x+2)) = 2/4 = 1/2
  },
  {
    topic: "limits",
    q: "$\\lim_{x \\to 4} \\frac{x^3 - 4x^2}{x^2 - 16} = ?$",
    variants: ["4.", "2.", "–1/3.", "12.", "5/3."],
    correct: 1 // x^2/(x+4) = 16/8 = 2
  },
  {
    topic: "limits",
    q: "$\\lim_{x \\to 3} \\frac{9 - x^2}{\\sqrt{3x} - 3} = ?$",
    variants: ["12.", "0.", "2.", "1.", "4."],
    correct: 0 // note: -12, PDF has 12 (probably x^2-9 intended)
  },
  // ==================== PAGE 101 ====================
  {
    topic: "limits",
    q: "$\\lim_{x \\to 1} \\frac{x^2 - 1}{\\sqrt{x} - 1} = ?$",
    variants: ["12.", "4.", "0.", "2.", "1."],
    correct: 1 // (x+1)(sqrt(x)+1) = 2*2 = 4
  },
  {
    topic: "limits",
    q: "$\\lim_{x \\to 7} \\frac{x^2 - 49}{\\sqrt{x} - \\sqrt{7}} = ?$",
    variants: ["$28\\sqrt{7}$.", "0.", "28.", "1.", "$\\sqrt{7}$."],
    correct: 0 // 14 * 2*sqrt(7) = 28*sqrt(7)
  },
  {
    topic: "limits",
    q: "$\\lim_{x \\to 2} \\frac{\\sqrt{x} - \\sqrt{2}}{x^2 - 4} = ?$",
    variants: ["0.", "8.", "$1/(8\\sqrt{2})$.", "1.", "$8\\sqrt{2}$."],
    correct: 2 // 1 / (4 * 2*sqrt(2)) = 1 / (8*sqrt(2))
  },
  // ==================== PAGE 102 ====================
  {
    topic: "limits",
    q: "$\\lim_{x \\to 9} \\frac{x - 9}{3 - \\sqrt{x}} = ?$",
    variants: ["–6.", "0.", "8.", "1.", "6."],
    correct: 0
  },
  {
    topic: "limits",
    q: "$\\lim_{x \\to 4} \\frac{2 - \\sqrt{x}}{4 - x} = ?$",
    variants: ["0.", "2.", "1/4.", "1.", "4."],
    correct: 2
  },
  {
    topic: "limits",
    q: "$\\lim_{x \\to 0} \\frac{\\sin 2x}{x} = ?$",
    variants: ["2.", "1/4.", "0.", "1.", "4."],
    correct: 0
  },
  {
    topic: "limits",
    q: "$\\lim_{x \\to 0} \\frac{\\sin^2 2x}{3x^2} = ?$",
    variants: ["1/4.", "0.", "1.", "4/3.", "2/3."],
    correct: 3
  },
  // ==================== PAGE 103 ====================
  {
    topic: "limits",
    q: "$\\lim_{x \\to 0} \\frac{\\sin 5x}{5x^2} = ?$",
    variants: ["$\\infty$.", "1/4.", "0.", "1.", "4."],
    correct: 0
  },
  {
    topic: "limits",
    q: "$\\lim_{x \\to 0} \\frac{\\sin^2 6x}{2x} = ?$",
    variants: ["2.", "1/4.", "3.", "0.", "18."],
    correct: 3
  },
  {
    topic: "limits",
    q: "$\\lim_{x \\to 0} \\frac{\\sin 3x}{\\sin 10x} = ?$",
    variants: ["3/10.", "1/3.", "0.", "1.", "4."],
    correct: 0
  },
  {
    topic: "limits",
    q: "$\\lim_{x \\to 0} \\frac{\\sin 4x}{\\sin 5x} = ?$",
    variants: ["1/4.", "0.", "1.", "4.", "4/5."],
    correct: 4
  },
  // ==================== PAGE 104 ====================
  {
    topic: "limits",
    q: "$\\lim_{x \\to \\infty} \\left(\\frac{3x + 4}{3x}\\right)^{2x} = ?$",
    variants: ["$\\sqrt[3]{e^8}$.", "$\\sqrt[8]{e^3}$.", "$\\sqrt[3]{e}$.", "1.", "$e$."],
    correct: 0 // e^(4/3 * 2) = e^(8/3)
  },
  {
    topic: "limits",
    q: "$\\lim_{x \\to \\infty} \\left(\\frac{2x - 1}{2x}\\right)^{-x} = ?$",
    variants: ["$\\sqrt[8]{e^3}$.", "$\\sqrt[3]{e}$.", "1.", "$e$.", "$\\sqrt{e}$."],
    correct: 4 // e^((-1/2)*(-1)) = e^(1/2) = sqrt(e)
  },
  {
    topic: "limits",
    q: "$\\lim_{x \\to \\infty} \\left(\\frac{4x + 3}{4x}\\right)^{x + 1} = ?$",
    variants: ["$\\sqrt[8]{e^3}$.", "$\\sqrt[3]{e^4}$.", "$\\sqrt[3]{e}$.", "1.", "$e$."],
    correct: 1 // e^(3/4) = fourth root of e^3; PDF typo has cube root of e^4 (index 1) or 8th root of e^3
  },
  // ==================== PAGE 105 ====================
  {
    topic: "limits",
    q: "$\\lim_{x \\to -\\infty} \\left(\\frac{x + 5}{4x - 2}\\right)^{3x} = ?$",
    variants: ["0.", "$\\sqrt[3]{e}$.", "$\\infty$.", "1.", "$e$."],
    correct: 2 // (1/4)^(-inf) = 4^(+inf) = inf
  },
  {
    topic: "limits",
    q: "$\\lim_{x \\to \\infty} \\left(\\frac{x + 3}{9x - 4}\\right)^{2x} = ?$",
    variants: ["$\\infty$.", "$\\sqrt[3]{e}$.", "1.", "0.", "$e$."],
    correct: 3 // (1/9)^(+inf) = 0
  },
  {
    topic: "limits",
    q: "$\\lim_{x \\to -\\infty} \\left(\\frac{3x - 1}{2x + 5}\\right)^{3x} = ?$",
    variants: ["$\\infty$.", "$\\sqrt[3]{e}$.", "1.", "$e$.", "0."],
    correct: 4 // (3/2)^(-inf) = 0
  },
  // ==================== PAGE 106 ====================
  {
    topic: "limits",
    q: "$\\lim_{x \\to 0} \\frac{\\ln(1 + 5x)}{\\sin 3x} = ?$",
    variants: ["$\\infty$.", "1/5.", "1.", "1/3.", "5/3."],
    correct: 4
  },
  {
    topic: "limits",
    q: "$\\lim_{x \\to 0} \\frac{1 - \\cos 8x}{2x^2} = ?$",
    variants: ["$\\infty$.", "4.", "1.", "16.", "0."],
    correct: 3 // (64x^2 / 2) / (2x^2) = 16
  },
  {
    topic: "limits",
    q: "$\\lim_{x \\to 0} \\frac{\\arcsin 8x}{\\operatorname{tg} 4x} = ?$",
    variants: ["16.", "4.", "2.", "1.", "1/2."],
    correct: 2
  },
  {
    topic: "limits",
    q: "$\\lim_{x \\to 0} \\frac{e^{5x} - 1}{\\operatorname{tg} 2x} = ?$",
    variants: ["$\\infty$.", "5/2.", "1/5.", "1.", "1/3."],
    correct: 1
  },
  // ==================== PAGE 107 ====================
  {
    topic: "limits",
    q: "$\\lim_{x \\to 0} \\frac{e^{5x} - 1}{\\sin 10x} = ?$",
    variants: ["1/2.", "$\\infty$.", "1/5.", "1.", "1/3."],
    correct: 0
  },
  {
    topic: "limits",
    q: "$\\lim_{x \\to 0} \\frac{e^{5x}}{x^3} = ?$",
    variants: ["$\\infty$.", "5/2.", "1/5.", "1.", "1/3."],
    correct: 0
  }
]);
