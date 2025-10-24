export interface CorrectionData {
  oral: {
    [key: string]: string;
  };
  langue: {
    [key: string]: string;
  };
  ecrit: {
    [key: string]: string;
  };
}

export type QuestionType = 'oral' | 'langue' | 'ecrit';





