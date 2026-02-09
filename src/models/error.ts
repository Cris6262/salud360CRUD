export enum ErrorCodes {
  SCHEMA_ERROR='SCHEMA_ERROR',
  SERVER_ERROR='SERVER_ERROR',
  INVALID_REQUEST='INVALID_REQUEST',
  DEFAULT='DEFAULT',
  INVALID_PARAMS = "INVALID_PARAMS"
}

type Nullable<T> = T | null;

export class TaskTrackerAPIError {
  error_code:ErrorCodes;

  extra:Nullable<any>;

  message:string;

  constructor({ error_code = ErrorCodes.DEFAULT, message = '', extra = null }:Partial<TaskTrackerAPIError>) {
    this.error_code = error_code;
    this.message = message;
    this.extra = extra;
  }
}
