import { AbstractHandler } from "../AbstractHandler";

export class IpValidator extends AbstractHandler {
  protected process(record: any): any {
    if (typeof record.ip !== "string") {
      throw new Error("Invalid IP address");
    }

    const parts = record.ip.split(".");

    const isValid =
      parts.length === 4 &&
      parts.every((part: string) => {
        if (!/^\d+$/.test(part)) {
          return false;
        }

        const value = Number(part);
        return value >= 0 && value <= 255;
      });

    if (!isValid) {
      throw new Error("Invalid IP address");
    }

    return record;
  }
}