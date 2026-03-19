import infra from "tests/orchestrator/infra.orchestrator.js";
import auth from "tests/orchestrator/auth.orchestrator.js";
import email from "tests/orchestrator/email.orchestrator.js";
import utils from "tests/orchestrator/utils.orchestator.js";

const orchestrator = {
  ...infra,
  ...auth,
  ...email,
  ...utils,
};

export default orchestrator;
