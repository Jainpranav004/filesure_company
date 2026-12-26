const MAX_BYTES = 15 * 1024 * 1024;
export const datasetUrl = import.meta.env.BASE_URL + "data/filings.json";
export async function loadDataset(): Promise<unknown> {
  const response = await fetch(datasetUrl);
  if (!response.ok)
    throw new Error("The bundled filing dataset could not be loaded.");
  return parseDataset(await response.text());
}
export function parseDataset(input: string): unknown {
  if (new Blob([input]).size > MAX_BYTES)
    throw new Error(
      "Dataset exceeds the 15 MB input limit. No records were truncated.",
    );
  try {
    return JSON.parse(input) as unknown;
  } catch {
    throw new Error("The file is not valid JSON.");
  }
}
export async function readDataset(file: File): Promise<unknown> {
  if (file.size > MAX_BYTES)
    throw new Error(
      "Dataset exceeds the 15 MB input limit. No records were truncated.",
    );
  return parseDataset(await file.text());
}
