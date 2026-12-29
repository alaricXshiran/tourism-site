import type { Lang } from './languages';
import en from './en';
import zh from './zh';
import nl from './nl';
import fr from './fr';
import de from './de';
import hi from './hi';
import it from './it';
import ja from './ja';
import pl from './pl';
import ru from './ru';
import es from './es';

/** English sets the shape. A translation that misses a line fails `npx astro check`. */
export type Words = typeof en;

export const ui: Record<Lang, Words> = { en, zh, nl, fr, de, hi, it, ja, pl, ru, es };
export type { Lang };
