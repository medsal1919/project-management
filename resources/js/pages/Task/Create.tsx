import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

import { useForm } from '@inertiajs/react';
import { router } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Create Task',
        href: '/tasks/create',
    },
];

export default function Create({projects , users}) {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        description: '',
        status: '',
        project_id: '',
        priority: '',
        due_date: '',
        assigned_user_id: '',
        image: null as File | null,
    });
    
    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('tasks.store'));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create Task" />

            <div className="min-h-screen bg-background flex items-center justify-center p-6">
                <Card className="w-full max-w-2xl shadow-lg">

                    <CardHeader className="pb-2">
                        <CardTitle className="text-2xl font-bold tracking-tight">
                            Create New Task
                        </CardTitle>
                        <p className="text-sm text-muted-foreground">
                            Fill in the details below to create your task.
                        </p>
                    </CardHeader>

                    <CardContent>
                        <form onSubmit={submit} className="space-y-5">

                            
                            <div className="space-y-1.5">
                                <Label htmlFor="image">Task Image</Label>
                                <Input
                                    id="image"
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) =>
                                        setData('image', e.target.files?.[0] ?? null)
                                    }
                                    className="cursor-pointer"
                                />
                                {errors.image && (
                                    <p className="text-xs text-destructive">{errors.image}</p>
                                )}
                            </div>

                            
                            <div className="space-y-1.5">
                                <Label>Project</Label>
                                <Select
                                    value={data.project_id}
                                    onValueChange={(val) => setData('project_id', val)}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select Project" />
                                    </SelectTrigger>
                                    <SelectContent className="max-h-80 overflow-y-auto scroll-smooth">
                                        {projects.data.map((project) => (
                                            <SelectItem key={project.id} value={String(project.id)}>
                                                {project.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {errors.project_id && (
                                    <p className="text-xs text-destructive">{errors.project_id}</p>
                                )}
                            </div>

                           
                            <div className="space-y-1.5">
                                <Label>Assigned To</Label>
                                <Select
                                    value={data.assigned_user_id}
                                    onValueChange={(val) => setData('assigned_user_id', val)}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select User" />
                                    </SelectTrigger>
                                    <SelectContent className="max-h-80 overflow-y-auto scroll-smooth">
                                        {users.data.map((user) => (
                                            <SelectItem key={user.id} value={String(user.id)}>
                                                {user.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {errors.assigned_user_id && (
                                    <p className="text-xs text-destructive">{errors.assigned_user_id}</p>
                                )}
                            </div>

                            
                            <div className="space-y-1.5">
                                <Label htmlFor="name">Task Name</Label>
                                <Input
                                    id="name"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    placeholder="Task Name"
                                />
                                {errors.name && (
                                    <p className="text-xs text-destructive">{errors.name}</p>
                                )}
                            </div>

                            
                            <div className="space-y-1.5">
                                <Label htmlFor="description">Description</Label>
                                <Textarea
                                    id="description"
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    placeholder="Describe your task..."
                                    rows={4}
                                />
                                {errors.description && (
                                    <p className="text-xs text-destructive">{errors.description}</p>
                                )}
                            </div>

                            
                            <div className="grid grid-cols-2 gap-4">

                               
                                <div className="space-y-1.5">
                                    <Label>Status</Label>
                                    <Select
                                        value={data.status}
                                        onValueChange={(val) => setData('status', val)}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select status" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="pending">Pending</SelectItem>
                                            <SelectItem value="in_progress">In Progress</SelectItem>
                                            <SelectItem value="completed">Completed</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    {errors.status && (
                                        <p className="text-xs text-destructive">{errors.status}</p>
                                    )}
                                </div>

                                
                                <div className="space-y-1.5">
                                    <Label>Priority</Label>
                                    <Select
                                        value={data.priority}
                                        onValueChange={(val) => setData('priority', val)}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select priority" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="low">Low</SelectItem>
                                            <SelectItem value="medium">Medium</SelectItem>
                                            <SelectItem value="high">High</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    {errors.priority && (
                                        <p className="text-xs text-destructive">{errors.priority}</p>
                                    )}
                                </div>

                                
                                <div className="space-y-1.5">
                                    <Label htmlFor="due_date">Due Date</Label>
                                    <Input
                                        id="due_date"
                                        type="date"
                                        value={data.due_date}
                                        onChange={(e) => setData('due_date', e.target.value)}
                                    />
                                    {errors.due_date && (
                                        <p className="text-xs text-destructive">{errors.due_date}</p>
                                    )}
                                </div>

                            </div>

                           
                            <div className="flex justify-end gap-3 pt-2">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => router.visit(route('tasks.index'))}
                                >
                                    Cancel
                                </Button>
                                <Button type="submit" disabled={processing}>
                                    {processing ? 'Creating...' : 'Create Task'}
                                </Button>
                            </div>

                        </form>
                    </CardContent>
                </Card>
            </div>


        </AppLayout>
    );
}
