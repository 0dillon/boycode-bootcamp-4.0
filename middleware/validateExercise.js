const validateExercise = (req, res, next) => {
  const { name, category, difficulty, duration } = req.body;

  // 1. Name is required 
  if (!name) {
    return res.status(400).json({ error: 'Name is required' });
  }

  // 2. Category validation 
  const validCategories = ['strength', 'cardio', 'flexibility'];
  if (category && !validCategories.includes(category)) {
    return res.status(400).json({ 
      error: `Category must be one of: ${validCategories.join(', ')}` 
    });
  }

  // 3. Difficulty validation 
  const validDifficulties = ['easy', 'medium', 'hard'];
  if (difficulty && !validDifficulties.includes(difficulty)) {
    return res.status(400).json({ 
      error: `Difficulty must be one of: ${validDifficulties.join(', ')}` 
    });
  }

  // 4. Duration validation
  if (duration !== undefined && (typeof duration !== 'number' || duration <= 0)) {
    return res.status(400).json({ error: 'Duration must be a number greater than 0' });
  }

  next();
};

module.exports = validateExercise;