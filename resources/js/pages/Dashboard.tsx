import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { TASK_STATUS_CLASS_MAP, TASK_STATUS_TEXT_MAP } from '@/constants';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

export default function Dashboard({
    totalPendingTasks,
    totalInProgressTasks,
    totalCompletedTasks,
    myPendingTasks,
    myInProgressTasks,
    myCompletedTasks,
    myActiveTasks,
    isAdmin,

}) {

    const [sortField, setSortField] = useState('id');
    const [sortDirection, setSortDirection] = useState('asc');

    const onSort = (field) => {
        if (field === sortField) {
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
        } else {
            setSortField(field);
            setSortDirection('asc');
        }
    };

    const sortedTasks = [...myActiveTasks.data].sort((a, b) => {
        let valA = a[sortField];
        let valB = b[sortField];

        if (sortField === 'due_date') {
            valA = new Date(valA);
            valB = new Date(valB);
        }

        if (valA < valB) return sortDirection === 'asc' ? -1 : 1;
        if (valA > valB) return sortDirection === 'asc' ? 1 : -1;
        return 0;
    });

    const SortIcons = ({ field }) => (
        <div className="flex flex-col -space-y-1">
            <ChevronUp className={`w-4 h-4 ${sortField === field && sortDirection === 'desc' ? 'text-white' : 'text-gray-400'}`} />
            <ChevronDown className={`w-4 h-4 ${sortField === field && sortDirection === 'asc' ? 'text-white' : 'text-gray-400'}`} />
        </div>
    );

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6">

                
                <Card>
                    <CardContent className="p-6 flex flex-col gap-2">
                        <p className="text-sm text-muted-foreground">Pending Tasks</p>
                        <p className="text-3xl font-bold">
                            {isAdmin ? totalPendingTasks : myPendingTasks}
                            {!isAdmin && (
                                <span className="text-base font-normal text-muted-foreground">
                                    /{totalPendingTasks}
                                </span>
                            )}
                        </p>
                        <p className="text-xs text-muted-foreground">
                            {isAdmin ? 'Total Pending' : 'My Pending / Total'}
                        </p>
                    </CardContent>
                </Card>
      
                <Card>
                    <CardContent className="p-6 flex flex-col gap-2">
                        <p className="text-sm text-muted-foreground">In Progress Tasks</p>
                        <p className="text-3xl font-bold">
                            {isAdmin ? totalInProgressTasks : myInProgressTasks}
                            {!isAdmin && (
                                <span className="text-base font-normal text-muted-foreground">
                                    /{totalInProgressTasks}
                                </span>
                            )}
                        </p>
                        <p className="text-xs text-muted-foreground">
                            {isAdmin ? 'Total In Progress' : 'My In Progress / Total'}
                        </p>
                    </CardContent>
                </Card>
        
                <Card>
                    <CardContent className="p-6 flex flex-col gap-2">
                        <p className="text-sm text-muted-foreground">Completed Tasks</p>
                        <p className="text-3xl font-bold">
                            {isAdmin ? totalCompletedTasks : myCompletedTasks}
                            {!isAdmin && (
                                <span className="text-base font-normal text-muted-foreground">
                                    /{totalCompletedTasks}
                                </span>
                            )}
                        </p>
                        <p className="text-xs text-muted-foreground">
                            {isAdmin ? 'Total Completed' : 'My Completed / Total'}
                        </p>
                    </CardContent>
                </Card>

            </div>

         {!isAdmin &&(
           <div className="px-6 pb-6">
                <h2 className="text-lg font-semibold mb-3">My Last Active Tasks</h2>
                <Table>
                    <TableHeader>
                        <TableRow>

                            <TableHead className="cursor-pointer" onClick={() => onSort('id')}>
                                <div className="flex items-center gap-1">
                                    ID
                                    <SortIcons field="id" />
                                </div>
                            </TableHead>

                            <TableHead>Project</TableHead>

                            <TableHead className="cursor-pointer" onClick={() => onSort('name')}>
                                <div className="flex items-center gap-1">
                                    Task Name
                                    <SortIcons field="name" />
                                </div>
                            </TableHead>

                            <TableHead>Status</TableHead>

                            <TableHead className="cursor-pointer" onClick={() => onSort('due_date')}>
                                <div className="flex items-center gap-1">
                                    Due Date
                                    <SortIcons field="due_date" />
                                </div>
                            </TableHead>

                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {sortedTasks.map((task) => (
                            <TableRow key={task.id}>
                                <TableCell>{task.id}</TableCell>
                                <TableCell>
                                    <Link href={route('projects.show', task.project.id)} className="hover:underline">
                                        {task.project.name}
                                    </Link>
                                </TableCell>
                                <TableCell>
                                    <Link href={route('tasks.show', task.id)} className="hover:underline">
                                        {task.name}
                                    </Link>
                                </TableCell>
                                <TableCell>
                                    <span className={`${TASK_STATUS_CLASS_MAP[task.status]} px-2 py-1 rounded-full text-xs`}>
                                        {TASK_STATUS_TEXT_MAP[task.status]}
                                    </span>
                                </TableCell>
                                <TableCell>{task.due_date}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>

         )}
            

        </AppLayout>
    );
}
