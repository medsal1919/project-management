import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { Card, CardContent } from "@/components/ui/card";
import TaskTable from '../Task/TaskTable';
import { PROJECT_STATUS_CLASS_MAP, PROJECT_STATUS_TEXT_MAP } from '@/constants';
import { Link, usePage } from '@inertiajs/react';
import { Pencil } from 'lucide-react';
import { Button } from '@/components/ui/button';



export default function Show({ project , tasks , queryParams  }) {
    queryParams=queryParams || {}
    const { auth } = usePage().props as any;

    return (
        <AppLayout breadcrumbs={[
            { title: 'Projects', href: '/projects' },
            { title: project.data.name, href: `/projects/${project.data.id}` },
     ]}>
            <Head title="Show" />

            <div className='m-4'>
                <Card className="overflow-hidden rounded-2xl shadow-md">

                    
                    <div className="h-64 w-full">

                        {project.data.image_path && (
                            <img src={project.data.image_path} 
                                 alt={project.data.name}
                                  className="h-full w-full object-cover" 
                            />
                        )}
                    </div>

                   
                    <CardContent className="p-6">
                        <div className="flex flex-col md:flex-row gap-6">

                            
                            <div className="flex-1 space-y-2">
                                <h2 className="text-xl font-bold">
                                    {project.data.name}
                                </h2>

                                <p className="text-sm text-gray-500">
                                    {project.data.description}
                                </p>

                                <span className={`${PROJECT_STATUS_CLASS_MAP[project.data.status]} px-2 py-1 rounded-full text-xs font-medium`}>
                                    {PROJECT_STATUS_TEXT_MAP[project.data.status]}
                                </span>
                            </div>

                            
                            <div className="flex-1 space-y-2 md:text-right">
                                <p className="text-sm">
                                    <span className="font-semibold">Created:</span> {project.data.created_at}
                                </p>

                                <p className="text-sm">
                                    <span className="font-semibold">Due:</span> {project.data.due_date}
                                </p>

                                <p className="text-sm">
                                    <span className="font-semibold">Created By:</span> {project.data.createdBy.name}
                                </p>
                                
                                {auth.is_admin && (
                                    <Link href={route('projects.edit', project.data.id)}>
                                        <Button variant="outline" className="gap-2 mt-2">
                                            <Pencil className="w-4 h-4" />
                                            Edit Project
                                        </Button>
                                    </Link>
                                )}
                            </div>

                        </div>
                    </CardContent>

                </Card>
            </div>
             

           <TaskTable
                tasks={tasks}
                queryParams={queryParams}
                projectId={project.data.id}
                routeName="projects.show"
                showProjectColumn={false}
            />

          

        </AppLayout>
    );
}







