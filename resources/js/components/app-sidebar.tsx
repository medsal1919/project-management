import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { type NavItem } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { LayoutGrid } from 'lucide-react';
import AppLogo from './app-logo';
import { FolderOpenDot } from 'lucide-react';
import { ListTodo } from 'lucide-react';
import { UsersRound } from 'lucide-react';
import { Archive } from 'lucide-react';



export function AppSidebar() {
    const { auth } = usePage().props as any;

    const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        url: '/dashboard',
        icon: LayoutGrid,
    },
    {
        title: 'Projects',
        url: '/projects',
        icon: FolderOpenDot,
    },
    {
        title: 'Tasks',
        url: '/tasks',
        icon: ListTodo,
    },
    ...(auth.is_admin ? [{
            title: 'Users',
            url: '/users',
            icon: UsersRound,
        }] : []),
    ...(!auth.is_admin ? [{
        title: 'My Tasks',
        url: '/tasks/mytasks',
        icon: Archive,
    }] : []),
];
    
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/dashboard" prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
