import { faker } from "@faker-js/faker/";
import user from "models/user.js";
import session from "models/session.js";
import authorization from "models/authorization";

async function createUser(userObject) {
  return await user.create({
    username:
      userObject?.username || faker.internet.username().replace(/[_.-]/g, ""),
    email: userObject?.email || faker.internet.email(),
    password: userObject?.password || "validpassword",
  });
}

async function createSession(userObject) {
  return await session.create(userObject.id);
}

async function activateUser(inactiveUser, role = "default") {
  return await user.setFeatures(
    inactiveUser.id,
    authorization.featuresRoles[role],
  );
}

async function createAuthenticatedUser(role = "default", userObject) {
  const createdUser = await createUser(userObject);
  const activatedUser = await activateUser(createdUser);
  const sessionObject = await createSession(activatedUser);
  const userWithFeatures = await user.setFeatures(
    activatedUser.id,
    authorization.featuresRoles[`${role}`],
  );

  return {
    session: sessionObject,
    user: userWithFeatures,
  };
}

async function addFeaturesToUser(userId, features) {
  return await user.addFeatures(userId, features);
}

const orchestrator = {
  createUser,
  createSession,
  activateUser,
  createAuthenticatedUser,
  addFeaturesToUser,
};

export default orchestrator;
