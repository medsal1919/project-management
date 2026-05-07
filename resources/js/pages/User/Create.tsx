import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

import { useForm } from '@inertiajs/react';
import { router } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { Input } from '@/components/ui/input';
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
        title: 'Create User',
        href: '/users/create',
    },
];

export default function Create() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        is_admin:'0',
        password: '',
        password_confirmation: '',
    });
    
    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('users.store'));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create User" />

            <div className="min-h-screen bg-background flex items-center justify-center p-6">
                <Card className="w-full max-w-2xl shadow-lg">

                    <CardHeader className="pb-2">
                        <CardTitle className="text-2xl font-bold tracking-tight">
                            Create New User
                        </CardTitle>
                        <p className="text-sm text-muted-foreground">
                            Fill in the details below to create your User.
                        </p>
                    </CardHeader>

                    <CardContent>
                        <form onSubmit={submit} className="space-y-5">

                           
                            <div className="space-y-1.5">
                                <Label htmlFor="name">User Name</Label>
                                <Input
                                    id="name"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    placeholder="User Name"
                                />
                                {errors.name && (
                                    <p className="text-xs text-destructive">{errors.name}</p>
                                )}
                            </div>

                            
                            <div className="space-y-1.5">
                                <Label htmlFor="email">User Email</Label>
                                <Input
                                    type='email'
                                    id="email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    placeholder="Email"
                                />
                                {errors.email && (
                                    <p className="text-xs text-destructive">{errors.email}</p>
                                )}
                            </div>

                             
                                <Select
                                    value={data.is_admin}
                                    onValueChange={(val) => setData('is_admin', val)}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select Role" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value='1'>Admin</SelectItem>
                                        <SelectItem value='0'>User</SelectItem>
                                    </SelectContent>
                                </Select>

                            
                            <div className="space-y-1.5">
                                <Label htmlFor="password">Password</Label>
                                <Input
                                    type='password'
                                    id="password"
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    placeholder="Password"
                                />
                                {errors.password && (
                                    <p className="text-xs text-destructive">{errors.password}</p>
                                )}
                            </div>

                            
                            <div className="space-y-1.5">
                                <Label htmlFor="password_confirmation">Password Confirmation</Label>
                                <Input
                                    type='password'
                                    id="password_confirmation"
                                    value={data.password_confirmation}
                                    onChange={(e) => setData('password_confirmation', e.target.value)}
                                    placeholder="password Confirmation"
                                />
                                {errors.password_confirmation && (
                                    <p className="text-xs text-destructive">{errors.password_confirmation}</p>
                                )}
                            </div>

                           
                            <div className="flex justify-end gap-3 pt-2">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => router.visit(route('users.index'))}
                                >
                                    Cancel
                                </Button>
                                <Button type="submit" disabled={processing}>
                                    {processing ? 'Creating...' : 'Create User'}
                                </Button>
                            </div>

                        </form>
                    </CardContent>
                </Card>
            </div>


        </AppLayout>
    );
}
