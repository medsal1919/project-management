import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { Card, CardContent } from "@/components/ui/card";
import { TASK_PRIORITY_CLASS_MAP, TASK_PRIORITY_TEXT_MAP, TASK_STATUS_CLASS_MAP, TASK_STATUS_TEXT_MAP } from '@/constants';
import { Link, usePage } from '@inertiajs/react';
import { Pencil } from 'lucide-react';
import { Button } from '@/components/ui/button';



export default function Show({ task }) {
    const t = task.data;
    const { auth } = usePage().props as any;

    return (
        <AppLayout breadcrumbs={[
            { title: 'Tasks', href: '/tasks' },
            { title: t.name, href: `/tasks/${t.id}` },
        ]}>
            <Head title="Show Task" />

            <div className='m-4'>
                <Card className="overflow-hidden rounded-2xl shadow-md">

                    
                    {t.image_path ? (
                        <div className="h-64 w-full">
                            <img
                                src={t.image_path}
                                alt={t.name}
                                className="h-full w-full object-cover"
                            />
                        </div>
                    ) : (
                        <div className="h-24 w-full bg-muted" />
                    )}

                    <CardContent className="p-6">
                        <div className="flex flex-col md:flex-row gap-6">

                            
                            <div className="flex-1 space-y-3">

                                <h2 className="text-xl font-bold">{t.name}</h2>

                                <p className="text-sm text-muted-foreground">{t.description}</p>

                                
                                <div className="flex flex-col gap-2">
                                    <div className="flex items-center gap-2">
                                        <span className="text-sm text-muted-foreground font-medium w-16">Status</span>
                                        <span className={`${TASK_STATUS_CLASS_MAP[t.status]} px-2.5 py-1 rounded-full text-xs font-medium`}>
                                            {TASK_STATUS_TEXT_MAP[t.status]}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <span className="text-sm text-muted-foreground font-medium w-16">Priority</span>
                                        <span className={`${TASK_PRIORITY_CLASS_MAP[t.priority]} px-2.5 py-1 rounded-full text-xs font-medium`}>
                                            {TASK_PRIORITY_TEXT_MAP[t.priority]}
                                        </span>
                                    </div>
                                </div>

                                <p className="text-sm flex items-center gap-2">
                                    <span className="font-semibold text-muted-foreground">Updated By: </span>
                                    {t.updatedBy.name}
                                </p>
                            </div>

                           
                            <div className="flex-1 space-y-3 md:text-right">
                                <p className="text-sm">
                                    <span className="font-semibold text-muted-foreground mx-1.5">Created: </span>
                                    {t.created_at}
                                </p>
                                <p className="text-sm">
                                    <span className="font-semibold text-muted-foreground mx-1.5">Due: </span>
                                    {t.due_date ?? '—'}
                                </p>
                                <p className="text-sm">
                                    <span className="font-semibold text-muted-foreground mx-1.5">Created By: </span>
                                    {t.createdBy.name}
                                </p>
                                <p className="text-sm">
                                    <span className="font-semibold text-muted-foreground mx-1.5">Project: </span>
                                    <Link href={route('projects.show', t.project.id)} className="hover:underline">
                                        {t.project.name}
                                    </Link>
                                </p>
                                <p className="text-sm">
                                    <span className="font-semibold text-muted-foreground mx-1.5">Assigned To: </span>
                                    {t.assignedUser.name}
                                </p>

                                {(auth.is_admin || auth.user.id === t.assigned_user_id) && (
                                    <Link href={route('tasks.edit', t.id)}>
                                        <Button variant="outline" className="gap-2 mt-2">
                                            <Pencil className="w-4 h-4" />
                                            Edit Task
                                        </Button>
                                    </Link>
                                )}
                            </div>

                        </div>
                    </CardContent>
                </Card>
            </div>

        </AppLayout>
    );
}