import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import cors from 'cors';
import { join } from 'node:path';

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
const angularApp = new AngularNodeAppEngine();

// enable CORS so the Angular dev server can talk to us
// allow preflight and simple requests from localhost:4200
app.use(cors({ origin: 'http://localhost:4200', methods: ['GET','POST','DELETE','OPTIONS'] }));

// parse JSON bodies (for POST/DELETE etc.)
app.use(express.json());

// simple in‑memory student store (replace with real DB logic)
let students: any[] = [];

/**
 * Example Express Rest API endpoints can be defined here.
 * We expose a very simple in‑memory student API so the front end can
 * create/delete students.  In a real app you would replace this with
 * database code or proxy requests to your existing backend.
 */

// GET list of students
app.get('/students', (req, res): void => {
  res.json(students);
  return;
});

// create a new student
app.post('/students', (req, res): void => {
  const newStudent = { id: Date.now().toString(), created_at: new Date().toISOString(), ...req.body };
  students.push(newStudent);
  res.status(201).json(newStudent);
  return;
});

// delete by id
app.delete('/students/:id', (req, res): void => {
  const { id } = req.params;
  const idx = students.findIndex(s => s.id === id);
  if (idx === -1) {
    res.sendStatus(404);
    return;
  }
  students.splice(idx, 1);
  res.sendStatus(204);
  return;
});

/**
 * Serve static files from /browser
 */
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

/**
 * Handle all other requests by rendering the Angular application.
 */
app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) =>
      response ? writeResponseToNodeResponse(response, res) : next(),
    )
    .catch(next);
});

/**
 * Start the server if this module is the main entry point, or it is ran via PM2.
 * The server listens on the port defined by the `PORT` environment variable, or defaults to 3000.
 */
if (isMainModule(import.meta.url) || process.env['pm_id']) {
  const port = process.env['PORT'] || 3000;
  app.listen(port, (error) => {
    if (error) {
      throw error;
    }

    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

/**
 * Request handler used by the Angular CLI (for dev-server and during build) or Firebase Cloud Functions.
 */
export const reqHandler = createNodeRequestHandler(app);
