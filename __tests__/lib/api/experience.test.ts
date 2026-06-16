import { getExperiences } from "@/lib/api/experience";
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
  {
    id: "1",
    role: "Frontend Developer",
    company: "Acme",
    period: "2024 – Present",
    country: "Argentina",
    format: "Remote",
    highlights: ["Built UI components"],
    stack: ["TypeScript", "React"],
    current: true,
  },
];

describe("getExperiences", () => {
  it("returns experience data when the API responds ok", async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockData),
    });

    const result = await getExperiences();

    expect(result).toEqual(mockData);
    expect(global.fetch).toHaveBeenCalledWith(
      "http://test/api/experience",
      expect.objectContaining({ next: { revalidate: 3600 } })
    );
  });

  it("throws ApiError when the API returns an error status", async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: false,
      status: 500,
      statusText: "Internal Server Error",
    });

    await expect(getExperiences()).rejects.toThrow(ApiError);
  });
});
