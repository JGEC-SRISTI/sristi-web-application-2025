// class PostgresErrorCodes {
//     static readonly UNIQUE_VIOLATION = '23505';
//     static readonly FOREIGN_KEY_VIOLATION = '23503';
//     static readonly NOT_NULL_VIOLATION = '23502';
//     static readonly CHECK_VIOLATION = '23514';
//     static readonly STRING_DATA_RIGHT_TRUNCATION = '22001';
//     static readonly SYNTAX_ERROR = '42601';
//     static readonly UNDEFINED_TABLE = '42P01';
//     static readonly UNDEFINED_COLUMN = '42703';
//     static readonly DIVISION_BY_ZERO = '22012';

//     constructor() { }
// }

// class PostgresRESTErrorCodes {
//     static readonly NO_ROWS_FOUND = 'PGRST116'; // No rows found for the query
//     static readonly MULTIPLE_ROWS_FOUND = 'PGRST117'; // Multiple rows found when single expected
//     static readonly FOREIGN_KEY_VIOLATION = 'PGRST118'; // Foreign key violation
//     static readonly UNIQUE_VIOLATION = 'PGRST119'
//     static readonly CHECK_VIOLATION = 'PGRST120' // Check constraint violation
//     static readonly NOT_NULL_VIOLATION = 'PGRST121' // Not null constraint violation

//     constructor() { }
// }

// class ErrorCodes {
//     static readonly TEAM_NOT_FOUND = 'TEAM_NOT_FOUND';
//     static readonly USER_NOT_FOUND = 'USER_NOT_FOUND';
//     static readonly INVALID_JOINING_CODE = 'INVALID_JOINING_CODE';
//     static readonly USER_ALREADY_IN_TEAM = 'USER_ALREADY_IN_TEAM';
//     static readonly TEAM_FULL = 'TEAM_FULL';
//     static readonly UNAUTHORIZED = 'UNAUTHORIZED';
//     static readonly UNKNOWN_ERROR = 'UNKNOWN_ERROR';

//     static readonly Postgres = PostgresErrorCodes;
//     static readonly PostgresREST = PostgresRESTErrorCodes;

// }

// const getErrorMessage = (code: string): string => {
//     switch (code) {
//         case ErrorCodes.TEAM_NOT_FOUND:
//             return "The specified team does not exist.";
//         case ErrorCodes.USER_NOT_FOUND:
//             return "The specified user does not exist.";
//         case ErrorCodes.INVALID_JOINING_CODE:
//             return "The joining code provided is invalid.";
//         case ErrorCodes.USER_ALREADY_IN_TEAM:
//             return "The user is already a member of the team.";
//         case ErrorCodes.TEAM_FULL:
//             return "The team has reached its maximum member limit.";
//         case ErrorCodes.UNAUTHORIZED:
//             return "You do not have permission to perform this action.";
//         case ErrorCodes.UNKNOWN_ERROR:
//             return "An unknown error occurred. Please try again later.";
//         case ErrorCodes.Postgres.UNIQUE_VIOLATION:
//             return "A unique constraint was violated in the database.";
//         case ErrorCodes.Postgres.FOREIGN_KEY_VIOLATION:
//             return "A foreign key constraint was violated in the database.";
//         case ErrorCodes.Postgres.NOT_NULL_VIOLATION:
//             return "A not-null constraint was violated in the database.";
//         case ErrorCodes.Postgres.CHECK_VIOLATION:
//             return "A check constraint was violated in the database.";
//         case ErrorCodes.Postgres.STRING_DATA_RIGHT_TRUNCATION:
//             return "Data was too long for a column in the database.";
//         case ErrorCodes.Postgres.SYNTAX_ERROR:
//             return "There was a syntax error in the database query.";
//         case ErrorCodes.Postgres.UNDEFINED_TABLE:
//             return "The specified table does not exist in the   database.";
//         case ErrorCodes.Postgres.UNDEFINED_COLUMN:
//             return "The specified column does not exist in the database.";
//         case ErrorCodes.Postgres.DIVISION_BY_ZERO:
//             return "A division by zero occurred in the database query.";
//         case ErrorCodes.PostgresREST.NO_ROWS_FOUND:
//             return "No rows were found for the query.";
//         case ErrorCodes.PostgresREST.MULTIPLE_ROWS_FOUND:
//             return "Multiple rows were found when a single row was expected.";
//         case ErrorCodes.PostgresREST.FOREIGN_KEY_VIOLATION:
//             return "A foreign key constraint was violated in the database.";
//         case ErrorCodes.PostgresREST.UNIQUE_VIOLATION:
//             return "A unique constraint was violated in the database.";
//         case ErrorCodes.PostgresREST.CHECK_VIOLATION:
//             return "A check constraint was violated in the database.";
//         case ErrorCodes.PostgresREST.NOT_NULL_VIOLATION:
//             return "A not-null constraint was violated in the database.";
//         default:
//             return "An unknown error occurred. Please try again later.";
//     }
// }

// export { ErrorCodes, getErrorMessage };
