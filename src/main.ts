import * as fs from "fs/promises";
import { AbstractHandler } from "./chain/AbstractHandler";
import { buildAccessLogChain } from "./chain/chains/AccessLogChain";
import { buildTransactionChain } from "./chain/chains/TransactionChain";
import { buildSystemErrorChain } from "./chain/chains/SystemErrorChain";
import { ProcessingMediator } from "./mediator/ProcessingMediator";
import { RecordType } from "./models/DataRecord";

const handlerMap: Record<RecordType, () => AbstractHandler> = {
  access_log: buildAccessLogChain,
  transaction: buildTransactionChain,
  system_error: buildSystemErrorChain
};

async function main(): Promise<void> {
  const content = await fs.readFile("data/records.json", "utf-8");
  const records = JSON.parse(content);

  const mediator = new ProcessingMediator();

  for (const record of records) {
    try {
      if (!record.type || !(record.type in handlerMap)) {
        throw new Error("Unsupported record type");
      }

      const buildChain = handlerMap[record.type as RecordType];
      const chain = buildChain();
      const processed = chain.handle(record);

      mediator.onSuccess(processed);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown error";
      mediator.onRejected(record, message);
    }
  }

  await mediator.finalize();

  console.log(`[INFO] Завантажено записів: ${records.length}`);
  console.log(`[INFO] Успішно оброблено: ${mediator.getSuccessCount()}`);
  console.log(`[WARN] Відхилено з помилками: ${mediator.getRejectedCount()}`);
  console.log("[INFO] Звіт збережено у директорії output/");
}

main();