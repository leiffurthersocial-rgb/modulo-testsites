export interface MockResult {
  ok: true;
  id: string;
  message: string;
}

/**
 * Mock form handler. Sites use this for every form: it never sends data
 * anywhere, it only waits a moment and resolves.
 */
export async function mockSubmit(
  data: FormData | Record<string, unknown>,
  { delay = 600 }: { delay?: number } = {},
): Promise<MockResult> {
  void data; // intentionally discarded
  await new Promise((r) => setTimeout(r, delay));
  return {
    ok: true,
    id: Math.random().toString(36).slice(2, 10),
    message: "Thanks! This is a fictional demo, so nothing was sent.",
  };
}
