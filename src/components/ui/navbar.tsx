import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Bell, Search } from "lucide-react";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-20 flex h-13 shrink-0 items-center justify-between border-b bg-background/95 px-4 backdrop-blur-sm">
      {/* left */}
      <div className="flex items-center gap-2">
        <SidebarTrigger className="text-muted-foreground" />
        <Separator orientation="vertical" className="h-4" />
        <nav className="flex items-center gap-1 text-sm">
          <span className="text-muted-foreground">Leave Desk</span>
          <span className="text-muted-foreground/50">/</span>
          <span className="font-medium">Dashboard</span>
        </nav>
      </div>

      {/* right */}
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon"
          className="size-8 text-muted-foreground hover:text-foreground"
        >
          <Search className="size-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="relative size-8 text-muted-foreground hover:text-foreground"
        >
          <Bell className="size-4" />
          <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-red-500 ring-1 ring-background" />
        </Button>
        <Separator orientation="vertical" className="mx-1 h-4" />
        <Avatar className="size-7 cursor-pointer">
          <AvatarFallback className="bg-primary text-xs font-semibold text-primary-foreground">
            HK
          </AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
};

export default Navbar;
