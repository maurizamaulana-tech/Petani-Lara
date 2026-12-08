<?php

use Illuminate\Support\Facades\Artisan;

Artisan::command('petaniku:about', function () {
    $this->info('PetanikuPetanimu Laravel starter is ready.');
})->purpose('Display the Petaniku application status.');
