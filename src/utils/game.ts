/**
 * Ensures the game instance is initialized before returning it.
 * @throws {Error} If the game instance is not initialized.
 * @returns {Game} The active game instance.
 */
export function getGame(): Game {
	if (!(game instanceof foundry.Game)) {
		throw new Error("The game instance is not initialized yet!");
	}
	return game;
}

/**
 * Retrieves all active users in the game.
 * @returns {User[]} An array of active users.
 */
export function getActiveUsers(): User.Implementation[] {
	return getGame().users?.filter((user) => user.active) ?? [];
}

/**
 * Retrieves the currently active GM in the game.
 * @returns {User | null} The active GM user, or null if not found.
 */
export function getActiveGM(): User.Implementation | null {
	return getGame().users?.find((user) => user.isGM && user.active) || null;
}

export function getUserId(): string {
	const userId = getGame()?.userId;
	if (!userId) throw new Error("Must be defined at runtime");
	return userId as string;
}

export function getUser(): User | null {
	const user = getGame()?.user;
	return user ? (user as User) : null;
}
