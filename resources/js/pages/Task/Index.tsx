import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import TaskTable from './TaskTable';
import { useEffect, useState } from 'react';

export default function Index({ tasks, queryParams }) {
    queryParams = queryParams || {}
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Tasks',
            href: '/tasks',
        },
    ];


    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Tasks" />


            <div className='overflow-auto'>

                <TaskTable
                    tasks={tasks}
                    queryParams={queryParams}
                    routeName="tasks.index"
                    showProjectColumn={true}
                />

            </div>


        </AppLayout>
    );
}




