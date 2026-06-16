import * as fs from "fs/promises";

export class AccessLogWriter {
  private records: any[] = [];

  public write(record: any): void {
    const { type, ...data } = record;
    this.records.push(data);
  }

  public async finalize(): Promise<void> {
    await fs.writeFile(
      "output/access_logs.json",
      JSON.stringify(this.records, null, 2),
      "utf-8"
    );
  }
}