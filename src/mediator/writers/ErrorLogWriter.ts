import * as fs from "fs/promises";

export class ErrorLogWriter {
  private records: any[] = [];

  public write(record: any): void {
    const { type, ...data } = record;
    this.records.push(data);
  }

  public async finalize(): Promise<void> {
    const content = this.records
      .map((record) => JSON.stringify(record))
      .join("\n");

    await fs.writeFile("output/errors.jsonl", content, "utf-8");
  }
}