export class ActionError extends Error {
  constructor(
    public kind: "SERVER" | "VALIDATION",
    public code: string,
    message: string,
    public payload: string | undefined = undefined
  ) {
    super(message);
    this.name = "ActionError";
    Object.setPrototypeOf(this, ActionError.prototype);
  }
}

type ActionResult<D, SE, VE> =
  | { data?: D; serverError?: SE; validationErrors?: VE }
  | undefined;

export async function unwrap<
  D,
  SE extends { code: string; message: string },
  VE,
>(promise: Promise<ActionResult<D, SE, VE>>): Promise<D | undefined> {
  const res = await promise;

  if (res?.serverError) {
    throw new ActionError(
      "SERVER",
      res.serverError.code,
      res.serverError.message
    );
  }
  if (res?.validationErrors) {
    const stringifiedValErr = JSON.stringify(res.validationErrors);
    throw new ActionError(
      "VALIDATION",
      "VALIDATION_ERROR",
      "invalid query",
      stringifiedValErr
    );
  }

  return res?.data;
}
