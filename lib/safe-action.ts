import { getSession } from "@/app/(shared)/_lib/getSession";
import { createSafeActionClient } from "next-safe-action";
import { AppServerError } from "./appServerError";

export const actionClient = createSafeActionClient({
  handleServerError: (err) => {
    if (err instanceof AppServerError) {
      return { code: err.code, message: err.message };
    }

    console.error("Action error:", err);

    return {
      code: "INTERNAL" as const,
      message: "Something went wrong, Please try again later",
    };
  },
}).use(async ({ next }) => {
  const session = await getSession();

  if (!session) {
    throw new AppServerError(
      "UNAUTHORIZED",
      "Your session has expired, Please Log In again"
    );
  }

  return next({ ctx: { user: session.user } });
});
