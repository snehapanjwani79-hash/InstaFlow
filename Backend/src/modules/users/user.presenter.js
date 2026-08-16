export function presentUser(user) {
  return {
    id: user.id,
    primaryEmail: user.primaryEmail ?? null,
    displayName: user.displayName ?? null,
    avatarUrl: user.avatarUrl ?? null,
  };
}

export function presentMe({ user, instagramConnected, canCreateAutomation }) {
  return {
    user: presentUser(user),
    onboarding: {
      instagramConnected,
      canCreateAutomation,
    },
  };
}

