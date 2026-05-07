import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { Bell, CheckCheck } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function Index({ notifications }) {
    return (
        <AppLayout breadcrumbs={[{ title: 'Notifications', href: '/notifications' }]}>
            <Head title="Notifications" />

            <div className="m-4 space-y-3">
                <h2 className="text-lg font-semibold flex items-center gap-2">
                    <Bell className="w-5 h-5" />
                    Notifications
                </h2>

                {notifications.length === 0 ? (
                    <Card>
                        <CardContent className="p-6 text-center text-muted-foreground">
                            No notifications yet.
                        </CardContent>
                    </Card>
                ) : (
                    notifications.map((notification) => (
                        <Card key={notification.id} className={`${!notification.read_at ? 'border-blue-200 bg-blue-50/50 dark:bg-blue-950/20' : ''}`}>
                            <CardContent className="p-4 flex items-start justify-between gap-4">
                                <div className="flex items-start gap-3">
                                    
                                    <div className={`mt-0.5 w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${!notification.read_at ? 'bg-blue-100 text-blue-600' : 'bg-muted text-muted-foreground'}`}>
                                        <Bell className="w-4 h-4" />
                                    </div>

                                    
                                    <div className="space-y-1">
                                        <p className="text-sm font-medium">
                                            {notification.data.message}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            Task: <Link href={route('tasks.show', notification.data.task_id)} className="hover:underline font-medium">
                                                {notification.data.task_name}
                                            </Link>
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            Project: <Link href={route('projects.show', notification.data.project_id)} className="hover:underline font-medium">
                                                {notification.data.project}
                                            </Link>
                                        </p>
                                        
                                        <p className="text-xs text-muted-foreground">
                                            {new Date(notification.created_at).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>

                                
                                {!notification.read_at && (
                                    <span className="shrink-0 w-2 h-2 rounded-full bg-blue-500 mt-2" />
                                )}

                                
                                {notification.read_at && (
                                    <CheckCheck className="w-4 h-4 text-muted-foreground shrink-0 mt-1" />
                                )}
                            </CardContent>
                        </Card>
                    ))
                )}
            </div>
        </AppLayout>
    );
}