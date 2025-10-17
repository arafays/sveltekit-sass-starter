import { createAuthClient } from 'better-auth/svelte';
import { env } from '$env/dynamic/public';

import {
	adminClient,
	apiKeyClient,
	lastLoginMethodClient,
	oneTapClient,
	organizationClient
} from 'better-auth/client/plugins';

export const authClient = createAuthClient({
	plugins: [
		adminClient(),
		organizationClient(),
		lastLoginMethodClient(),
		oneTapClient({
			clientId: env.PUBLIC_GOOGLE_CLIENT_ID ?? 'insert-google-client-id-here'
		}),
		apiKeyClient()
	]
});
