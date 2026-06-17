import { apiFetch, ApiError } from "@/lib/api/client";

const originalEnv = process.env;

beforeEach(() => {
  process.env = { ...originalEnv, API_URL: "http://test" };
  global.fetch = jest.fn();
});

afterEach(() => {
  process.env = originalEnv;
  jest.resetAllMocks();
});

describe("apiFetch", () => {
  it("returns parsed JSON when response is ok", async () => {
    const data = { foo: "bar" };
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(data),
    });

    const result = await apiFetch<typeof data>("/test");

    expect(result).toEqual(data);
    expect(global.fetch).toHaveBeenCalledWith("http://test/test", undefined);
  });

  it("throws ApiError with the correct status when response is not ok", async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: false,
      status: 404,
      statusText: "Not Found",
    });

    const error = await apiFetch("/test").catch((e) => e) as ApiError;

    expect(error).toBeInstanceOf(ApiError);
    expect(error.status).toBe(404);
  });

  it("rethrows network errors", async () => {
    const networkError = new Error("Network failure");
    (global.fetch as jest.Mock).mockRejectedValue(networkError);

    await expect(apiFetch("/test")).rejects.toThrow("Network failure");
  });
});
