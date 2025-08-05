export enum ErrorCode {
	USER_NOT_FOUND = 'USER_NOT_FOUND',
	UNAUTHORIZED = 'UNAUTHORIZED',
	INVALID_PARAMS = 'INVALID_PARAMS',
	FILE_NOT_FOUND = 'FILE_NOT_FOUND',
}

export const errorMessage: { [key in ErrorCode]: string } = {
	[ErrorCode.USER_NOT_FOUND]: 'User not found.',
	[ErrorCode.UNAUTHORIZED]: 'Unauthorized.',
	[ErrorCode.FILE_NOT_FOUND]: 'File not found.',
	[ErrorCode.INVALID_PARAMS]: 'Invalid params.',
};
