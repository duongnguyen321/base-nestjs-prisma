export const AppConstants = {
	GLOBAL_PREFIX_BASE: 'api',
	GLOBAL_PREFIX: 'api/v1', // Legacy support
	PROJECT_NAME: 'Base',
	AUTH_HEADERS_KEY: 'authorization',
	LANG_HEADERS_KEY: 'x-language',
	VIETNAM_TIMEZONE: 'Asia/Ho_Chi_Minh',
	jwt: {
		expiresIn: {
			accessToken: '1 day',
			refreshToken: '7 days',
		},
	},
	filter: {
		page: 1,
		limit: 10,
	},
	versions: {
		current: '1',
		supported: ['1'],
	},
};
