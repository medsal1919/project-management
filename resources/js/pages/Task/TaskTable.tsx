import { Link, router, usePage } from '@inertiajs/react';
import { ChevronUp } from 'lucide-react';
import { ChevronDown } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from '@/components/ui/button';
import { TASK_STATUS_TEXT_MAP, TASK_STATUS_CLASS_MAP, TASK_PRIORITY_CLASS_MAP, TASK_PRIORITY_TEXT_MAP } from '@/constants';
import AppPagination from '@/components/App-Pagination';
import { Pencil, Trash2 } from 'lucide-react';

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

export default function TaskTable({
  tasks,
  queryParams = {},
  projectId = null,
  routeName,
  showProjectColumn = false,
}) {

  const getRoute = () => {
    if (routeName === 'projects.show') {
        return route(routeName, projectId);
    }
    return route(routeName);
};

const searchFieldChange = (name, value) => {
    const params = { ...buildParams(), page: 1 };

    if (value && value !== 'all') {
        params[name] = value;
    } else {
        delete params[name];
    }

    router.get(getRoute(), params, {
        preserveState: true,
        preserveScroll: true,
    });
};

const onSort = (field) => {
    const params = { ...buildParams(), page: 1 };

    if (field === params.sort_field) {
        params.sort_direction = params.sort_direction === 'desc' ? 'asc' : 'desc';
    } else {
        params.sort_field = field;
        params.sort_direction = 'asc';
    }

    router.get(getRoute(), params, {
        preserveState: true,
        preserveScroll: true,
    });
};

  const buildParams = (extra = {}) => {
    const params = { ...queryParams, ...extra };


    return params;
  };

  
  

  const onKeyPress = (name, e) => {
    if (e.key === 'Enter') {
      searchFieldChange(name, e.target.value);
    }
  };

  
 

  const onEdit = (e,id)=>{
    e.preventDefault()
    router.get(route('tasks.edit' , id))
  }

 

  const { auth } = usePage().props as any;

  return (
    <>
    <Table>
      <TableHeader>

        
        <TableRow>

          
          <TableHead className="cursor-pointer" onClick={() => onSort('id')}>
            <div className="flex items-center gap-1">
              ID
              <div className="flex flex-col -space-y-1">
                <ChevronUp className={`w-4 h-4 ${queryParams.sort_field === 'id' && queryParams.sort_direction === 'desc' ? 'text-white' : 'text-gray-400'}`} />
                <ChevronDown className={`w-4 h-4 ${queryParams.sort_field === 'id' && queryParams.sort_direction === 'asc' ? 'text-white' : 'text-gray-400'}`} />
              </div>
            </div>
          </TableHead>

          <TableHead>Image</TableHead>

          {showProjectColumn && (
              <TableHead>Project</TableHead>
          )}

          
          <TableHead className="cursor-pointer" onClick={() => onSort('name')}>
            <div className="flex items-center gap-1">
              Name
              <div className="flex flex-col -space-y-1">
                <ChevronUp className={`w-4 h-4 ${queryParams.sort_field === 'name' && queryParams.sort_direction === 'desc' ? 'text-white' : 'text-gray-400'}`} />
                <ChevronDown className={`w-4 h-4 ${queryParams.sort_field === 'name' && queryParams.sort_direction === 'asc' ? 'text-white' : 'text-gray-400'}`} />
              </div>
            </div>
          </TableHead>

          <TableHead>Status</TableHead>
          <TableHead>Priority</TableHead>

          
          <TableHead className="cursor-pointer" onClick={() => onSort('created_at')}>
            <div className="flex items-center gap-1">
              Created Date
              <div className="flex flex-col -space-y-1">
                <ChevronUp className={`w-4 h-4 ${queryParams.sort_field === 'created_at' && queryParams.sort_direction === 'desc' ? 'text-white' : 'text-gray-400'}`} />
                <ChevronDown className={`w-4 h-4 ${queryParams.sort_field === 'created_at' && queryParams.sort_direction === 'asc' ? 'text-white' : 'text-gray-400'}`} />
              </div>
            </div>
          </TableHead>

          
          <TableHead className="cursor-pointer" onClick={() => onSort('due_date')}>
            <div className="flex items-center gap-1">
              Due Date
              <div className="flex flex-col -space-y-1">
                <ChevronUp className={`w-4 h-4 ${queryParams.sort_field === 'due_date' && queryParams.sort_direction === 'desc' ? 'text-white' : 'text-gray-400'}`} />
                <ChevronDown className={`w-4 h-4 ${queryParams.sort_field === 'due_date' && queryParams.sort_direction === 'asc' ? 'text-white' : 'text-gray-400'}`} />
              </div>
            </div>
          </TableHead>

          <TableHead>Created By</TableHead>
          <TableHead>Actions</TableHead>
          

        </TableRow>

        
        <TableRow>
          <TableHead></TableHead>
          <TableHead></TableHead>
          {showProjectColumn &&(
            <TableHead></TableHead>
          )}
          
          <TableHead>
            <Input
              defaultValue={queryParams.name}
              onBlur={(e) => searchFieldChange('name', e.target.value)}
              onKeyDown={(e) => onKeyPress('name', e)}
              placeholder="Search By Name"
            />
          </TableHead>

          <TableHead>
            <Select
              defaultValue={queryParams.status}
              onValueChange={(value) => searchFieldChange('status', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select Status" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="in_progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </TableHead>

          <TableHead>
            <Select
                defaultValue={queryParams.priority}
                onValueChange={(value) => searchFieldChange('priority', value)}
            >
                <SelectTrigger>
                    <SelectValue placeholder="Priority" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                </SelectContent>
            </Select>
        </TableHead>

        <TableHead></TableHead>
        <TableHead></TableHead>
        <TableHead></TableHead>

        </TableRow>

      </TableHeader>

      
      <TableBody>
        {tasks.data.map((task) => (
          <TableRow key={task.id}>
            <TableCell>{task.id}</TableCell>

            <TableCell>
              {task.image_path && (
                  <img className='w-64 h-18 object-cover rounded' src={task.image_path} />
              )}
            </TableCell>

            {showProjectColumn && (
                <TableCell><Link className='hover:underline' href={route('projects.show' , task.project.id)}>{task.project?.name}</Link></TableCell>
            )}

            <TableCell><Link className='hover:underline' href={route('tasks.show' , task.id)}>{task.name}</Link></TableCell>

            
            <TableCell>
              <span className={`${TASK_STATUS_CLASS_MAP[task.status]} px-2 py-1 rounded-full`}>
                {TASK_STATUS_TEXT_MAP[task.status]}
              </span>
            </TableCell>

           
            <TableCell>
              <span className={`${TASK_PRIORITY_CLASS_MAP[task.priority]} px-2 py-1 rounded-full`}>
                {TASK_PRIORITY_TEXT_MAP[task.priority]}
              </span>
            </TableCell>

            <TableCell>{task.created_at}</TableCell>
            <TableCell>{task.due_date}</TableCell>

            <TableCell>{task.createdBy.name}</TableCell>

          
            <TableCell>
              <div className="flex items-center gap-1">
                  
                  {(auth.is_admin || auth.user.id === task.assigned_user_id) && (
                      <Button onClick={(e) => onEdit(e, task.id)} variant="ghost" size="icon"
                          className="h-8 w-8 text-blue-500 hover:text-blue-700 hover:bg-blue-50">
                          <Pencil className="w-4 h-4" />
                      </Button>
                  )}
                  
                  {auth.is_admin && (
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="icon"
                                className="h-8 w-8 text-red-500 hover:text-red-700 hover:bg-red-50">
                                <Trash2 className="w-4 h-4" />
                            </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Delete Task</AlertDialogTitle>
                                <AlertDialogDescription>
                                    Are you sure you want to delete <strong>{task.name}</strong>? This action cannot be undone.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                    className="bg-red-500 hover:bg-red-700"
                                    onClick={() => router.delete(route('tasks.destroy', task.id))}
                                >
                                    Delete
                                </AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                  )}
              </div>
          </TableCell>
            
          </TableRow>
        ))}
      </TableBody>
    </Table>

    <AppPagination
        meta={tasks.meta}
        queryParams={queryParams}
        routeName={routeName}
        projectId={projectId}/>

    </>
    

    
    
  );
}