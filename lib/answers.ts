import type { IconName } from "./content";
import { fertilityAnswersA } from "./answers-fertility-a";
import { fertilityAnswersB } from "./answers-fertility-b";
import { pregnancyAnswersA } from "./answers-pregnancy-a";
import { pregnancyAnswersB } from "./answers-pregnancy-b";
import { gynaecologyAnswersA } from "./answers-gynae-a";
import { gynaecologyAnswersB } from "./answers-gynae-b";
import { pcosAnswersA } from "./answers-pcos-a";
import { pcosAnswersB } from "./answers-pcos-b";
import { pregnancyLossAnswers } from "./answers-loss";
import { surgeryAnswersA } from "./answers-surgery-a";
import { surgeryAnswersB } from "./answers-surgery-b";

export type AnswerArticle = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  keyword: string;
  category: string;
  topic: string;
  topicType: "MedicalCondition" | "MedicalProcedure" | "MedicalTest";
  icon: IconName;
  published: string;
  updated?: string;
  readMins: number;
  body: string;
  schemaJson?: string;
};

export const answers: AnswerArticle[] = [
  ...fertilityAnswersA,
  ...fertilityAnswersB,
  ...pregnancyAnswersA,
  ...pregnancyAnswersB,
  ...surgeryAnswersA,
  ...surgeryAnswersB,
  ...gynaecologyAnswersA,
  ...gynaecologyAnswersB,
  ...pcosAnswersA,
  ...pcosAnswersB,
  ...pregnancyLossAnswers,
];

export function answerBySlug(slug: string): AnswerArticle | undefined {
  return answers.find((answer) => answer.slug === slug);
}
