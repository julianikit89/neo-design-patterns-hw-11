import { AbstractHandler } from "../AbstractHandler";
import { SystemErrorRecord } from "../../models/DataRecord";

export class LevelValidator extends AbstractHandler {
  protected process(record: SystemErrorRecord): SystemErrorRecord {
    if (typeof record.level !== "string") {
      throw new Error("Invalid error level");
    }

    const level = record.level.toLowerCase();

    if (level !== "info" && level !== "warning" && level !== "critical") {
      throw new Error("Invalid error level");
    }

    return {
      ...record,
      level
    } as SystemErrorRecord;
  }
}