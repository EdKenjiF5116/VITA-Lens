import { NextResponse, type NextRequest } from "next/server";
import { basicAuthConfig, basicAuthOk } from "@/lib/basic-auth";

/**
 * Com VITA_LENS_PASSWORD definida, todas as telas, server actions e a API de
 * exportação passam a pedir usuário e senha. Sem a variável, nada muda.
 */
export function proxy(request: NextRequest) {
  if (basicAuthOk(request.headers.get("authorization"), basicAuthConfig())) return NextResponse.next();
  return new NextResponse("Acesso restrito.", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="VITA Lens", charset="UTF-8"' },
  });
}

export const config = {
  // Arquivos estáticos do build ficam de fora: não têm dados de cliente.
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.svg).*)"],
};
