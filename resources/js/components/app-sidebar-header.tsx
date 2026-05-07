import { Breadcrumbs } from '@/components/breadcrumbs';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { type BreadcrumbItem as BreadcrumbItemType } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { Button } from './ui/button';
import { Bell } from 'lucide-react';

export function AppSidebarHeader({ breadcrumbs = [] }: { breadcrumbs?: BreadcrumbItemType[] }) {
    const { url } = usePage();
    const { auth } = usePage().props as any;


    return (
        <header className="border-sidebar-border/50 flex h-16 shrink-0 items-center gap-2 border-b px-6 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 md:px-4">
            <div className="flex items-center justify-between w-full">
                
                <div className="flex items-center gap-2">
                    <SidebarTrigger className="-ml-1" />
                    <Breadcrumbs breadcrumbs={breadcrumbs} />
                </div>

                {!auth.is_admin && (
                        <Link href={route('notifications.index')} className="relative">
                            <Bell className="w-5 h-5" />
                            {auth.notifications_count > 0 && (
                                <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                                    {auth.notifications_count}
                                </span>
                            )}
                        </Link>
                    )}


                {auth.is_admin && url.startsWith('/projects') && !url.includes('/create') && (
                    <Link href={route('projects.create')}>
                        <Button className='cursor-pointer'>Create New Project</Button>
                    </Link>
                )}

                {auth.is_admin && url.startsWith('/tasks') && !url.includes('/create') && (
                    <Link href={route('tasks.create')}>
                        <Button className='cursor-pointer'>Create New Task</Button>
                    </Link>
                )}

                {auth.is_admin && url.startsWith('/users') && !url.includes('/create') && (
                    <Link href={route('users.create')}>
                        <Button className='cursor-pointer'>Create New User</Button>
                    </Link>
                )}

            </div>
        </header>
    );
}
