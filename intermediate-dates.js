// Individually authored Intermediate lesson 8: Working with dates and times (curriculum topic 25).
(function () {
  const lesson = {
    title: "Working with dates and times",
    desc: "Represent dates, times and durations, then format and parse them safely.",
    intro: "Python's datetime module provides date, time, datetime and timedelta types. Use these types instead of treating dates as ordinary text. This lesson covers creating date values, formatting and parsing text, calculating durations, and choosing timezone-aware timestamps when a moment must be unambiguous.",
    sections: [
      ["The date, time and datetime types", "date represents a calendar day, time represents a clock time, and datetime combines both. Create values with constructors such as date(2026, 12, 31) and datetime(2026, 12, 31, 18, 30). Import only the names you need, or use datetime.date and datetime.datetime after importing the module."],
      ["Formatting and parsing", "Use strftime(format) to turn a date or time into text. Use strptime(text, format) to parse text into a datetime. Format directives include %Y for a four-digit year, %m for a month number, %d for a day, %H for a 24-hour clock hour, %M for minutes and %B for a full month name. The input format must match the text."],
      ["Durations with timedelta", "timedelta represents a duration. Add or subtract it from a date or datetime to calculate a future or past value. For example, a delivery date can be calculated by adding timedelta(days=3). Subtracting two dates produces a timedelta."],
      ["Timezones and reliable timestamps", "A datetime without timezone information is called naive; it does not identify a unique moment worldwide. For logs, events or data shared across regions, prefer timezone-aware values such as datetime.now(timezone.utc). Convert aware values with astimezone(). Avoid assuming every day has exactly 24 local clock hours when daylight-saving transitions matter."]
    ],
    code: 'from datetime import date, datetime, timedelta, timezone\n\ntoday = date(2026, 12, 31)\nprint(today.strftime("%A, %d %B %Y"))\n\nstart = datetime(2026, 12, 31, 18, 30, tzinfo=timezone.utc)\nfinish = start + timedelta(hours=2)\nprint(finish.isoformat())',
    explain: "The date is formatted as readable text. The timezone-aware datetime is two hours later, and isoformat() includes its UTC offset so the timestamp is unambiguous.",
    question: "Which method converts a datetime into formatted text?",
    options: ["strftime()", "strptime()", "timedelta()"],
    answer: 0
  };
  const extra = {
    extra: "Use date for calendar days, datetime for a date plus a clock time, and timedelta for a duration. strftime() formats a value as text; strptime() parses text using a matching format string. For timestamps shared across systems, prefer timezone-aware datetimes, commonly in UTC.",
    tasks: [
      "Create a date for 1 January 2027 and display it in YYYY-MM-DD format using strftime().",
      "Parse the text 31/12/2026 with strptime() and display it as 31 December 2026.",
      "Add 10 days to date(2026, 12, 31) using timedelta and display the resulting date."
    ]
  };
  window.pythonAcademyExtendedLessons[12] = lesson;
  window.pythonAcademyExtendedExtras[12] = extra;
  window.pythonAcademyIntermediateChallenges.push([
    {
      prompt: "Create date(2027, 1, 1) and display it in YYYY-MM-DD format.",
      solution: "from datetime import date\nnew_year = date(2027, 1, 1)\nprint(new_year.strftime(\"%Y-%m-%d\"))",
      starter: "# Import date, create 1 January 2027, then format it with strftime()",
      stdin: "",
      expected: "2027-01-01"
    },
    {
      prompt: "Parse 31/12/2026 using strptime() and display 31 December 2026.",
      solution: "from datetime import datetime\nvalue = datetime.strptime(\"31/12/2026\", \"%d/%m/%Y\")\nprint(value.strftime(\"%d %B %Y\"))",
      starter: "# Parse the date text with strptime(), then format it with strftime()",
      stdin: "",
      expected: "31 December 2026"
    },
    {
      prompt: "Add 10 days to 31 December 2026 with timedelta and display the new date.",
      solution: "from datetime import date, timedelta\nstart = date(2026, 12, 31)\nprint(start + timedelta(days=10))",
      starter: "# Create the start date, add timedelta(days=10), and print it",
      stdin: "",
      expected: "2027-01-10"
    }
  ]);
})();
