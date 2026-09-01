<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\SafariPackage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class BookingController extends Controller {
    public function index(): JsonResponse {
        return response()->json(['status' => 'success', 'data' => Booking::with(['package', 'jeep'])->latest()->get()]);
    }

    public function store(Request $request): JsonResponse {
        $validated = $request->validate([
            'safari_package_id' => 'required|exists:safari_packages,id',
            'customer_name'     => 'required|string|max:255',
            'customer_phone'    => 'required|string|max:20',
            'customer_email'    => 'nullable|email',
            'safari_date'       => 'required|date|after_or_equal:today',
            'guest_count'       => 'required|integer|min:1|max:12',
            'pickup_location'   => 'nullable|string',
            'source'            => 'nullable|in:AI_Agent,Web_Portal,Manual_ERP',
            'notes'             => 'nullable|string',
        ]);

        $package = SafariPackage::findOrFail($validated['safari_package_id']);
        $totalAmount = $validated['guest_count'] > 6 ? $package->base_price * 2 : $package->base_price;
        $bookingRef = 'YAL-' . date('Y') . '-' . strtoupper(Str::random(6));

        $booking = Booking::create([
            'booking_ref'       => $bookingRef,
            'safari_package_id' => $validated['safari_package_id'],
            'customer_name'     => $validated['customer_name'],
            'customer_phone'    => $validated['customer_phone'],
            'customer_email'    => $validated['customer_email'] ?? null,
            'safari_date'       => $validated['safari_date'],
            'guest_count'       => $validated['guest_count'],
            'total_amount'      => $totalAmount,
            'pickup_location'   => $validated['pickup_location'] ?? 'Palatupana Gate',
            'status'            => 'Confirmed',
            'source'            => $validated['source'] ?? 'AI_Agent',
            'notes'             => $validated['notes'] ?? null,
        ]);

        return response()->json(['status' => 'success', 'message' => 'Booking created', 'data' => $booking->load('package')], 201);
    }

    public function showByRef(string $ref): JsonResponse {
        $booking = Booking::with(['package', 'jeep'])->where('booking_ref', strtoupper($ref))->first();
        if (!$booking) return response()->json(['status' => 'error', 'message' => 'Not found'], 404);
        return response()->json(['status' => 'success', 'data' => $booking]);
    }

    public function update(Request $request, int $id): JsonResponse {
        $booking = Booking::findOrFail($id);
        $validated = $request->validate([
            'jeep_id' => 'nullable|exists:jeeps,id',
            'status'  => 'nullable|in:Pending,Confirmed,Completed,Cancelled',
        ]);
        $booking->update($validated);
        return response()->json(['status' => 'success', 'data' => $booking->load(['package', 'jeep'])]);
    }
}
