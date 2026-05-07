import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router, usePage } from '@inertiajs/react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from '@/components/ui/button';
import { PROJECT_STATUS_CLASS_MAP, PROJECT_STATUS_TEXT_MAP } from '@/constants';
import { Input } from '@/components/ui/input';
import { Pencil, Trash2 } from 'lucide-react';


import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { ChevronUp } from 'lucide-react';
import { ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';
import AppPagination from '@/components/App-Pagination';


export default function Index({ projects, queryParams }) {
  queryParams = queryParams || {}
  const breadcrumbs: BreadcrumbItem[] = [
    {
      title: 'Projects',
      href: '/projects',
    },
  ];


  const { flash } = usePage().props as any;
  const [visible, setVisible] = useState(false);
  const { auth } = usePage().props as any;
  const [deleting, setDeleting] = useState(false);

  const searchFieldChange = (name, value) => {
    const params = { ...queryParams, page: 1 };

    if (value && value !== 'all') {
      params[name] = value;
    } else {
      delete params[name];
    }

    router.get(route('projects.index'), params);
  };

  const onSort = (value) => {
    const params = { ...queryParams, page: 1 };

    if (value === params.sort_field) {
      params.sort_direction = params.sort_direction === 'desc' ? 'asc' : 'desc';
    } else {
      params.sort_field = value;
      params.sort_direction = 'asc';
    }

    router.get(route('projects.index'), params);
  };

  const onKeyPress = (name, e) => {
    if (e.key === 'Enter') {
      searchFieldChange(name, e.target.value)
    }
  }


  const onEdit = (e, id) => {
    e.preventDefault()
    router.get(route('projects.edit', id))
  }

  useEffect(() => {
    if (flash?.success || flash?.error) {
      setVisible(true);
      const timer = setTimeout(() => setVisible(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [flash?.success, flash?.error]);

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Projects" />

      {visible && (flash.success || flash.error) && (
        <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium transition-all duration-300 ${flash.success
          ? 'bg-green-50 border-green-200 text-green-800'
          : 'bg-red-50 border-red-200 text-red-800'
          }`}>
          
          <div className={`flex items-center justify-center w-6 h-6 rounded-full ${flash.success ? 'bg-green-200' : 'bg-red-200'
            }`}>
            {flash.success ? (
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            )}
          </div>

          
          <span>{flash.success || flash.error}</span>

          
          <button
            onClick={() => setVisible(false)}
            className="ml-2 opacity-50 hover:opacity-100 transition-opacity"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}

      <div className='overflow-auto'>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead
                className="cursor-pointer"
                onClick={() => onSort('id')}
              >
                <div className="flex items-center gap-1">
                  <span>ID</span>

                  <div className="flex flex-col -space-y-1">
                    <ChevronUp className={`w-4 h-4 ${queryParams.sort_field === 'id' &&
                      queryParams.sort_direction === 'desc'
                      ? 'text-white'
                      : 'text-gray-400'
                      }`} />
                    <ChevronDown className={`w-4 h-4 ${queryParams.sort_field === 'id' &&
                      queryParams.sort_direction === 'asc'
                      ? 'text-white'
                      : 'text-gray-400'
                      }`} />
                  </div>
                </div>
              </TableHead>
              <TableHead>Image</TableHead>
              <TableHead className="cursor-pointer" onClick={e => onSort('name')}>
                <div className="flex items-center gap-1">
                  <span>Name</span>

                  <div className="flex flex-col -space-y-1">
                    <ChevronUp className={`w-4 h-4 ${queryParams.sort_field === 'name' &&
                      queryParams.sort_direction === 'desc'
                      ? 'text-white'
                      : 'text-gray-400'
                      }`} />
                    <ChevronDown className={`w-4 h-4 ${queryParams.sort_field === 'name' &&
                      queryParams.sort_direction === 'asc'
                      ? 'text-white'
                      : 'text-gray-400'
                      }`} />
                  </div>
                </div>
              </TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-nowrap cursor-pointer" onClick={e => onSort('created_at')}>
                <div className="flex items-center gap-1">
                  <span>Created Date</span>

                  <div className="flex flex-col -space-y-1">
                    <ChevronUp className={`w-4 h-4 ${queryParams.sort_field === 'created_at' &&
                      queryParams.sort_direction === 'desc'
                      ? 'text-white'
                      : 'text-gray-400'
                      }`} />
                    <ChevronDown className={`w-4 h-4 ${queryParams.sort_field === 'created_at' &&
                      queryParams.sort_direction === 'asc'
                      ? 'text-white'
                      : 'text-gray-400'
                      }`} />
                  </div>
                </div>
              </TableHead>
              <TableHead className="text-nowrap cursor-pointer" onClick={e => onSort('due_date')}>
                <div className="flex items-center gap-1">
                  <span>Due Date</span>

                  <div className="flex flex-col -space-y-1">
                    <ChevronUp className={`w-4 h-4 ${queryParams.sort_field === 'due_date' &&
                      queryParams.sort_direction === 'desc'
                      ? 'text-white'
                      : 'text-gray-400'
                      }`} />
                    <ChevronDown className={`w-4 h-4 ${queryParams.sort_field === 'due_date' &&
                      queryParams.sort_direction === 'asc'
                      ? 'text-white'
                      : 'text-gray-400'
                      }`} />
                  </div>
                </div>
              </TableHead>
              <TableHead className="text-nowrap">Created By</TableHead>
              {auth.is_admin && (
                <TableHead className="text-right">Actions</TableHead>
              )}
            </TableRow>
            <TableRow>
              <TableHead className="w-[100px]"></TableHead>
              <TableHead></TableHead>
              <TableHead className='w-1/2'>
                <Input
                  onBlur={(e) => searchFieldChange('name', e.target.value)}
                  onKeyDown={(e) => onKeyPress('name', e)}
                  className='my-3'
                  placeholder='Search By Name'
                  defaultValue={queryParams.name}
                />
              </TableHead>
              <TableHead className='w-1/2'>
                <Select onValueChange={(value) => searchFieldChange('status', value)} defaultValue={queryParams.status}>                                <SelectTrigger className="w-full max-w-48">
                  <SelectValue placeholder="Select Status" />
                </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Status</SelectLabel>
                      <SelectItem value="all">All</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="in_progress">In Progress</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </TableHead>
              <TableHead className="text-nowrap"></TableHead>
              <TableHead className="text-nowrap"></TableHead>
              <TableHead className="text-nowrap"></TableHead>
              {auth.is_admin && (
                <TableHead className="text-right"></TableHead>
              )}
            </TableRow>
          </TableHeader>
          <TableBody>
            {projects.data.map((project) => (
              <TableRow key={project.id}>
                <TableCell className="font-small">{project.id}</TableCell>
                <TableCell className='w-1/6'>{project.image_path && (
                  <img className='w-40 h-16 object-cover rounded' src={project.image_path} />
                )}</TableCell>
                <TableCell><Link className='hover:underline' href={route('projects.show', project.id)}>{project.name}</Link></TableCell>
                <TableCell><span className={`${PROJECT_STATUS_CLASS_MAP[project.status]} px-2 py-2 rounded-full`}>{PROJECT_STATUS_TEXT_MAP[project.status]}</span></TableCell>
                <TableCell>{project.created_at}</TableCell>
                <TableCell className="text-nowrap">{project.due_date}</TableCell>
                <TableCell>{project.createdBy.name}</TableCell>

                {auth.is_admin && (
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Button
                        onClick={(e) => onEdit(e, project.id)}
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-blue-500 hover:text-blue-700 hover:bg-blue-50"
                      >
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-red-500 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Delete Project</AlertDialogTitle>
                            <AlertDialogDescription>
                              Are you sure you want to delete <strong>{project.name}</strong>? This action cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                              className="bg-red-500 hover:bg-red-700"
                              onClick={() => router.delete(route('projects.destroy', project))}
                            >
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </TableCell>
                )}

              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <AppPagination
        meta={projects.meta}
        queryParams={queryParams}
        routeName="projects.index"
        projectId=''
      />

    </AppLayout>
  );
}




