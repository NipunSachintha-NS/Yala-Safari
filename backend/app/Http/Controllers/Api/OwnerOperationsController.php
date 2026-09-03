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

    /**
     * Store a newly added safari jeep.
     */
    public function storeJeep(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'vehicle_number' => 'required|string|unique:jeeps,vehicle_number|max:50',
            'jeep_type' => 'required|string|max:100',
            'driver_name' => 'required|string|max:150',
            'driver_phone' => 'required|string|max:50',
            'status' => 'required|in:Available,On_Safari,Maintenance',
        ]);

        $jeep = Jeep::create($validated);

        return response()->json([
            'status' => 'success',
            'message' => 'Jeep added to fleet successfully',
            'data' => $jeep,
        ], 201);
    }

    /**
     * Update jeep operational status, driver, or details.
     */
    public function updateJeep(Request $request, $id): JsonResponse
    {
        $jeep = Jeep::findOrFail($id);

        $validated = $request->validate([
            'vehicle_number' => 'sometimes|required|string|max:50|unique:jeeps,vehicle_number,' . $jeep->id,
            'jeep_type' => 'sometimes|required|string|max:100',
            'driver_name' => 'sometimes|required|string|max:150',
            'driver_phone' => 'sometimes|required|string|max:50',
            'status' => 'sometimes|required|in:Available,On_Safari,Maintenance',
        ]);

        $jeep->update($validated);

        return response()->json([
            'status' => 'success',
            'message' => 'Jeep details updated successfully',
            'data' => $jeep,
        ]);
    }

    /**
     * Delete a jeep from the fleet.
     */
    public function destroyJeep($id): JsonResponse
    {
        $jeep = Jeep::findOrFail($id);
        $jeep->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'Jeep removed from fleet',
        ]);
    }
}
