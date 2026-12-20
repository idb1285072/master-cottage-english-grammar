export function normalizeTagAnswer(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/\s+/g, ' ')
    .replace(/\?+$/, '')
    .trim();
}

export function isTagAnswerCorrect(userInput: string, acceptedAnswers: readonly string[]): boolean {
  const normalizedUser = normalizeTagAnswer(userInput);
  if (!normalizedUser) {
    return false;
  }

  return acceptedAnswers.some((accepted) => normalizeTagAnswer(accepted) === normalizedUser);
}
