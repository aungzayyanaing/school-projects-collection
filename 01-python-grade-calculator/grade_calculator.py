"""🎓 Student Grade Calculator — Python

Enter subject scores, get total, average, grade and pass/fail.
Run:  python3 grade_calculator.py          (interactive)
      python3 grade_calculator.py --demo   (sample data)
"""
import sys

SUBJECTS = ["Myanmar", "English", "Mathematics", "Science", "Social Studies"]


def letter_grade(average: float) -> str:
    if average >= 90:
        return "A"
    if average >= 80:
        return "B"
    if average >= 70:
        return "C"
    if average >= 60:
        return "D"
    return "F"


def report(name: str, scores: dict) -> None:
    total = sum(scores.values())
    average = total / len(scores)
    print(f"\n📋 Report Card — {name}")
    print("-" * 36)
    for subject, score in scores.items():
        print(f"  {subject:<16} {score:>5.1f}  {letter_grade(score)}")
    print("-" * 36)
    print(f"  Total   : {total:.1f} / {len(scores) * 100}")
    print(f"  Average : {average:.2f}")
    print(f"  Grade   : {letter_grade(average)}")
    print(f"  Result  : {'✅ PASS' if average >= 40 else '❌ FAIL'}")


def ask_score(subject: str) -> float:
    while True:
        try:
            value = float(input(f"  {subject} score (0-100): "))
            if 0 <= value <= 100:
                return value
            print("  ⚠️  Please enter a number between 0 and 100.")
        except ValueError:
            print("  ⚠️  That is not a number. Try again.")


def main() -> None:
        args = sys.argv[1:]
      if args not in ([], ["--demo"]): sys.exit("Usage: python3 grade_calculator.py [--demo]")
      if args:
        report("Aung", dict(zip(SUBJECTS, [85, 92, 78, 88, 95])))
        return
    print("🎓 Student Grade Calculator")
        name = input("Student name: ").strip() or "Student"
        scores = {subject: ask_score(subject) for subject in SUBJECTS}
        report(name, scores)
    

if __name__ == "__main__":
    try:
        main()
    except (EOFError, KeyboardInterrupt):
        print("\nInput ended. Exiting.")
