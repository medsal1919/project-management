import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import TaskTable from './TaskTable';
import { Table, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function MyTasks({ tasks, queryParams }) {
  queryParams = queryParams || {}
  const breadcrumbs: BreadcrumbItem[] = [
    {
      title: 'My Tasks',
      href: '/tasks/mytasks',
    },
  ];


  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="My Tasks" />


      <TaskTable
        tasks={tasks}
        queryParams={queryParams}
        routeName="tasks.myTasks"
        showProjectColumn={true}
      />
    </AppLayout>
  );
}




