const QUESTIONS = (window.QUESTIONS_PARTS || [])
  .flat()
  .map((item, index) => ({
    id: index + 1,
    ...item
  }));
