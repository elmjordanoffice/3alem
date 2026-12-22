import type { CastSlot } from "@/lib/assessment/item-schema";

/**
 * Where each curated case takes place, so an assessment reads as one working
 * week in one company instead of a different employer every ten minutes.
 *
 * A case missing from this list works in any company. The rest say so:
 *   worlds  the fictional companies (ids in ./worlds) it can happen in
 *   own     it needs a company of its own (a charity, a hotel): its name and
 *           the jobs its people hold
 *   jobs    the role families the case puts the candidate in ("you lead the
 *           support team"), when that matters
 */
export interface Setting {
  worlds?: string[];
  own?: { company: { en: string; ar: string }; roles: Partial<Record<CastSlot, { en: string; ar: string }>> };
  jobs?: string[];
}

const LOGISTICS = "northwind-logistics";
const SOFTWARE = "lumen-software";
const HEALTH = "cedar-health";
const FINANCE = "harbor-finance";
const RETAIL = "meridian-retail";
const ENERGY = "solace-energy";

const SUPPORT = ["customer-success", "operations"];
const PRODUCT = ["product-management", "design"];

export const SETTINGS: Record<string, Setting> = {
  "dil-01-billing-double-charge": { worlds: [SOFTWARE, FINANCE], jobs: ["software-engineering", "product-management", "project-management"] },
  "dil-06-batch-on-the-dock": { worlds: [LOGISTICS, RETAIL], jobs: ["operations"] },
  "dil-09-before-the-standard": { worlds: [HEALTH], jobs: ["operations"] },
  "dil-10-lending-your-best-writer": { jobs: ["marketing"] },
  "rank-03-why-returns-rose": { worlds: [RETAIL, LOGISTICS] },
  "rank-07-patient-app-budget": { worlds: [HEALTH], jobs: PRODUCT },
  "rank-08-riskiest-assumptions": {
    own: { company: { en: "Fixwell Home Services", ar: "فيكس ويل للخدمات المنزلية" }, roles: { peer: { en: "Head of Marketing", ar: "رئيس التسويق" }, exec: { en: "Chief Executive", ar: "الرئيس التنفيذي" }, manager: { en: "Head of New Services", ar: "رئيس الخدمات الجديدة" } } },
  },
  "case-01-cancellation-spike": { worlds: [SOFTWARE] },
  "case-02-on-time-slide": { worlds: [LOGISTICS, RETAIL] },
  "case-07-members-spend-more": { worlds: [RETAIL] },
  "case-08-wrong-kits": { worlds: [ENERGY] },
  "case-09-the-early-queue": {
    own: { company: { en: "Open Table", ar: "المائدة المفتوحة" }, roles: { exec: { en: "Chair of the Board", ar: "رئاسة مجلس الإدارة" }, manager: { en: "Director", ar: "إدارة الجمعية" }, specialist: { en: "Volunteer Coordinator", ar: "تنسيق المتطوعين" } } },
  },
  "chain-01-evening-outage": { worlds: [RETAIL, SOFTWARE] },
  "chain-04-the-held-delivery": { worlds: [LOGISTICS] },
  "chain-05-two-coordinators": {
    own: {
      company: { en: "Almanar Institute", ar: "معهد المنار" },
      roles: {
        report1: { en: "Timetabling and Exams Coordinator", ar: "تنسيق الجداول والاختبارات" },
        report2: { en: "Work Placement Coordinator", ar: "تنسيق التدريب العملي" },
        manager: { en: "Principal", ar: "إدارة المعهد" },
      },
    },
  },
  "inbox-01-before-the-workshop": { jobs: SUPPORT },
  "inbox-02-back-from-leave": { worlds: [SOFTWARE, LOGISTICS, RETAIL], jobs: ["project-management", "customer-success", "product-management"] },
  "inbox-03-release-afternoon": { worlds: [SOFTWARE, FINANCE] },
  "inbox-04-last-day-before-leave": { worlds: [HEALTH] },
  "inbox-05-clinic-monday": { worlds: [HEALTH], jobs: SUPPORT },
  "rp-01-angry-client": { worlds: [FINANCE, SOFTWARE], jobs: ["customer-success", "sales"] },
  "rp-03-sceptical-executive": { worlds: [RETAIL, LOGISTICS], jobs: SUPPORT },
  "rp-04-peer-resources": { jobs: ["data-analytics", "finance"] },
  "rp-06-unethical-shortcut": { worlds: [FINANCE, HEALTH, ENERGY] },
  "rp-07-the-15-percent-question": {
    own: { company: { en: "Brightline Supplies", ar: "برايت لاين للتوريد" }, roles: { client: { en: "Purchasing Director, hotel group", ar: "إدارة المشتريات، مجموعة فنادق" }, manager: { en: "Head of Sales", ar: "رئاسة المبيعات" } } },
  },
  "rp-08-the-transport-desk": { worlds: [HEALTH], jobs: ["operations", "project-management"] },
  "rp-09-not-this-time": {
    own: { company: { en: "The Harbour Hotel", ar: "فندق الميناء" }, roles: { manager: { en: "General Manager", ar: "الإدارة العامة" }, report1: { en: "Reception Supervisor", ar: "الإشراف على الاستقبال" } } },
  },
  "wr-02-bad-news-to-client": { worlds: [LOGISTICS, RETAIL], jobs: ["sales", "customer-success", "operations"] },
  "wr-04-unpopular-change": { jobs: SUPPORT },
  "wr-05-escalation-note": { worlds: [SOFTWARE], jobs: ["project-management", "product-management"] },
  "wr-06-handover-plan": { jobs: ["operations", "finance"] },
  "wr-07-case-for-the-evening-course": {
    own: { company: { en: "Almanar Institute", ar: "معهد المنار" }, roles: { exec: { en: "Chair of the Board", ar: "رئاسة مجلس الإدارة" }, manager: { en: "Head of Programmes", ar: "رئاسة البرامج" } } },
  },
  "wr-08-comments-on-your-draft": { jobs: SUPPORT },
  "wr-09-the-plan-has-changed": { worlds: [RETAIL], jobs: ["operations"] },
  "ds-01-funnel-drop-off": { worlds: [FINANCE], jobs: PRODUCT },
  "ds-03-repair-service-process": { worlds: [ENERGY], jobs: SUPPORT },
  "ds-04-new-customer-onboarding": { worlds: [SOFTWARE], jobs: [...PRODUCT, "customer-success"] },
  "ds-05-empty-appointment-slots": { worlds: [HEALTH] },
  "ds-06-three-big-requests": { worlds: [SOFTWARE, FINANCE] },
  "ds-07-the-second-visit": {
    own: { company: { en: "City Licensing Office", ar: "مكتب تراخيص المدينة" }, roles: { report1: { en: "Senior Counter Officer", ar: "مسؤولية شباك الخدمة" }, manager: { en: "Head of Licensing", ar: "رئاسة التراخيص" } } },
  },
  "tech-se-01-duplicate-refunds": { worlds: [SOFTWARE, RETAIL, FINANCE] },
  "tech-se-02-latency-after-release": { worlds: [RETAIL, SOFTWARE] },
  "tech-da-01-conversion-metric": { worlds: [RETAIL, SOFTWARE, FINANCE] },
  "tech-da-02-ab-test-result": { worlds: [SOFTWARE, RETAIL, FINANCE] },
  "tech-pm-01-reschedule-spec": { worlds: [LOGISTICS, RETAIL] },
  "tech-pm-02-launch-plan-estimate": { worlds: [SOFTWARE, FINANCE, RETAIL] },
  "tech-ops-01-warehouse-bottleneck": { worlds: [LOGISTICS, RETAIL] },
  "tech-ops-02-reorder-point": { worlds: [ENERGY, LOGISTICS, RETAIL] },
  // Thousands of people a week book on their phones: not the energy company, which sells to industry.
  "tech-des-01-the-grey-button": { worlds: [SOFTWARE, RETAIL, HEALTH, FINANCE, LOGISTICS] },
  // Advertises to win new customers by the thousand.
  "tech-mkt-01-ten-per-customer": { worlds: [RETAIL, SOFTWARE, FINANCE] },
};

/** Whether a case can happen in the session's company. Unknown company: anything goes. */
export function fitsWorld(itemId: string, worldId: string | null | undefined): boolean {
  const s = SETTINGS[itemId];
  if (!s || !worldId) return true;
  if (s.own) return false;
  return !s.worlds || s.worlds.includes(worldId);
}

/** 1 when the case puts the person in a job like the role's, −1 in a different one, 0 when it doesn't matter. */
export function jobFit(itemId: string, roleFamily: string | null | undefined): -1 | 0 | 1 {
  const jobs = SETTINGS[itemId]?.jobs;
  if (!jobs || !roleFamily) return 0;
  return jobs.includes(roleFamily) ? 1 : -1;
}

/**
 * The company to use when a job description doesn't name an industry we know:
 * where that kind of job is most at home.
 */
export const HOME_WORLD: Record<string, string> = {
  "software-engineering": SOFTWARE,
  "data-analytics": SOFTWARE,
  "product-management": SOFTWARE,
  design: SOFTWARE,
  "customer-success": SOFTWARE,
  sales: RETAIL,
  marketing: RETAIL,
  operations: LOGISTICS,
  finance: FINANCE,
  "people-hr": RETAIL,
  "project-management": ENERGY,
  "general-management": RETAIL,
};
