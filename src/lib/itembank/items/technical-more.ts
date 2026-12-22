import type { BankItem } from "@/lib/assessment/item-schema";
import { ITEMS as design } from "./technical-design";
import { ITEMS as marketing } from "./technical-marketing";
import { ITEMS as people } from "./technical-people";
import { ITEMS as customer } from "./technical-customer";
import { ITEMS as project } from "./technical-project";
import { ITEMS as general } from "./technical-general";

/** Work samples for the role families that technical.ts doesn't cover: two each, one per file and profession. */
export const ITEMS: BankItem[] = [...design, ...marketing, ...people, ...customer, ...project, ...general];
