<?php

namespace Database\Seeders;

use App\Models\Project;
use App\Models\Task;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        
        $admin = User::factory()->create([
            'name'              => 'salah',
            'email'             => 'salah@example.com',
            'email_verified_at' => now(),
            'password'          => bcrypt('1234.4321'),
            'is_admin'          => true,
        ]);

        $users = User::factory(10)->create([
            'is_admin' => false,
        ]);

       
        $allUsers = $users->push($admin);

       
        Project::factory(30)->create([
            'created_by' => $admin->id,
            'updated_by' => $admin->id,
        ])->each(function ($project) use ($allUsers) {

            
            Task::factory(10)->create([
                'project_id'       => $project->id,
                'assigned_user_id' => $allUsers->random()->id,
                'created_by'       => 1,
                'updated_by'       => 1,
            ]);
        });
    }
}