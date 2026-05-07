<?php

namespace App\Http\Resources;

use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class ProjectResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id'=>$this->id,
            'name'=>$this->name,
            'description'=>$this->description,
            'created_at'=>(new Carbon($this->created_at))->format('Y-m-d'),
            'due_date' => $this->due_date ? (new Carbon($this->due_date))->format('Y-m-d') : null,
            'status'=>$this->status,
            // ? Storage::url($this->image_path) : ''
            'image_path'=>$this->image_path ,
            'createdBy'=>(new UserResource($this->createdBy)),
            'updatedBy'=>(new UserResource($this->updatedBy))
        ];
    }
}
