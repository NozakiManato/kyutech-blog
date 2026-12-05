import { cn } from "@/lib/utils";
import { buttonVariants } from "../ui/button";
import Link from "next/link";
import MainNav from "./main-nav";
import { MainNavProps } from "@/types";
import { Show } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { getUserProfile } from "@/lib/prisma/user";

const Header = async ({ items }: MainNavProps) => {
  const { userId } = await auth();
  const profile = userId ? await getUserProfile(userId) : null;

  return (
    <header className="sticky top-0 border-b z-40 bg-background w-full">
      <div className="container mx-auto h-20 py-6 flex items-center justify-between">
        <MainNav items={items} />
        <div className="flex items-center gap-4">
          <div>
            <Show when="signed-out">
              <Link
                href={"/sign-in"}
                className={cn(
                  buttonVariants({ variant: "secondary", size: "lg" }),
                  "mr-2"
                )}
              >
                ログイン
              </Link>
              <Link
                href={"/sign-up"}
                className={cn(
                  buttonVariants({ variant: "default", size: "lg" })
                )}
              >
                新規登録
              </Link>
            </Show>
            <Show when="signed-in">
              {profile ? (
                <Link
                  href={`/dashboard/${profile.id}`}
                  className={cn(buttonVariants({ variant: "outline" }))}
                >
                  ダッシュボード →
                </Link>
              ) : (
                ""
              )}
            </Show>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
