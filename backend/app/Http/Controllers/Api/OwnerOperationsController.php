<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\Jeep;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class OwnerOperationsController extends Controller
{
    public function getBookings(): JsonResponse
    {
        $bookings = Booking::with(['package', 'jeep'])->latest()->get();
        return response()->json(['status' => 'success', 'data' => $bookings]);
    }

    public function updateStatus(Request $request, $id): JsonResponse
    {
        $validated = $request->validate([
            'status' => 'required|in:Pending,Confirmed,Completed,Cancelled',
        ]);

        $booking = Booking::findOrFail($id);
        $booking->update(['status' => $validated['status']]);

        return response()->json(['status' => 'success', 'data' => $booking]);
    }

    public function assignJeep(Request $request, $id): JsonResponse
    {
        $validated = $request->validate([
            'jeep_id' => 'nullable|exists:jeeps,id',
        ]);

        $booking = Booking::findOrFail($id);
        $booking->update(['jeep_id' => $validated['jeep_id']]);

        return response()->json(['status' => 'success', 'data' => $booking]);
    }

    public function getFleet(): JsonResponse
    {
        $fleet = Jeep::all();
        return response()->json(['status' => 'success', 'data' => $fleet]);
    }
}
