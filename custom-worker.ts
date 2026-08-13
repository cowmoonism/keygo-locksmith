// @ts-expect-error `.open-next/worker.js` is generated at build time.
import handler from "./.open-next/worker.js";

export { LeadSubmissionCoordinator } from "./lib/leads/submission-coordinator-do";

const worker = {
  fetch: handler.fetch,
};

export default worker;
