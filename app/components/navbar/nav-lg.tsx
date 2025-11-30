import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger
} from "~/components/ui/navigation-menu"
import { Button } from "../ui/button"
import { Link, NavLink } from "react-router"
import { Separator } from "../ui/separator"
import { navigation } from "~/lib/nav-links"
import { SunMoon } from "lucide-react"

export default () => (
    <NavigationMenu viewport={false} className="hidden lg:block">
        <NavigationMenuList>
            {navigation.map((item, index) =>
                item.children ? (
                    <NavigationMenuItem key={item.label}>
                        <NavigationMenuTrigger>{item.label}</NavigationMenuTrigger>
                        <NavigationMenuContent>
                            <ul className={"w-[150px]"}>
                                {item.children.map((child) => (
                                    <li key={child.label}>
                                        <NavigationMenuLink href={child.href ?? "#"}>{child.label}</NavigationMenuLink>
                                    </li>
                                ))}
                            </ul>
                        </NavigationMenuContent>
                    </NavigationMenuItem>
                ) : item.isButton ? (
                    <NavigationMenuItem key={item.label}>
                        <Button asChild={item.href !== undefined}>
                            {item.href ? (
                                <Link target="_blank" to={item.href}>{item.label}</Link>
                            ) : item.label}
                        </Button>
                    </NavigationMenuItem>
                ) : item.label === 'separator' ? (
                    <NavigationMenuItem key={index}>
                        <Separator orientation="vertical" className="h-8!" />
                    </NavigationMenuItem>
                ) : item.label === 'theme' ? (
                    <NavigationMenuItem key={item.label}>
                        <Button size={"icon"} variant={"outline"} onClick={() => {
                            localStorage.theme = localStorage.theme === "dark" ? "light" : "dark"
                            document.documentElement.classList.toggle("dark")
                        }}>
                            <SunMoon />
                        </Button>
                    </NavigationMenuItem>
                ) : (
                    <NavigationMenuItem key={item.label}>
                        <NavigationMenuLink asChild>
                            <NavLink to={item.href ?? "#"} className="nav-link">{item.label}</NavLink>
                        </NavigationMenuLink>
                    </NavigationMenuItem>
                )
            )}
        </NavigationMenuList>
    </NavigationMenu>
)