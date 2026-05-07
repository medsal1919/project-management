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
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { Input } from '@/components/ui/input';
import { Pencil, Trash2 } from 'lucide-react';
import { ChevronUp } from 'lucide-react';
import { ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';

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




export default function Index({ users, queryParams }) {
  queryParams = queryParams || {}
  const breadcrumbs: BreadcrumbItem[] = [
    {
      title: 'Users',
      href: '/users',
    },
  ];


  const currentPage = users.meta.current_page
  const totalPages = users.meta.last_page
  const { flash } = usePage().props as any;
  const [visible, setVisible] = useState(false);

  function getPages(current, total) {
    const delta = 1;
    const pages = [];

    const start = Math.max(2, current - delta);
    const end = Math.min(total - 1, current + delta);

    pages.push(1);

    if (start > 2) {
      pages.push("...");
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (end < total - 1) {
      pages.push("...");
    }

    if (total > 1) {
      pages.push(total);
    }

    return pages;
  }

  const searchFieldChange = (name, value) => {
    if (value && value !== 'all') {
      queryParams[name] = value;
    } else {
      delete queryParams[name];
    }

    router.get(route('users.index'), queryParams);
  }

  const onKeyPress = (name, e) => {
    if (e.key === 'Enter') {
      searchFieldChange(name, e.target.value)
    }
  }

  const onSort = (value) => {
    const newQueryParams = { ...queryParams };

    if (value === newQueryParams.sort_field) {
      newQueryParams.sort_direction =
        newQueryParams.sort_direction === 'desc' ? 'asc' : 'desc';
    } else {
      newQueryParams.sort_field = value;
      newQueryParams.sort_direction = 'asc';
    }

    router.get(route('users.index'), newQueryParams);
  };


  const onEdit = (e , id)=>{
      e.preventDefault()
      router.get(route('users.edit' , id))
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
      <Head title="Users" />

      {visible && (flash.success || flash.error) && (
        <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium transition-all duration-300 ${flash.success
            ? 'bg-green-50 border-green-200 text-green-800'
            : 'bg-red-50 border-red-200 text-red-800'
          }`}>
          {/* ICON */}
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

          {/* MESSAGE */}
          <span>{flash.success || flash.error}</span>

          {/* CLOSE BUTTON */}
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

              <TableHead className="cursor-pointer" onClick={e => onSort('email')}>
                <div className="flex items-center gap-1">
                  <span>Email</span>

                  <div className="flex flex-col -space-y-1">
                    <ChevronUp className={`w-4 h-4 ${queryParams.sort_field === 'email' &&
                        queryParams.sort_direction === 'desc'
                        ? 'text-white'
                        : 'text-gray-400'
                      }`} />
                    <ChevronDown className={`w-4 h-4 ${queryParams.sort_field === 'email' &&
                        queryParams.sort_direction === 'asc'
                        ? 'text-white'
                        : 'text-gray-400'
                      }`} />
                  </div>
                </div>
              </TableHead>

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

              <TableHead className="text-right">Actions</TableHead>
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
                <Input
                  onBlur={(e) => searchFieldChange('email', e.target.value)}
                  onKeyDown={(e) => onKeyPress('email', e)}
                  className='my-3'
                  placeholder='Search By Email'
                  defaultValue={queryParams.email}
                />
              </TableHead>
              <TableHead className="text-nowrap"></TableHead>
              <TableHead className="text-right"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.data.map((user) => (
              <TableRow key={user.id}>
                <TableCell className="font-small">{user.id}</TableCell>
                <TableCell><img src={user.image_path} width='120' /></TableCell>
                <TableCell><Link className='hover:underline' href={route('users.show' , user.id)}>{user.name}</Link></TableCell>
                <TableCell className="font-small">{user.email}</TableCell>
                <TableCell>{user.created_at}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                      <Button
                          onClick={(e) => onEdit(e, user.id)}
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
                                  <AlertDialogTitle>Delete User</AlertDialogTitle>
                                  <AlertDialogDescription>
                                      Are you sure you want to delete <strong>{user.name}</strong>? This action cannot be undone.
                                  </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                                  <AlertDialogAction
                                      className="bg-red-500 hover:bg-red-700"
                                      onClick={() => router.delete(route('users.destroy', user.id))}
                                  >
                                      Delete
                                  </AlertDialogAction>
                              </AlertDialogFooter>
                          </AlertDialogContent>
                      </AlertDialog>
                  </div>
              </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>


      <Pagination>
        <PaginationContent>

         
          <PaginationItem>
            <PaginationPrevious
              href={`?page=${currentPage - 1}`}
              className={
                currentPage === 1
                  ? "pointer-events-none opacity-50"
                  : ""
              }
            />
          </PaginationItem>

         
          {getPages(currentPage, totalPages).map((page, index) => {

            if (page === "...") {
              return (
                <PaginationItem key={`ellipsis-${index}`}>
                  <PaginationEllipsis />
                </PaginationItem>
              );
            }

            return (
              <PaginationItem key={page}>
                <PaginationLink
                  href={`?page=${page}`}
                  isActive={currentPage === page}
                >
                  {page}
                </PaginationLink>
              </PaginationItem>
            );
          })}

          
          <PaginationItem>
            <PaginationNext
              href={`?page=${currentPage + 1}`}
              className={
                currentPage >= totalPages
                  ? "pointer-events-none opacity-50"
                  : ""
              }
            />
          </PaginationItem>

        </PaginationContent>
      </Pagination>
      
    </AppLayout>
  );
}




