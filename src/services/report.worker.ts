import { processDataset } from "../domain/process";
self.onmessage = (event: MessageEvent<unknown>) => {
  self.postMessage(processDataset(event.data));
};
