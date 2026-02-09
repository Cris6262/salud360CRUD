/* eslint-disable @typescript-eslint/no-explicit-any */
import * as express from 'express';
import { validationResult } from 'express-validator';
import { ErrorCodes, TaskTrackerAPIError } from '../models';

export const validationsMiddleware = (schema:any) => [schema, (req:express.Request, res:express.Response, next:express.NextFunction) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) {
    return next();
  }
  return res.status(400).json(new TaskTrackerAPIError({ error_code: ErrorCodes.SCHEMA_ERROR, extra: errors.mapped(), message: '' }));
}];
