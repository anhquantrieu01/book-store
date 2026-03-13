import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { SignOut } from "../SignOut"
import SignIn from "../SignIn"
import Link from "next/link"

export async function UserAvatar() {
    const session = await auth()

    let user = null

    if (session?.user?.email) {
        user = await prisma.user.findUnique({
            where: { email: session.user.email }
        })
    }
    return (
        <>
            {session?.user ? (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="rounded-full">
                            <Avatar>
                                <AvatarImage src={session.user.image || undefined} alt="shadcn" />
                                <AvatarFallback>
                                    {session.user.name?.split(" ").map((n) => n[0]).join("")}
                                </AvatarFallback>
                            </Avatar>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-32">
                        <DropdownMenuGroup>
                            <DropdownMenuItem><Link href="/profile">Trang cá nhân</Link></DropdownMenuItem>
                            <DropdownMenuItem><Link href="/orders">Đơn hàng</Link></DropdownMenuItem>
                            {user?.role === "ADMIN" && <DropdownMenuItem><Link href="/dashboard">Trang quản trị</Link></DropdownMenuItem>}
                        </DropdownMenuGroup>
                        <DropdownMenuSeparator />
                        <DropdownMenuGroup>
                            <DropdownMenuItem variant="destructive"><SignOut /></DropdownMenuItem>
                        </DropdownMenuGroup>
                    </DropdownMenuContent>
                </DropdownMenu>
            ) : (
                <SignIn />
            )}
        </>
    )
}
