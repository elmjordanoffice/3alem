import type { Book } from "../types";
import { neverSplitTheDifference } from "./never-split-the-difference";
import { influence } from "./influence";
import { howToWinFriends } from "./how-to-win-friends";
import { crucialConversations } from "./crucial-conversations";
import { fortyEightLaws } from "./the-48-laws-of-power";
import { artOfWar } from "./the-art-of-war";
import { extremeOwnership } from "./extreme-ownership";
import { thinkingFastAndSlow } from "./thinking-fast-and-slow";
import { richDadPoorDad } from "./rich-dad-poor-dad";
import { psychologyOfMoney } from "./the-psychology-of-money";
import { atomicHabits } from "./atomic-habits";
import { deepWork } from "./deep-work";

/** Every book, in the order the app shows them before personalisation. One file per book. */
export const ALL_BOOKS: Book[] = [neverSplitTheDifference, influence, howToWinFriends, crucialConversations, fortyEightLaws, artOfWar, extremeOwnership, thinkingFastAndSlow, richDadPoorDad, psychologyOfMoney, atomicHabits, deepWork];
