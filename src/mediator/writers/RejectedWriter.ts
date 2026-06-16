import * as fs from "fs/promises";

export class RejectedWriter {
  private records: Array<{ record: any; error: string }> = [];

  public write(record: any, error: string): void {
    this.records.push({ record, error });
  }

  public async finalize(): Promise<void> {
    const content = this.records
      .map((item) => JSON.stringify(item))
      .join("\n");

    await fs.writeFile("output/rejected.jsonl", content, "utf-8");
  }
}