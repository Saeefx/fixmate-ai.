import { NextResponse } from "next/server";

export async function POST(req) {
  const { role, name } = await req.json();
  const cleanRole = role === "pro" ? "pro" : "customer";
  const res = NextResponse.json({ ok: true, role: cleanRole });
  res.cookies.set("fixmate_role", cleanRole, { path: "/", sameSite: "lax" });
  res.cookies.set("fixmate_name", name || (cleanRole === "pro" ? "Tunde Bakare" : "Ada Okafor"), {
    path: "/",
    sameSite: "lax",
  });
  return res;
}
