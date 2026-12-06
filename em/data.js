// Emergency Medicine question bank. This file is the edit source; then run python3 -I tools/build-atlas.py.
// The block starts 2027-02-01.
// Exam 1 is Monday 2027-02-08 and will cover SDLs 01-13.
// Exam 2 is the final, on Monday 2027-02-22, and will cover SDLs 14-40.
// Sessions have no titles yet, so each exam's sdls array is empty.
// To append: add an SDL object to that exam's sdls array and leave questions as [].
// An empty questions array shows as "coming soon".
// An exam with no SDLs still renders: the card says "0 SDLs · questions coming soon".
window.QUIZ_DATA = {
  "exams": [
    {
      "examNumber": 1,
      "date": "2027-02-08",
      "sdls": []
    },
    {
      "examNumber": 2,
      "date": "2027-02-22",
      "sdls": []
    }
  ]
};
