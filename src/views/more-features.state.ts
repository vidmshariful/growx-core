import { lessons, quizResults, team } from "@/content/widgets/more-features";
import { usePick } from "@/lib/behaviour";

export function useLesson() {
  const lesson = usePick(2);
  const place = lesson.on + 1;
  return {
    ...lesson,
    ...lessons[lesson.on],
    place: `${place} of ${lessons.length}`,
    barStyle: { width: (place / lessons.length) * 100 + "%" },
  };
}

export function useQuiz() {
  const quiz = usePick();
  return { ...quiz, ...quizResults[quiz.on] };
}

export function usePerson() {
  const person = usePick(1);
  const { sees, text, name } = team[person.on];
  return { ...person, text, name, sees: (part: number) => (sees[part] === "1" ? "on" : "no") };
}
