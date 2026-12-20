'use server';

import { env } from '@saas/env';
import { redirect } from 'next/navigation';

export function signInWithGithub() {
  const githubSignInURL = new URL('https://github.com/login/oauth/authorize');
  githubSignInURL.searchParams.set('client_id', env.GITHUB_OAUTH_CLIENT_ID!);
  githubSignInURL.searchParams.set('redirect_uri', env.GITHUB_OAUTH_CLIENT_REDIRECT_URI!);
  githubSignInURL.searchParams.set('scope', 'read:user user:email');

  redirect(githubSignInURL.toString());
}
