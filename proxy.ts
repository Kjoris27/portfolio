import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const host=request.nextUrl.hostname;
  if ((host==="miadbe-residence.vercel.app"||host==="miabe-residence.vercel.app") && request.nextUrl.pathname==="/") {
    return NextResponse.rewrite(new URL("/atelier/miabe-residence"+request.nextUrl.search,request.url));
  }
  return NextResponse.next();
}

export const config={matcher:["/"]};
