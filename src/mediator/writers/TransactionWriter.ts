import * as fs from "fs/promises";

export class TransactionWriter {
  private records: any[] = [];

  public write(record: any): void {
    const { type, ...data } = record;
    this.records.push(data);
  }

  public async finalize(): Promise<void> {
    const header = "timestamp,amount,currency";

    const rows = this.records.map((record) => {
      return `${record.timestamp},${record.amount},${record.currency}`;
    });

    await fs.writeFile(
      "output/transactions.csv",
      [header, ...rows].join("\n"),
      "utf-8"
    );
  }
}