import { NextResponse } from "next/server";

export interface ApiError {
  error: string;
  code: string;
}

export function ok<T>(data: T, init?: ResponseInit): NextResponse {
  return NextResponse.json(data, init);
}

export function fail(
  message: string,
  code = "bad_request",
  status = 400,
): NextResponse<ApiError> {
  return NextResponse.json({ error: message, code }, { status });
}

/** Parse + validate a JSON body, returning null on malformed input. */
export async function parseJson<T>(req: Request): Promise<T | null> {
  try {
    return (await req.json()) as T;
  } catch {
    return null;
  }
}
