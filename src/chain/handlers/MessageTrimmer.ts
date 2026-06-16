import { AbstractHandler } from "../AbstractHandler";
import { SystemErrorRecord } from "../../models/DataRecord";

export class MessageTrimmer extends AbstractHandler {
  protected process(record: SystemErrorRecord): SystemErrorRecord {
    if (typeof record.message !== "string" || record.message.trim().length === 0) {
      throw new Error("Invalid message");
    }

    return {
      ...record,
      message: record.message.trim().slice(0, 255)
    };
  }
}