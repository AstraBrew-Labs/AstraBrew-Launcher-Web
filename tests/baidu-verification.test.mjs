import { expect, test } from "bun:test";
import { NextRequest } from "next/server";
import { proxy } from "../proxy.ts";

test("Baiduspider can request the root verification file without a locale redirect", () => {
  const path = "/baidu_verify_codeva-M6lecuQE5q.html";
  const response = proxy(new NextRequest(`https://launcher.astrabrew.cn${path}`, {
    headers: { "user-agent": "Baiduspider", "accept-language": "zh-CN" },
  }));
  expect(response.headers.get("location")).toBeNull();
  expect(response.headers.get("x-middleware-next")).toBe("1");
});
