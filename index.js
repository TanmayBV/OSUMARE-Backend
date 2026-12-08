const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerDoc = require('./swagger.json');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDoc));

// In-memory store
const tasks = [];
let nextId = 1;

function validateTaskInput(body) {
  if (!body || typeof body !== 'object') {
    return 'Request body must be a JSON object.';
  }

  const { title, description, completed } = body;

  if (typeof title !== 'string' || title.trim() === '') {
    return 'Title is required and must be a non-empty string.';
  }

  if (typeof description !== 'string' || description.trim() === '') {
    return 'Description is required and must be a non-empty string.';
  }

  if (completed !== undefined && typeof completed !== 'boolean') {
    return 'Completed must be a boolean if provided.';
  }

  return null;
}

function findTaskIndex(idParam) {
  const id = Number(idParam);
  if (!Number.isInteger(id) || id <= 0) {
    return -1;
  }
  return tasks.findIndex((task) => task.id === id);
}

// Root route
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Task API is running.',
    docs: '/docs',
    endpoints: [
      'GET /tasks',
      'GET /tasks/:id',
      'POST /tasks',
      'PUT /tasks/:id',
      'DELETE /tasks/:id'
    ]
  });
});

// Get all tasks
app.get('/tasks', (req, res) => {
  res.status(200).json(tasks);
});

// Get a single task by ID
app.get('/tasks/:id', (req, res) => {
  const index = findTaskIndex(req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Task not found.' });
  }

  res.status(200).json(tasks[index]);
});

// Create a new task
app.post('/tasks', (req, res) => {
  const error = validateTaskInput(req.body);
  if (error) {
    return res.status(400).json({ error });
  }

  const newTask = {
    id: nextId++,
    title: req.body.title.trim(),
    description: req.body.description.trim(),
    completed: req.body.completed ?? false,
    createdAt: new Date().toISOString()
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// Update an existing task by ID
app.put('/tasks/:id', (req, res) => {
  const index = findTaskIndex(req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Task not found.' });
  }

  const error = validateTaskInput(req.body);
  if (error) {
    return res.status(400).json({ error });
  }

  const updatedTask = {
    ...tasks[index],
    title: req.body.title.trim(),
    description: req.body.description.trim(),
    completed: req.body.completed ?? tasks[index].completed,
    updatedAt: new Date().toISOString()
  };

  tasks[index] = updatedTask;
  res.status(200).json(updatedTask);
});

// Delete a task by ID
app.delete('/tasks/:id', (req, res) => {
  const index = findTaskIndex(req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Task not found.' });
  }

  const [deletedTask] = tasks.splice(index, 1);
  res.status(200).json({ message: 'Task deleted successfully.', task: deletedTask });
});

// Catch unknown routes
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found.' });
});

// Error handler for malformed JSON and unexpected failures
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'Invalid JSON payload.' });
  }

  console.error(err);
  res.status(500).json({ error: 'Internal server error.' });
});

app.listen(PORT, () => {
  console.log(`Task API running at http://localhost:${PORT}`);
});
