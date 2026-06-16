import { getSkills } from "@/lib/api/skills";
import { ApiError } from "@/lib/api/client";

const originalEnv = process.env;

beforeEach(() => {
  process.env = { ...originalEnv, API_URL: "http://test" };
  global.fetch = jest.fn();
});

afterEach(() => {
  process.env = originalEnv;
  jest.resetAllMocks();
});

const mockData = [
  { id: "1", label: "Frontend", skills: ["React", "TypeScript"] },
  { id: "2", label: "Backend", skills: ["NestJS", "PostgreSQL"] },
];

describe("getSkills", () => {
  it("returns skills data when the API responds ok", async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockData),
    });

    const result = await getSkills();

    expect(result).toEqual(mockData);
    expect(global.fetch).toHaveBeenCalledWith(
      "http://test/api/skills",
      expect.objectContaining({ next: { revalidate: 3600 } })
    );
  });

  it("throws ApiError when the API returns an error status", async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: false,
      status: 500,
      statusText: "Internal Server Error",
    });

    await expect(getSkills()).rejects.toThrow(ApiError);
  });
});
