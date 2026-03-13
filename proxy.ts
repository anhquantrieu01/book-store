import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"

export default auth(async (req) => {
  const session = req.auth

  // chưa login
  if (!session?.user?.email) {
    return Response.redirect(new URL("/", req.nextUrl))
  }

  // lấy user từ DB
  const user = await prisma.user.findUnique({
    where: {
      email: session.user.email,
    },
    select: {
      role: true,
    },
  })

  // nếu không phải ADMIN thì không cho vào dashboard
  if (req.nextUrl.pathname.startsWith("/dashboard")) {
    if (user?.role !== "ADMIN") {
      return Response.redirect(new URL("/", req.nextUrl))
    }
  }
})

export const config = {
  matcher: ["/dashboard/:path*"],
}