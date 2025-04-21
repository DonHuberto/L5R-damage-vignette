import type { User5e, UserId } from "dnd-types";

/**
 * Ensures the game instance is initialized before returning it.
 * @throws {Error} If the game instance is not initialized.
 * @returns {Game} The active game instance.
 */
export function getGame(): Game {
	if (!(game instanceof Game)) {
		throw new Error("The game instance is not initialized yet!");
	}
	return game;
}

/**
 * Retrieves all active users in the game.
 * @returns {User[]} An array of active users.
 */
export function getActiveUsers(): User5e[] {
	return getGame().users?.filter((user) => user.active) ?? [];
}

/**
 * Retrieves the currently active GM in the game.
 * @returns {User | null} The active GM user, or null if not found.
 */
export function getActiveGM(): User5e | null {
	return getGame().users?.find((user) => user.isGM && user.active) || null;
}

export function getUserId(): UserId {
	const userId = getGame()?.userId;
	if (!userId) throw new Error("Must be defined at runtime");
	return userId as UserId;
}

export function getUser(): User | null {
	const user = getGame()?.user;
	return user ? (user as User) : null;
}
