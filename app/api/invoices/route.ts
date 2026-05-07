import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json([
    { id: 1, customer: "John", amount: 500 },
    { id: 2, customer: "Sarah", amount: 1200 },
  ]);
}