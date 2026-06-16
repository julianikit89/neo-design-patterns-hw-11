import { AbstractHandler } from "../AbstractHandler";
import { TransactionRecord } from "../../models/DataRecord";

export class CurrencyNormalizer extends AbstractHandler {
  protected process(record: TransactionRecord): TransactionRecord {
    if (typeof record.currency !== "string" || record.currency.trim().length === 0) {
      throw new Error("Invalid currency");
    }

    const currency = record.currency.trim().toUpperCase();

    if (!/^[A-Z]{3}$/.test(currency)) {
      throw new Error("Invalid currency");
    }

    return {
      ...record,
      currency
    };
  }
}