<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SharedLoginTest extends TestCase
{
    use RefreshDatabase;

    private function createAccount(string $role, string $username): User
    {
        return User::create([
            'name' => ucfirst($role),
            'username' => $username,
            'email' => $username.'@example.test',
            'password' => 'Password-Test-123',
            'role' => $role,
            'is_active' => true,
        ]);
    }

    public function test_single_login_redirects_buyer_to_buyer_dashboard(): void
    {
        $this->createAccount(User::ROLE_BUYER, 'buyer-test');
        $response = $this->post(route('login.store'), [
            'username' => 'buyer-test',
            'password' => 'Password-Test-123',
        ]);
        $response->assertRedirect(route('buyer.dashboard'));
        $this->assertAuthenticated();
    }

    public function test_single_login_redirects_seller_to_seller_dashboard(): void
    {
        $this->createAccount(User::ROLE_SELLER, 'seller-test');
        $response = $this->post(route('login.store'), [
            'username' => 'seller-test',
            'password' => 'Password-Test-123',
        ]);
        $response->assertRedirect(route('seller.dashboard'));
        $this->assertAuthenticated();
    }

    public function test_single_login_redirects_admin_to_admin_dashboard(): void
    {
        $this->createAccount(User::ROLE_ADMIN, 'admin-test');
        $response = $this->post(route('login.store'), [
            'username' => 'admin-test',
            'password' => 'Password-Test-123',
        ]);
        $response->assertRedirect(route('admin.dashboard'));
        $this->assertAuthenticated();
    }

    public function test_buyer_cannot_open_admin_dashboard(): void
    {
        $buyer = $this->createAccount(User::ROLE_BUYER, 'buyer-blocked');
        $this->actingAs($buyer)->get(route('admin.dashboard'))->assertForbidden();
    }

    public function test_public_registration_cannot_create_admin_account(): void
    {
        $this->from(route('register'))->post(route('register.store'), [
            'name' => 'Admin Palsu',
            'username' => 'fake-admin',
            'role' => 'admin',
            'password' => 'Password-Test-123',
            'password_confirmation' => 'Password-Test-123',
        ])->assertSessionHasErrors('role');
        $this->assertDatabaseMissing('users', ['username' => 'fake-admin']);
    }
}
