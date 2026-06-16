import { AbstractHandler } from "../AbstractHandler";

export class UserIdValidator extends AbstractHandler {
  protected process(record: any): any {
    if (typeof record.userId !== "string" || record.userId.trim().length === 0) {
      throw new Error("Invalid userId");
    }

    return {
      ...record,
      userId: record.userId.trim()
    };
  }
}