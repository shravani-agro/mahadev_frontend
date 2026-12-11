import { describe, expect, it } from "vitest";

import {
  callLink,
  displayRates,
  formatDate,
  formatTime,
  isNightMarket,
  isRedJodi,
  marketStatus,
  splitResult,
  whatsappLink,
  type GameRate,
  type Market,
} from "@/lib/matka";

function makeMarket(overrides: Partial<Market> = {}): Market {
  return {
    id: 1,
    name: "Kalyan",
    market_name: "Kalyan",
    status: "open",
    market_type: "regular",
    open_time: "15:30:00",
    close_time: "17:35:00",
    open_bid_time: "15:30:00",
    close_bid_time: "17:35:00",
    open_result_time: "15:30:00",
    close_result_time: "17:35:00",
    market_time: "17:35:00",
    result: "***-**-***",
    open_result: null,
    close_result: null,
    schedules: [],
    ...overrides,
  };
}

describe("matka helpers", () => {
  it("parses full, partial, and masked results without fabricating fake jodis", () => {
    expect(splitResult("167-43-157")).toEqual({
      openPanna: "167",
      jodi: "43",
      closePanna: "157",
    });
    expect(splitResult("136-0")).toEqual({
      openPanna: "136",
      jodi: "0*",
      closePanna: "",
    });
    expect(splitResult("136-0*-***")).toEqual({
      openPanna: "136",
      jodi: "0*",
      closePanna: "",
    });
    expect(splitResult("6-123")).toEqual({
      openPanna: "",
      jodi: "*6",
      closePanna: "123",
    });
    expect(splitResult("***-**-***")).toEqual({
      openPanna: "",
      jodi: "",
      closePanna: "",
    });
    expect(splitResult(null)).toEqual({
      openPanna: "",
      jodi: "",
      closePanna: "",
    });
  });

  it("identifies red jodis (doubles and 5-difference cuts) safely", () => {
    expect(isRedJodi("44")).toBe(true);
    expect(isRedJodi("27")).toBe(true);
    expect(isRedJodi("74")).toBe(false);
    expect(isRedJodi("0*")).toBe(false);
  });

  it("filters game rates to the 9 standard categories", () => {
    const raw: GameRate[] = [
      { bet_type: "single_ank", rate: "9.50" },
      { bet_type: "jodi", rate: "95.00" },
      { bet_type: "single_patti", rate: "150.00" },
      { bet_type: "double_patti", rate: "300.00" },
      { bet_type: "triple_patti", rate: "900.00" },
      { bet_type: "red_bracket", rate: "95.00" },
      { bet_type: "half_sangam", rate: "1000.00" },
      { bet_type: "half_sangam_a", rate: "1000.00" },
      { bet_type: "half_sangam_b", rate: "1000.00" },
      { bet_type: "full_sangam", rate: "10000.00" },
      { bet_type: "panel_group", rate: "150.00" },
      { bet_type: "three_single_digit", rate: "1000.00" },
      { bet_type: "jackpot", rate: "100.00" },
    ];
    const items = displayRates(raw);
    expect(items).toHaveLength(9);
    expect(items.map((item) => item.key)).not.toContain("panel_group");
    expect(items.map((item) => item.key)).not.toContain("three_single_digit");
  });

  it("distinguishes day and night markets accurately", () => {
    expect(isNightMarket(makeMarket({ name: "Kalyan", open_time: "15:30:00", close_time: "18:30:00" }))).toBe(false);
    expect(isNightMarket(makeMarket({ name: "Sridevi night", open_time: "19:15:00", close_time: "20:15:00" }))).toBe(true);
    expect(isNightMarket(makeMarket({ name: "Main bazar", open_time: "22:00:00", close_time: "23:59:00" }))).toBe(true);
  });

  it("formats WhatsApp and tel links with country code fallback", () => {
    expect(whatsappLink("9876543210", "Hi")).toBe("https://wa.me/919876543210?text=Hi");
    expect(whatsappLink("+918143175017", "Hi")).toBe("https://wa.me/918143175017?text=Hi");
    expect(whatsappLink(null, "Hi")).toBe("#download");
    expect(callLink(null)).toBe("#download");
  });

  it("formats dates, times, and statuses", () => {
    expect(formatDate("2026-12-11")).toBe("11/12/2026");
    expect(formatTime("17:35:00")).toBe("5:35 PM");
    expect(marketStatus(makeMarket({ holiday_status: true })).tone).toBe("holiday");
  });
});
