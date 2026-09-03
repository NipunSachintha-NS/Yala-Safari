<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SafariPackage extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'gate',
        'time_slot',
        'duration_hours',
        'base_price',
        'max_guests',
    ];

    public function bookings()
    {
        return $this->hasMany(Booking::class);
    }
}
