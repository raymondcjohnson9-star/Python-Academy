// Individually authored Intermediate lesson 7: Recursion (curriculum topic 24).
(function () {
  const lesson = {
    title: "Recursion",
    desc: "Solve a problem by making a function call itself on a smaller version of that problem.",
    intro: "Recursion is a technique where a function calls itself. It is useful when a problem naturally contains smaller versions of the same problem, such as walking through nested folders or calculating a factorial. A correct recursive function needs a stopping condition and a step that moves toward it.",
    sections: [
      ["The base case", "The base case is the condition that stops the recursion. Without it, calls can continue until Python raises RecursionError. A base case should return a clear result for the simplest input."],
      ["The recursive case", "The recursive case calls the same function with a smaller or simpler input. Each call has its own local variables and waits for the deeper call to return."],
      ["Trace the call stack", "When a function calls itself, Python pauses the current call and starts another one. Once a base case returns, the paused calls finish in reverse order. Trace a small input by hand to understand this order."],
      ["When to use recursion", "Recursion can make tree-like and nested problems easier to express. For simple repetition, a loop is often clearer and avoids Python's recursion depth limit. Do not increase that limit just to hide a missing base case."]
    ],
    code: 'def factorial(number):\n    if number < 0:\n        raise ValueError("Use a non-negative number")\n    if number == 0:\n        return 1\n    return number * factorial(number - 1)\n\nprint(factorial(5))',
    explain: "factorial(0) is the base case and returns 1. Each other call multiplies its number by the result for the previous integer. factorial(5) therefore displays 120.",
    question: "What is the purpose of a base case in recursion?",
    options: ["It stops the recursive calls", "It makes the function run forever", "It imports another module"],
    answer: 0
  };
  const extra = {
    extra: "A recursive function must make progress toward a base case. For factorial, each call uses number - 1 until it reaches zero. Recursive calls use the call stack, so very deep recursion can raise RecursionError. For simple counting or summing, compare recursion with a loop and choose the clearest approach.",
    tasks: [
      "Write a recursive countdown(number) that prints the number down to 1, then prints Go! when it reaches zero.",
      "Write a recursive sum_to(number) that returns the sum from 1 through number. Display sum_to(5), which should be 15.",
      "Write a recursive power(base, exponent) for a non-negative exponent. Display power(2, 4), which should be 16."
    ]
  };
  window.pythonAcademyExtendedLessons[11] = lesson;
  window.pythonAcademyExtendedExtras[11] = extra;
  window.pythonAcademyIntermediateChallenges.push([
    {
      prompt: "Write a recursive countdown(number) that displays 3, 2, 1 and Go! on separate lines.",
      solution: "def countdown(number):\n    if number == 0:\n        print(\"Go!\")\n        return\n    print(number)\n    countdown(number - 1)\ncountdown(3)",
      starter: "# Add a base case at zero, print the current number, then call countdown(number - 1)",
      stdin: "",
      expected: "3\n2\n1\nGo!"
    },
    {
      prompt: "Write a recursive sum_to(number) that returns the sum from 1 through number. Display sum_to(5).",
      solution: "def sum_to(number):\n    if number <= 0:\n        return 0\n    return number + sum_to(number - 1)\nprint(sum_to(5))",
      starter: "# Return 0 at the base case; otherwise return number + sum_to(number - 1)",
      stdin: "",
      expected: "15"
    },
    {
      prompt: "Write a recursive power(base, exponent) for a non-negative exponent. Display power(2, 4).",
      solution: "def power(base, exponent):\n    if exponent == 0:\n        return 1\n    return base * power(base, exponent - 1)\nprint(power(2, 4))",
      starter: "# Return 1 when exponent is zero; otherwise multiply base by the smaller power",
      stdin: "",
      expected: "16"
    }
  ]);
})();
