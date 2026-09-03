<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Inquiry;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class InquiryController extends Controller
{
    /**
     * Store an inquiry submitted from the public contact form.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'required|string|max:50',
            'subject' => 'required|string|max:255',
            'message' => 'required|string',
        ]);

        $inquiry = Inquiry::create($validated);

        return response()->json([
            'status' => 'success',
            'message' => 'Inquiry submitted successfully',
            'data' => $inquiry,
        ], 201);
    }

    /**
     * Retrieve all inquiries for the ERP Dashboard.
     */
    public function index(): JsonResponse
    {
        $inquiries = Inquiry::latest()->get();

        return response()->json([
            'status' => 'success',
            'data' => $inquiries,
        ]);
    }

    /**
     * Toggle the resolved state of an inquiry.
     */
    public function toggleResolve(Inquiry $inquiry): JsonResponse
    {
        $inquiry->update(['is_resolved' => ! $inquiry->is_resolved]);

        return response()->json([
            'status' => 'success',
            'data' => $inquiry->fresh(),
        ]);
    }
}
