import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { Card, CardContent } from '@/components/ui/card';
import { TASK_STATUS_CLASS_MAP, TASK_STATUS_TEXT_MAP, TASK_PRIORITY_CLASS_MAP, TASK_PRIORITY_TEXT_MAP } from '@/constants';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { BadgeCheck, Clock, Loader, ListTodo, ShieldCheck, User as UserIcon } from 'lucide-react';

export default function Show({ user, totalTasks, pendingTasks, inProgressTasks, completedTasks, latestTasks }) {
    return (
        <AppLayout breadcrumbs={[
            { title: 'Users', href: '/users' },
            { title: user.name, href: `/users/${user.id}` },
        ]}>
            <Head title={`User - ${user.name}`} />

            <div className="m-4 space-y-4">

               
                <Card className="rounded-2xl shadow-md">
                    <CardContent className="p-6">
                        <div className="flex items-center gap-4">

                            
                            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center text-2xl font-bold text-muted-foreground">
                                {user.name.charAt(0).toUpperCase()}
                            </div>

                            
                            <div className="flex-1 space-y-1">
                                <div className="flex items-center gap-2">
                                    <h2 className="text-xl font-bold">{user.name}</h2>
                                    {user.is_admin ? (
                                        <span className="flex items-center gap-1 text-xs bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full font-medium">
                                            <ShieldCheck className="w-3 h-3" /> Admin
                                        </span>
                                    ) : (
                                        <span className="flex items-center gap-1 text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-medium">
                                            <UserIcon className="w-3 h-3" /> User
                                        </span>
                                    )}
                                </div>
                                <p className="text-sm text-muted-foreground">{user.email}</p>
                                <p className="text-xs text-muted-foreground">Joined: {new Date(user.created_at).toLocaleDateString()}</p>
                            </div>

                        </div>
                    </CardContent>
                </Card>

               
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

                    <Card className="rounded-2xl shadow-sm">
                        <CardContent className="p-4 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                                <ListTodo className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">{totalTasks}</p>
                                <p className="text-xs text-muted-foreground">Total Tasks</p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="rounded-2xl shadow-sm">
                        <CardContent className="p-4 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center">
                                <Clock className="w-5 h-5 text-yellow-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">{pendingTasks}</p>
                                <p className="text-xs text-muted-foreground">Pending</p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="rounded-2xl shadow-sm">
                        <CardContent className="p-4 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                                <Loader className="w-5 h-5 text-orange-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">{inProgressTasks}</p>
                                <p className="text-xs text-muted-foreground">In Progress</p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="rounded-2xl shadow-sm">
                        <CardContent className="p-4 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                                <BadgeCheck className="w-5 h-5 text-green-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">{completedTasks}</p>
                                <p className="text-xs text-muted-foreground">Completed</p>
                            </div>
                        </CardContent>
                    </Card>

                </div>

                
                <Card className="rounded-2xl shadow-md">
                    <CardContent className="p-6">
                        <h3 className="text-lg font-semibold mb-4">Latest Tasks</h3>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>ID</TableHead>
                                    <TableHead>Task Name</TableHead>
                                    <TableHead>Project</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Priority</TableHead>
                                    <TableHead>Due Date</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {latestTasks.data.map((task) => (
                                    <TableRow key={task.id}>
                                        <TableCell>{task.id}</TableCell>
                                        <TableCell>
                                            <Link href={route('tasks.show', task.id)} className="hover:underline">
                                                {task.name}
                                            </Link>
                                        </TableCell>
                                        <TableCell>
                                            <Link href={route('projects.show', task.project.id)} className="hover:underline">
                                                {task.project.name}
                                            </Link>
                                        </TableCell>
                                        <TableCell>
                                            <span className={`${TASK_STATUS_CLASS_MAP[task.status]} px-2 py-1 rounded-full text-xs font-medium`}>
                                                {TASK_STATUS_TEXT_MAP[task.status]}
                                            </span>
                                        </TableCell>
                                        <TableCell>
                                            <span className={`${TASK_PRIORITY_CLASS_MAP[task.priority]} px-2 py-1 rounded-full text-xs font-medium`}>
                                                {TASK_PRIORITY_TEXT_MAP[task.priority]}
                                            </span>
                                        </TableCell>
                                        <TableCell>{task.due_date ?? '—'}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

            </div>
        </AppLayout>
    );
}