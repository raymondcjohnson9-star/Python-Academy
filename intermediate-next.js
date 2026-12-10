// Individually authored Intermediate lessons 4–6 (curriculum topics 21–23).\nwindow.pythonAcademyIntermediateChallenges = window.pythonAcademyIntermediateChallenges || [];
(function () {
const lessons = [
{title:"Function arguments: *args and **kwargs",desc:"Accept flexible positional and keyword arguments safely.",intro:"Python functions can accept a flexible number of arguments. *args collects extra positional arguments into a tuple; **kwargs collects extra named arguments into a dictionary.",sections:[
["Positional arguments and *args","A function parameter prefixed with * gathers extra positional arguments into a tuple. You can loop through that tuple or pass it to another function using *."],
["Keyword arguments and **kwargs","A parameter prefixed with ** gathers extra keyword arguments into a dictionary. Use meaningful keyword names and inspect the dictionary with .items() when needed."],
["Unpacking arguments in calls","Use *sequence to unpack a list or tuple into positional arguments. Use **mapping to unpack a dictionary into keyword arguments. The keys must match accepted parameter names."],
["Choosing a clear function signature","Required parameters should usually come first, followed by defaults, *args, keyword-only parameters and **kwargs. Avoid accepting arbitrary arguments when a fixed signature is clearer."]
],code:'def order_total(customer, *prices, discount=0, **details):\n    subtotal = sum(prices)\n    print("Customer:", customer)\n    print("Details:", details)\n    return subtotal - discount\n\nprint(order_total("Ada", 10, 15, discount=5, city="Lagos"))',explain:"The two prices are collected in prices, discount is a named parameter, and city is collected in details. The result is 20.",question:"What type of object does *args collect?",options:["A tuple","A dictionary","A set"],answer:0},
{title:"Lambda functions",desc:"Use small anonymous functions and understand when def is clearer.",intro:"A lambda creates a small anonymous function from one expression. It is useful for short operations passed to tools such as sorted(), but it cannot contain a block of statements.",sections:[
["Lambda syntax","Write lambda followed by parameter names, a colon and one expression. For example, double = lambda number: number * 2. Calling double(4) returns 8."],
["Using lambda with sorted","The key parameter of sorted() accepts a function. A lambda can select which part of each item should determine the sort order."],
["Lambda versus def","Use def when a function needs several statements, a descriptive docstring, recursion or more complex logic. A named function is often easier to debug and reuse."],
["Common limitations","A lambda contains one expression, not statements such as return, for blocks or try blocks. The expression's value becomes the result."]
],code:'students = [("Mia", 82), ("Ben", 95), ("Ada", 88)]\nranked = sorted(students, key=lambda student: student[1], reverse=True)\nfor name, score in ranked:\n    print(name, score)\ndouble = lambda number: number * 2\nprint(double(6))',explain:"sorted() calls the lambda for each student and sorts by score from highest to lowest. The final lambda doubles 6.",question:"Which statement about lambda is correct?",options:["It contains one expression","It can contain several statement blocks","It always creates a class"],answer:0},
{title:"Scope and namespaces",desc:"Understand local, enclosing, global and built-in name lookup.",intro:"Scope determines where a variable name can be used. Python resolves names using the LEGB order: Local, Enclosing, Global and Built-in.",sections:[
["Local and global scope","A name assigned inside a function is normally local to that function. A name defined at the top level of a module is global to that module."],
["Enclosing scope and closures","A nested function can read names from its enclosing function. This lets an inner function remember values after the outer function has returned."],
["global and nonlocal","Use global only when a function must reassign a module-level name. Use nonlocal to reassign a name in the nearest enclosing function scope. Prefer returning values when that keeps the design simpler."],
["Avoid shadowing built-ins","Do not name variables list, str, sum or other built-in names. Doing so hides the built-in within that scope and can cause confusing errors."]
],code:'message = "global"\ndef make_greeter(name):\n    greeting = "Hello"\n    def greet():\n        return greeting + ", " + name + "!"\n    return greet\n\nsay_hello = make_greeter("Ada")\nprint(say_hello())\nprint(message)',explain:"greet() reads greeting and name from its enclosing scope. The returned function retains access to those values.",question:"What does LEGB stand for?",options:["Local, Enclosing, Global, Built-in","List, Element, Group, Block","Loop, Expression, Global, Branch"],answer:0}
];
const extras = [
{extra:"*args gathers extra positional arguments into a tuple, while **kwargs gathers extra keyword arguments into a dictionary. Learn how to unpack sequences and mappings when calling functions. Prefer explicit parameters when the expected inputs are known.",tasks:["Write a function that accepts any number of numbers with *args and returns their sum.","Write a function that accepts a person's name and **details, then prints the name and sorted detail keys.","Call a function by unpacking a tuple with * and a dictionary with **."]},
{extra:"A lambda is a compact function containing one expression. It is commonly used as a short key function for sorted(). Use a normal def function when the logic needs multiple statements or a clear reusable name.",tasks:["Create a lambda that converts Celsius to Fahrenheit and call it with 20.","Sort a list of words by length using sorted() and a lambda key.","Create a list of name-score pairs and sort it by score using a lambda."]},
{extra:"Python looks up names in Local, Enclosing, Global and Built-in scopes. Nested functions can read enclosing variables. Use nonlocal or global only when reassignment is genuinely needed; returning values is often easier to maintain.",tasks:["Create a function with a local variable and print its returned value outside the function.","Create an outer function with a nested function that reads an enclosing variable.","Write a nested counter function that uses nonlocal to increase a count and return the new value."]}
];
lessons.forEach((lesson,i)=>{window.pythonAcademyExtendedLessons[i+8]=lesson;window.pythonAcademyExtendedExtras[i+8]=extras[i];});
window.pythonAcademyIntermediateChallenges.push(
[
{prompt:"Write a function using *args to add 4, 5 and 6, then display the total.",solution:"def add_all(*args):\n    return sum(args)\nprint(add_all(4, 5, 6))",starter:"# Define add_all(*args) and return sum(args)",stdin:"",expected:"15"},
{prompt:"Accept a name and **details, then display the name and the city detail.",solution:"def show_person(name, **details):\n    print(name)\n    print(details[\"city\"])\nshow_person(\"Ada\", city=\"Lagos\")",starter:"# Define a function with **details",stdin:"",expected:"Ada\nLagos"},
{prompt:"Unpack the tuple (3, 7) into a function that multiplies two numbers.",solution:"def multiply(a, b):\n    print(a * b)\nvalues = (3, 7)\nmultiply(*values)",starter:"# Define multiply(a, b), then call it with *values",stdin:"",expected:"21"}
],
[
{prompt:"Create a lambda that triples a number and call it with 5.",solution:"triple = lambda number: number * 3\nprint(triple(5))",starter:"# Assign a lambda to triple and call it",stdin:"",expected:"15"},
{prompt:"Sort words by length using sorted() and a lambda key.",solution:"words = [\"pear\", \"fig\", \"banana\"]\nprint(sorted(words, key=lambda word: len(word)))",starter:"# Use sorted(words, key=lambda word: len(word))",stdin:"",expected:"['fig', 'pear', 'banana']"},
{prompt:"Sort these name-score pairs from highest score to lowest using a lambda key.",solution:"scores = [(\"Mia\", 82), (\"Ben\", 95), (\"Ada\", 88)]\nprint(sorted(scores, key=lambda item: item[1], reverse=True))",starter:"# Sort tuples using a lambda key and reverse=True",stdin:"",expected:"[('Ben', 95), ('Ada', 88), ('Mia', 82)]"}
],
[
{prompt:"Create a function with a local value 12 and return it. Display the returned value.",solution:"def get_value():\n    value = 12\n    return value\nprint(get_value())",starter:"# Return a local variable from a function",stdin:"",expected:"12"},
{prompt:"Create an outer function with a greeting variable and a nested function that returns it.",solution:"def outer():\n    greeting = \"Hello\"\n    def inner():\n        return greeting\n    return inner()\nprint(outer())",starter:"# Read an enclosing variable from an inner function",stdin:"",expected:"Hello"},
{prompt:"Use nonlocal in a nested function to increase a counter twice and display each result.",solution:"def make_counter():\n    count = 0\n    def increment():\n        nonlocal count\n        count += 1\n        return count\n    return increment\ncounter = make_counter()\nprint(counter())\nprint(counter())",starter:"# Create an enclosing count and update it with nonlocal",stdin:"",expected:"1\n2"}
]
);
})();
