<?php

namespace App\Http\Controllers\Seller;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\View\View;

class ScheduleController extends Controller
{
    public function edit(Request $request): View
    {
        $schedules = $request->user()->pickupSchedules()->orderBy('day_of_week')->orderBy('start_time')->get();
        return view('seller.schedules', compact('schedules'));
    }

    public function update(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'schedules' => ['nullable', 'array', 'max:42'],
            'schedules.*.day_of_week' => ['required', 'integer', 'between:0,6'],
            'schedules.*.start_time' => ['nullable', 'date_format:H:i'],
            'schedules.*.end_time' => ['nullable', 'date_format:H:i'],
            'schedules.*.is_active' => ['nullable', 'boolean'],
        ]);

        DB::transaction(function () use ($request, $data) {
            $request->user()->pickupSchedules()->delete();
            foreach ($data['schedules'] ?? [] as $schedule) {
                if (empty($schedule['start_time']) && empty($schedule['end_time'])) {
                    continue;
                }
                if (empty($schedule['start_time']) || empty($schedule['end_time']) || $schedule['end_time'] <= $schedule['start_time']) {
                    throw \Illuminate\Validation\ValidationException::withMessages([
                        'schedules' => 'Jam mulai dan selesai harus diisi, dan jam selesai harus setelah jam mulai.',
                    ]);
                }
                $request->user()->pickupSchedules()->create([
                    ...$schedule,
                    'is_active' => (bool) ($schedule['is_active'] ?? true),
                ]);
            }
        });
        return back()->with('success', 'Jadwal pengambilan berhasil disimpan.');
    }
}
