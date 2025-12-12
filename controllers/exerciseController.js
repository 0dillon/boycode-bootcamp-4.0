let exercises = require('../data/exercises');
const generateId = require('../utils/generateId');

// GET /api/exercises
exports.getAllExercises = (req, res) => {
  let result = [...exercises];
  
  // Filtering
  const { category, difficulty, duration, sort, limit, page } = req.query;

  // Filter by category
  if (category) {
    result = result.filter(ex => ex.category === category);
  }

  // Filter by difficulty 
  if (difficulty) {
    result = result.filter(ex => ex.difficulty === difficulty);
  }

  // Filter by duration (lte)
  if (req.query.duration && req.query.duration.lte) {
    const maxDuration = Number(req.query.duration.lte);
    result = result.filter(ex => ex.duration <= maxDuration);
  }

  // Sorting
  if (sort) {
    const sortField = sort.startsWith('-') ? sort.substring(1) : sort;
    const direction = sort.startsWith('-') ? -1 : 1;
    
    result.sort((a, b) => {
      if (a[sortField] < b[sortField]) return -1 * direction;
      if (a[sortField] > b[sortField]) return 1 * direction;
      return 0;
    });
  }

  // Pagination
  if (limit || page) {
    const pageNum = Number(page) || 1;
    const limitNum = Number(limit) || result.length;
    const startIndex = (pageNum - 1) * limitNum;
    const endIndex = startIndex + limitNum;
    result = result.slice(startIndex, endIndex);
  }

  res.json(result);
};

// GET /api/exercises/:id
exports.getExerciseById = (req, res) => {
  const exercise = exercises.find(ex => ex.id === req.params.id);
  if (!exercise) return res.status(404).json({ error: 'Exercise not found' });
  res.json(exercise);
};

// POST /api/exercises 
exports.createExercise = (req, res) => {
  const newExercise = {
    id: generateId(),
    name: req.body.name,
    category: req.body.category,
    difficulty: req.body.difficulty,
    duration: req.body.duration
  };
  exercises.push(newExercise);
  res.status(201).json(newExercise);
};

// PUT /api/exercises/:id
exports.updateExercise = (req, res) => {
  const index = exercises.findIndex(ex => ex.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Exercise not found' });

  const updatedExercise = {
    id: req.params.id,
    name: req.body.name,
    category: req.body.category,
    difficulty: req.body.difficulty,
    duration: req.body.duration
  };

  exercises[index] = updatedExercise;
  res.json(updatedExercise);
};

// PATCH /api/exercises/:id [cite: 46] 
exports.patchExercise = (req, res) => {
  const exercise = exercises.find(ex => ex.id === req.params.id);
  if (!exercise) return res.status(404).json({ error: 'Exercise not found' });

  Object.assign(exercise, req.body);
  res.json(exercise);
};

// DELETE /api/exercises/:id 
exports.deleteExercise = (req, res) => {
  const index = exercises.findIndex(ex => ex.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Exercise not found' });

  exercises.splice(index, 1);
  res.status(204).send();
};