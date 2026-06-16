import * as fs from "fs/promises";
import { DataRecord } from "../models/DataRecord";
import { AccessLogWriter } from "./writers/AccessLogWriter";
import { TransactionWriter } from "./writers/TransactionWriter";
import { ErrorLogWriter } from "./writers/ErrorLogWriter";
import { RejectedWriter } from "./writers/RejectedWriter";

export class ProcessingMediator {
  private accessLogWriter = new AccessLogWriter();
  private transactionWriter = new TransactionWriter();
  private errorLogWriter = new ErrorLogWriter();
  private rejectedWriter = new RejectedWriter();

  private successCount: number = 0;
  private rejectedCount: number = 0;

  public onSuccess(record: DataRecord): void {
    if (record.type === "access_log") {
      this.accessLogWriter.write(record);
    }

    if (record.type === "transaction") {
      this.transactionWriter.write(record);
    }

    if (record.type === "system_error") {
      this.errorLogWriter.write(record);
    }

    this.successCount += 1;
  }

  public onRejected(original: any, error: string): void {
    this.rejectedWriter.write(original, error);
    this.rejectedCount += 1;
  }

  public async finalize(): Promise<void> {
    await fs.mkdir("output", { recursive: true });

    await Promise.all([
      this.accessLogWriter.finalize(),
      this.transactionWriter.finalize(),
      this.errorLogWriter.finalize(),
      this.rejectedWriter.finalize()
    ]);
  }

  public getSuccessCount(): number {
    return this.successCount;
  }

  public getRejectedCount(): number {
    return this.rejectedCount;
  }
}